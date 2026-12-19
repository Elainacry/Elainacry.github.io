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
        order: ["snow", "rain", "sakura", "clover", "firefly", "maple", "ginkgo"],
        switchIntervalMs: 60 * 1000,
        fadeDurationMs: 1500,
        particleCount: {
            snow: 120,
            rain: 150,
            sakura: 50,
            clover: 12,
            firefly: 40,
            maple: 14,
            ginkgo: 16
        }
    };

    var SITE_BASE = window.SITE_BASE || "/";
    var CANVAS_ID = "canvas_weather";

    /* 明暗模式下的粒子颜色 */
    var PARTICLE_COLORS = {
        light: {
            snow: "rgba(138, 156, 184, 0.80)",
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
        this.radius = 0.8 + Math.random() * 2.2;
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
        this.length = 12 + Math.random() * 16;
        this.speedY = 9 + Math.random() * 7;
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

    /* ==================== 枫叶 ==================== */
    function MapleLeaf(width, height) {
        this.reset(width, height);
    }

    MapleLeaf.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = -30 - Math.random() * height * 0.6;
        this.size = 7 + Math.random() * 7;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.speedX = -0.7 + Math.random() * 1.2;
        this.speedY = 0.7 + Math.random() * 0.7;
        this.sway = 0.5 + Math.random() * 1.0;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.004 + Math.random() * 0.008;
        this.color = Math.random() > 0.5 ? "rgba(217, 95, 43, 0.55)" : "rgba(201, 74, 43, 0.55)";
    };

    MapleLeaf.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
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
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        cxt.fillStyle = this.color;
        cxt.beginPath();
        cxt.moveTo(0, -s);
        cxt.lineTo(0.35 * s, -0.2 * s);
        cxt.lineTo(s, -0.45 * s);
        cxt.lineTo(0.6 * s, 0.1 * s);
        cxt.lineTo(0.9 * s, 0.6 * s);
        cxt.lineTo(0.25 * s, 0.45 * s);
        cxt.lineTo(0, 0.9 * s);
        cxt.lineTo(-0.25 * s, 0.45 * s);
        cxt.lineTo(-0.9 * s, 0.6 * s);
        cxt.lineTo(-0.6 * s, 0.1 * s);
        cxt.lineTo(-s, -0.45 * s);
        cxt.lineTo(-0.35 * s, -0.2 * s);
        cxt.closePath();
        cxt.fill();
        cxt.restore();
    };

    /* ==================== 银杏叶 ==================== */
    function GinkgoLeaf(width, height) {
        this.reset(width, height);
    }

    GinkgoLeaf.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = -30 - Math.random() * height * 0.6;
        this.size = 6 + Math.random() * 5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.025;
        this.speedX = -0.9 + Math.random() * 1.0;
        this.speedY = 0.7 + Math.random() * 0.6;
        this.sway = 0.5 + Math.random() * 0.9;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = 0.004 + Math.random() * 0.008;
    };

    GinkgoLeaf.prototype.update = function (dt, width, height) {
        this.phase += this.phaseSpeed * dt;
        this.x += (this.speedX + Math.sin(this.phase) * this.sway) * dt;
        this.y += this.speedY * dt;
        this.rotation += this.rotationSpeed * dt;
        if (this.y > height + 30 || this.x < -40 || this.x > width + 40) {
            this.reset(width, height);
            this.y = -20;
        }
    };

    GinkgoLeaf.prototype.draw = function (cxt) {
        var s = this.size;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        cxt.fillStyle = "rgba(232, 176, 58, 0.6)";
        cxt.beginPath();
        cxt.moveTo(0, s * 0.6);
        cxt.arc(0, 0, s, -Math.PI * 0.85, -Math.PI * 0.15, false);
        cxt.closePath();
        cxt.fill();
        cxt.strokeStyle = "rgba(180, 130, 40, 0.55)";
        cxt.lineWidth = 1;
        cxt.beginPath();
        cxt.moveTo(0, 0);
        cxt.lineTo(0, s * 0.6);
        cxt.stroke();
        cxt.restore();
    };

    /* ==================== 四叶草 ==================== */
    function CloverLeaf(width, height) {
        this.reset(width, height);
    }

    CloverLeaf.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = -30 - Math.random() * height * 0.6;
        this.size = 4 + Math.random() * 3.5;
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

    CloverLeaf.prototype.draw = function (cxt) {
        var s = this.size;
        cxt.save();
        cxt.translate(this.x, this.y);
        cxt.rotate(this.rotation);
        cxt.fillStyle = "rgba(74, 158, 92, 0.6)";
        for (var i = 0; i < 4; i++) {
            var ang = (i * Math.PI) / 2;
            cxt.beginPath();
            cxt.ellipse(Math.cos(ang) * s * 0.55, Math.sin(ang) * s * 0.55, s * 0.42, s * 0.28, ang, 0, Math.PI * 2);
            cxt.fill();
        }
        cxt.restore();
    };

    /* ==================== 萤火 / 光点 ==================== */
    function Firefly(width, height) {
        this.reset(width, height);
    }

    Firefly.prototype.reset = function (width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = 0.8 + Math.random() * 1.5;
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
        var glow = 0.25 + 0.75 * Math.abs(Math.sin(this.phase));
        var baseAlpha = cxt.globalAlpha;
        cxt.save();
        cxt.globalAlpha = baseAlpha * glow;
        cxt.fillStyle = "rgba(255, 224, 102, 0.9)";
        cxt.shadowColor = "rgba(255, 224, 102, 0.9)";
        cxt.shadowBlur = 8;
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

    /* ---------- 下雨时临时切换暗色模式（雨停/切走自动恢复，不改用户偏好） ---------- */
    var weatherForcedDark = false;
    var schemeBeforeWeather = null;
    var schemeTransitionTimer = null;

    function startSchemeTransition() {
        document.documentElement.classList.add("scheme-transition");
        window.clearTimeout(schemeTransitionTimer);
        schemeTransitionTimer = window.setTimeout(function () {
            document.documentElement.classList.remove("scheme-transition");
        }, 850);
    }

    function computedScheme() {
        var pref = localStorage.getItem("StackColorScheme");
        if (pref === "dark") return "dark";
        if (pref === "light") return "light";
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function applyWeatherScheme(weather) {
        if (weather === "rain") {
            if (weatherForcedDark) return;
            var pref = localStorage.getItem("StackColorScheme") || "auto";
            var current = document.documentElement.dataset.scheme || computedScheme();
            if (current !== "dark") {
                schemeBeforeWeather = { pref: pref, scheme: current };
                weatherForcedDark = true;
                startSchemeTransition();
                document.documentElement.dataset.scheme = "dark";
            }
        } else if (weatherForcedDark) {
            weatherForcedDark = false;
            var nowPref = localStorage.getItem("StackColorScheme") || "auto";
            if (schemeBeforeWeather && nowPref === schemeBeforeWeather.pref) {
                startSchemeTransition();
                document.documentElement.dataset.scheme = computedScheme();
            }
            schemeBeforeWeather = null;
        }
    }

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