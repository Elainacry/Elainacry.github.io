/**
 * 博客背景天气：雪 → 雨 → 樱花 循环切换
 *
 * 可调参数都在下方 WEATHER_CONFIG 中：
 *   order             切换顺序
 *   switchIntervalMs  每种天气持续时长（毫秒）
 *   fadeDurationMs    淡入 / 淡出时长（毫秒）
 *   particleCount     各天气的粒子数量（宽屏；窄屏自动减半）
 *
 * 调试：在网址后加 ?weather=snow / ?weather=rain / ?weather=sakura
 *       可跳过轮换直接预览对应天气
 */
(function () {
    "use strict";

    var WEATHER_CONFIG = {
        order: ["snow", "rain", "sakura", "firefly", "ginkgo"],
        switchIntervalMs: 20 * 1000,
        fadeDurationMs: 1500,
        particleCount: {
            snow: 30,
            rain: 80,
            sakura: 50,

            firefly: 40,

            ginkgo: 16
        }
    };

    var SITE_BASE = window.SITE_BASE || "/";
    var CANVAS_ID = "canvas_weather";

    /* 明暗模式下的粒子颜色 */
    var PARTICLE_COLORS = {
        light: {
            snow: "rgba(125, 175, 225, 0.85)",
            rain: "rgba(96, 125, 165, 0.45)"
        },
        dark: {
            snow: "rgba(255, 255, 255, 0.85)",
            rain: "rgba(175, 198, 230, 0.55)"
        }
    };

    function isDarkMode() {
        return document.documentElement.dataset.scheme === "dark";
    }

    /* ==================== 雪 ==================== */
    function Snowflake(width, height, randomY) {
        this.reset(width, height, randomY);
    }

    Snowflake.prototype.reset = function (width, height, randomY) {
        this.x = Math.random() * width;
        this.y = randomY ? Math.random() * height : -10 - Math.random() * 20;
        this.radius = 1.6 + Math.random() * 1.6;
        this.speedY = 0.4 + Math.random() * 1.1;
        this.sway = 0.4 + Math.random() * 1.2;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.005 + Math.random() * 0.015;
    };

    Snowflake.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.y += this.speedY * dt;
        this.x += Math.sin(this.phase) * this.sway * dt;
        if (this.y > height + 10 || this.x < -20 || this.x > width + 20) {
            this.reset(width, height, false);
        }
    };

    Snowflake.prototype.draw = function (cxt, color) {
        var r = this.radius * 1.8;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.phase);
        cxt.strokeStyle = color;
        cxt.lineWidth = Math.max(0.6, this.radius * 0.3);
        cxt.lineCap = "round";
        for (var i = 0; i < 6; i++) {
            var ang = (i * Math.PI) / 3;
            var ex = Math.cos(ang) * r;
            var ey = Math.sin(ang) * r;
            cxt.beginPath();
            cxt.moveTo(0, 0);
            cxt.lineTo(ex, ey);
            cxt.stroke();
            var bx = ex * 0.62;
            var by = ey * 0.62;
            for (var side = -1; side <= 1; side += 2) {
                var bAng = ang + side * 0.55;
                cxt.beginPath();
                cxt.moveTo(bx, by);
                cxt.lineTo(bx + Math.cos(bAng) * r * 0.38, by + Math.sin(bAng) * r * 0.38);
                cxt.stroke();
            }
        }
        cxt.restore();
    };

    /* ==================== 雨 ==================== */
    function Raindrop(width, height, randomY) {
        this.reset(width, height, randomY);
    }

    Raindrop.prototype.reset = function (width, height, randomY) {
        this.x = Math.random() * (width + 240) - 120;
        this.y = randomY ? Math.random() * height : -20 - Math.random() * 40;
        this.length = 8 + Math.random() * 10;
        this.speedY = 5 + Math.random() * 4;
        this.speedX = 1.2 + Math.random() * 1.6;
    };

    Raindrop.prototype.update = function (dt, width, height) {
        this.y += this.speedY * dt;
        this.x += this.speedX * dt;
        if (this.y > height + 20 || this.x > width + 120) {
            this.reset(width, height, false);
        }
    };

    Raindrop.prototype.draw = function (cxt, color) {
        cxt.beginPath();
        cxt.strokeStyle = color;
        cxt.lineWidth = 1.2;
        cxt.moveTo(this.x, this.y);
        cxt.lineTo(this.x - this.speedX * 0.7, this.y - this.length);
        cxt.stroke();
    };

    /* ==================== 樱花 ==================== */
    var sakuraImage = new Image();
    sakuraImage.src = SITE_BASE + "background/sakura.png";

    function Sakura(width, height) {
        this.reset(width, height);
    }

    Sakura.prototype.reset = function (width, height) {
        if (Math.random() > 0.4) {
            /* 从顶部飘入 */
            this.x = Math.random() * width;
            this.y = -20 - Math.random() * 40;
        } else {
            /* 从右侧飘入 */
            this.x = width + 20 + Math.random() * 40;
            this.y = Math.random() * height;
        }
        this.scale = Math.random();
        this.rotation = Math.random() * 6;
        this.speedX = -2.2 + Math.random() * 0.25;
        this.speedY = 1.5 + Math.random() * 0.35;
        this.rotationSpeed = Math.random() * 0.015;
    };

    Sakura.prototype.update = function (dt, width, height) {
        this.x += this.speedX * dt;
        this.y += this.speedY * dt;
        this.rotation += this.rotationSpeed * dt;
        if (this.x < -80 || this.y > height + 80) {
            this.reset(width, height);
        }
    };

    Sakura.prototype.draw = function (cxt) {
        if (!sakuraImage.complete || sakuraImage.naturalWidth === 0) return;
        var size = 40 * this.scale;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        cxt.drawImage(sakuraImage, 0, 0, size, size);
        cxt.restore();
    };

    /* ==================== 星星 ==================== */
    function MapleLeaf(width, height) {
        this.reset(width, height);
    }

    MapleLeaf.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = -20 - Math.random() * height * 0.6;
        this.size = 3 + Math.random() * 4;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.01;
        this.speedX = -0.6 + Math.random() * 1.2;
        this.speedY = 0.35 + Math.random() * 0.45;
        this.sway = 0.6 + Math.random() * 1.0;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.01 + Math.random() * 0.015;
        this.twinkle = Math.random() * Math.PI * 2;
        this.twinkleSpeed = 0.02 + Math.random() * 0.03;
    };

    MapleLeaf.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.twinkle += this.twinkleSpeed * dt;
        this.x += (this.speedX + Math.sin(this.phase) * this.sway) * dt;
        this.y += this.speedY * dt;
        this.rotation += this.rotationSpeed * dt;
        if (this.y > height + 30 || this.x < -40 || this.x > width + 40) {
            this.reset(width, height);
            this.y = -20;
        }
    };

    MapleLeaf.prototype.draw = function (cxt) {
        var s = this.size;
        var alpha = 0.45 + 0.55 * Math.abs(Math.sin(this.twinkle));
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation + Math.sin(this.phase) * 0.15);
        cxt.globalAlpha = cxt.globalAlpha * alpha;
        cxt.fillStyle = "rgba(255, 215, 100, 1)";
        cxt.shadowColor = "rgba(255, 215, 100, 0.9)";
        cxt.shadowBlur = 10;
        cxt.beginPath();
        for (var i = 0; i < 10; i++) {
            var r = i % 2 === 0 ? s : s * 0.45;
            var ang = (i * Math.PI) / 5 - Math.PI / 2;
            var px = Math.cos(ang) * r;
            var py = Math.sin(ang) * r;
            if (i === 0) {
                cxt.moveTo(px, py);
            } else {
                cxt.lineTo(px, py);
            }
        }
        cxt.closePath();
        cxt.fill();
        cxt.restore();
    };

    /* ==================== 蒲公英 ==================== */
    function GinkgoLeaf(width, height) {
        this.reset(width, height);
    }

    GinkgoLeaf.prototype.reset = function (width, height) {
        this.x = -30 - Math.random() * 60;
        this.y = Math.random() * height;
        this.size = 5 + Math.random() * 3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.012;
        this.speedX = 2.0 + Math.random() * 1.2;
        this.speedY = -0.12 + Math.random() * 0.24;
        this.sway = 0.8 + Math.random() * 0.8;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.006 + Math.random() * 0.01;
    };

    GinkgoLeaf.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.x += (this.speedX + Math.sin(this.phase) * this.sway * 0.25) * dt;
        this.y += this.speedY * dt;
        this.rotation += this.rotationSpeed * dt;
        if (this.x > width + 40 || this.y < -40 || this.y > height + 40) {
            this.reset(width, height);
        }
    };

    GinkgoLeaf.prototype.draw = function (cxt) {
        var s = this.size;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        /* 种柄与种子（带根） */
        cxt.strokeStyle = "rgba(190, 170, 140, 0.85)";
        cxt.lineWidth = 0.8;
        cxt.beginPath();
        cxt.moveTo(0, 0);
        cxt.quadraticCurveTo(s * 0.2, s * 1.1, s * 0.08, s * 2.0);
        cxt.stroke();
        cxt.fillStyle = "rgba(190, 170, 140, 0.9)";
        cxt.beginPath();
        cxt.ellipse(s * 0.08, s * 2.0, s * 0.1, s * 0.24, 0.2, 0, Math.PI * 2);
        cxt.fill();
        /* 冠毛伞：向上展开 */
        cxt.strokeStyle = "rgba(255, 255, 255, 0.9)";
        cxt.fillStyle = "rgba(255, 255, 255, 0.95)";
        cxt.lineWidth = 0.5;
        for (var i = 0; i < 12; i++) {
            var ang = -Math.PI / 2 + (i - 5.5) * 0.24;
            var len = s * (1.0 + Math.sin(this.phase + i * 0.7) * 0.12);
            var ex = Math.cos(ang) * len;
            var ey = Math.sin(ang) * len;
            cxt.beginPath();
            cxt.moveTo(0, 0);
            cxt.quadraticCurveTo(ex * 0.4, ey * 0.75, ex, ey);
            cxt.stroke();
            cxt.beginPath();
            cxt.arc(ex, ey, 0.55, 0, Math.PI * 2);
            cxt.fill();
        }
        cxt.fillStyle = "rgba(240, 240, 230, 0.9)";
        cxt.beginPath();
        cxt.arc(0, 0, s * 0.22, 0, Math.PI * 2);
        cxt.fill();
        cxt.restore();
    };

    /* ==================== 四叶草 ==================== */
    function CloverLeaf(width, height) {
        this.reset(width, height);
    }

    CloverLeaf.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = -30 - Math.random() * height * 0.6;
        this.size = 3 + Math.random() * 2.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.speedX = -0.6 + Math.random() * 1.0;
        this.speedY = 0.55 + Math.random() * 0.55;
        this.sway = 0.4 + Math.random() * 0.8;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.004 + Math.random() * 0.008;
    };

    CloverLeaf.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.x += (this.speedX + Math.sin(this.phase) * this.sway) * dt;
        this.y += this.speedY * dt;
        this.rotation += this.rotationSpeed * dt;
        if (this.y > height + 30 || this.x < -40 || this.x > width + 40) {
            this.reset(width, height);
            this.y = -20;
        }
    };

    /* 旅行青蛙风格：圆润心形叶片 */
    function drawHeartLeaf(cxt, cx, cy, size, angle) {
        cxt.save();
        cxt.translate(cx, cy);
        cxt.rotate(angle);
        cxt.beginPath();
        cxt.moveTo(0, -size);
        cxt.bezierCurveTo(size, -size * 0.55, size * 0.95, size * 0.45, 0, size * 0.6);
        cxt.bezierCurveTo(-size * 0.95, size * 0.45, -size, -size * 0.55, 0, -size);
        cxt.closePath();
        cxt.fillStyle = "rgba(139, 195, 118, 0.7)";
        cxt.fill();
        cxt.strokeStyle = "rgba(96, 148, 82, 0.45)";
        cxt.lineWidth = 0.7;
        cxt.stroke();
        cxt.strokeStyle = "rgba(96, 148, 82, 0.55)";
        cxt.beginPath();
        cxt.moveTo(0, -size * 0.85);
        cxt.lineTo(0, size * 0.35);
        cxt.stroke();
        cxt.restore();
    }

    CloverLeaf.prototype.draw = function (cxt) {
        var s = this.size;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        for (var i = 0; i < 4; i++) {
            var ang = (i * Math.PI) / 2;
            drawHeartLeaf(cxt, Math.cos(ang) * s * 0.5, Math.sin(ang) * s * 0.5, s * 0.55, ang + Math.PI / 2);
        }
        cxt.strokeStyle = "rgba(110, 160, 90, 0.5)";
        cxt.lineWidth = 0.9;
        cxt.beginPath();
        cxt.moveTo(0, s * 0.2);
        cxt.quadraticCurveTo(s * 0.1, s * 0.7, s * 0.04, s * 1.0);
        cxt.stroke();
        cxt.restore();
    };

    /* ==================== 萤火 / 光点 ==================== */
    function Firefly(width, height) {
        this.reset(width, height);
    }

    Firefly.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = 1.1 + Math.random() * 2.0;
        this.speedX = (Math.random() - 0.5) * 0.28;
        this.speedY = (Math.random() - 0.5) * 0.22;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.01 + Math.random() * 0.02;
    };

    Firefly.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.x += this.speedX * dt;
        this.y += this.speedY * dt;
        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
        if (this.y < -20) this.y = height + 20;
        if (this.y > height + 20) this.y = -20;
    };

    Firefly.prototype.draw = function (cxt) {
        var glow = 0.55 + 0.45 * Math.abs(Math.sin(this.phase));
        var baseAlpha = cxt.globalAlpha;
        cxt.save();
        cxt.globalAlpha = baseAlpha * glow;
        cxt.fillStyle = "rgba(255, 248, 175, 1)";
        cxt.shadowColor = "rgba(255, 240, 150, 1)";
        cxt.shadowBlur = 24;
        cxt.beginPath();
        cxt.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        cxt.fill();
        cxt.restore();
    };

    /* ==================== 天气引擎 ==================== */
    var canvas = document.createElement("canvas");
    canvas.id = CANVAS_ID;
    canvas.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:-2;";
    document.body.appendChild(canvas);
    var cxt = canvas.getContext("2d");

    var weatherIndex = 0;
    var currentWeather = null;

    /* 支持 ?weather=snow|rain|sakura 直接预览指定天气 */
    function getInitialWeatherIndex() {
        var match = /[?&]weather=(snow|rain|sakura|clover|firefly|maple|ginkgo)/.exec(window.location.search);
        return match ? Math.max(0, WEATHER_CONFIG.order.indexOf(match[1])) : 0;
    }
    var particles = [];
    var opacity = 0;
    var fadeState = "in";
    var switchTimer = null;
    var lastTimestamp = 0;
    var paused = false;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function particleLimit(baseCount) {
        /* 窄屏减半，避免手机端性能压力 */
        return window.innerWidth < 768 ? Math.floor(baseCount / 2) : baseCount;
    }

    function createParticles(weather) {
        particles = [];
        var count = particleLimit(WEATHER_CONFIG.particleCount[weather] || 0);
        for (var i = 0; i < count; i++) {
            if (weather === "snow") {
                particles.push(new Snowflake(canvas.width, canvas.height, true));
            } else if (weather === "rain") {
                particles.push(new Raindrop(canvas.width, canvas.height, true));
            } else if (weather === "sakura") {
                particles.push(new Sakura(canvas.width, canvas.height));
            } else if (weather === "clover") {
                particles.push(new CloverLeaf(canvas.width, canvas.height));
            } else if (weather === "firefly") {
                particles.push(new Firefly(canvas.width, canvas.height));
            } else if (weather === "maple") {
                particles.push(new MapleLeaf(canvas.width, canvas.height));
            } else if (weather === "ginkgo") {
                particles.push(new GinkgoLeaf(canvas.width, canvas.height));
            }
        }
    }

    /* ---------- 下雨/萤火时切换暗色，其他天气自动切回亮色 ---------- */
    var weatherForcedScheme = null;
    var weatherSchemeInitialized = false;
    var schemeTransitionTimer = null;

    function startSchemeTransition() {
        document.documentElement.classList.add("scheme-transition");
        window.clearTimeout(schemeTransitionTimer);
        schemeTransitionTimer = window.setTimeout(function () {
            document.documentElement.classList.remove("scheme-transition");
        }, 450);
    }

    /* ---------- 天气明暗模式（访问者可选：auto 跟随天气 / light 仅亮色 / dark 仅暗色） ---------- */
    function getSchemeMode() {
        try {
            return localStorage.getItem("WeatherSchemeMode") || "auto";
        } catch (error) {
            return "auto";
        }
    }

    function decideWeatherScheme(weather) {
        var mode = getSchemeMode();
        if (mode === "light") return "light";
        if (mode === "dark") return "dark";
        return weather === "rain" || weather === "firefly" ? "dark" : "light";
    }

    function applyWeatherScheme(weather) {
        var mode = getSchemeMode();
        var target = decideWeatherScheme(weather);
        /* 首次加载：跟随模式 auto 时不强制切换，遵循用户当前偏好 */
        if (!weatherSchemeInitialized) {
            weatherSchemeInitialized = true;
            if (mode === "auto") {
                weatherForcedScheme = document.documentElement.dataset.scheme || target;
                return;
            }
        }
        if (weatherForcedScheme === target) return;
        weatherForcedScheme = target;
        startSchemeTransition();
        document.documentElement.dataset.scheme = target;
    }

    /* 供模式切换按钮调用：立即按当前模式应用 */
    window.applyWeatherSchemeNow = function () {
        weatherForcedScheme = null;
        applyWeatherScheme(currentWeather);
    };

    function startWeather(weather) {
        currentWeather = weather;
        applyWeatherScheme(weather);
        createParticles(weather);
        opacity = 0;
        fadeState = "in";
    }

    function scheduleNextSwitch() {
        window.clearTimeout(switchTimer);
        switchTimer = window.setTimeout(function () {
            fadeState = "out";
        }, WEATHER_CONFIG.switchIntervalMs);
    }

    function switchToNextWeather() {
        weatherIndex = (weatherIndex + 1) % WEATHER_CONFIG.order.length;
        startWeather(WEATHER_CONFIG.order[weatherIndex]);
        scheduleNextSwitch();
    }

    function animate(timestamp) {
        window.requestAnimationFrame(animate);
        if (paused) return;

        var delta = lastTimestamp ? timestamp - lastTimestamp : 16.7;
        lastTimestamp = timestamp;
        /* 限制单帧步长，防止切回前台时粒子瞬移 */
        var dt = Math.min(delta / 16.7, 3);

        /* ---------- 淡入 / 淡出 ---------- */
        var fadeStep = delta / WEATHER_CONFIG.fadeDurationMs;
        if (fadeState === "in") {
            opacity = Math.min(1, opacity + fadeStep);
            if (opacity >= 1) fadeState = null;
        } else if (fadeState === "out") {
            opacity = Math.max(0, opacity - fadeStep);
            if (opacity <= 0) switchToNextWeather();
        }

        cxt.clearRect(0, 0, canvas.width, canvas.height);
        if (opacity <= 0 || !currentWeather) return;

        cxt.globalAlpha = opacity;
        var color = (isDarkMode() ? PARTICLE_COLORS.dark : PARTICLE_COLORS.light)[currentWeather];

        for (var i = 0; i < particles.length; i++) {
            particles[i].update(dt, canvas.width, canvas.height);
            particles[i].draw(cxt, color);
        }
        cxt.globalAlpha = 1;
    }

    /* ---------- 启动 ---------- */
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", function () {
        paused = document.hidden;
        if (!paused) lastTimestamp = 0;
    });

    startWeather(WEATHER_CONFIG.order[getInitialWeatherIndex()]);
    scheduleNextSwitch();
    window.requestAnimationFrame(animate);
})();