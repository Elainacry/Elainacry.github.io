(function () {
    "use strict";

    /* 站点根路径（由模板注入，兼容 GitHub Pages 子路径） */
    var SITE_BASE = window.SITE_BASE || "/";

    /* ---------- 中英文自动空格 ---------- */
    var panguScript = document.createElement("script");
    panguScript.src = SITE_BASE + "lib/pangu.min.js";
    panguScript.addEventListener("load", function () {
        if (window.pangu) window.pangu.spacingPage();
    });
    document.head.appendChild(panguScript);

    /* ---------- 数字时钟 ---------- */
    function initTime() {
        var clock = document.querySelector(".digital-clock-widget");
        if (!clock) return;
        var hourEl = clock.querySelector(".digital-clock-hour");
        var minuteEl = clock.querySelector(".digital-clock-minute");
        var secondEl = clock.querySelector(".digital-clock-second");
        var weekdayEl = clock.querySelector(".digital-clock-weekday");
        var ymdEl = clock.querySelector(".digital-clock-ymd");
        var weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

        function pad(value) {
            return value < 10 ? "0" + value : String(value);
        }

        function tick() {
            var now = new Date();
            if (hourEl) hourEl.textContent = pad(now.getHours());
            if (minuteEl) minuteEl.textContent = pad(now.getMinutes());
            if (secondEl) secondEl.textContent = pad(now.getSeconds());
            if (weekdayEl) weekdayEl.textContent = weekdays[now.getDay()];
            if (ymdEl) {
                ymdEl.textContent =
                    now.getFullYear() + "." + pad(now.getMonth() + 1) + "." + pad(now.getDate());
            }
        }

        tick();
        if (window.__digitalClockTimer) clearInterval(window.__digitalClockTimer);
        window.__digitalClockTimer = setInterval(tick, 1000);
    }

    /* ---------- 目录折叠展开 ---------- */
    function initTocHide() {
        var toc = document.querySelector(".widget--toc");
        if (!toc) return;
        var ticking = false;
        window.addEventListener(
            "scroll",
            function () {
                if (ticking) return;
                ticking = true;
                window.requestAnimationFrame(function () {
                    ticking = false;
                    document.querySelectorAll(".open").forEach(function (ul) {
                        ul.classList.remove("open");
                    });
                    var currentLi = document.querySelector(".active-class");
                    if (!currentLi) return;
                    if (currentLi.children.length > 1) {
                        currentLi.children[1].classList.add("open");
                    }
                    var ul = currentLi.parentElement;
                    do {
                        ul.classList.add("open");
                        var parent = ul.parentElement;
                        ul = parent ? parent.parentElement : null;
                    } while (ul && (ul.localName === "ul" || ul.localName === "ol"));
                });
            },
            { passive: true }
        );
    }

    /* ---------- 返回顶部 ---------- */
    function initScrollTop() {
        var rightSideBar = document.querySelector(".right-sidebar");
        if (!rightSideBar) return;
        var btn = document.getElementById("backTopBtn");
        if (!btn) {
            btn = document.createElement("div");
            btn.id = "backTopBtn";
            btn.style.backgroundImage = "url(" + SITE_BASE + "icons/backTop.svg)";
            btn.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            rightSideBar.appendChild(btn);
        }
        window.addEventListener(
            "scroll",
            function () {
                if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                    btn.style.display = "block";
                } else {
                    btn.style.display = "none";
                }
            },
            { passive: true }
        );
    }

    /* ---------- 长代码块折叠 ---------- */
    function initCodeMoreBox() {
        document.querySelectorAll(".highlight").forEach(function (codeBlock) {
            if (codeBlock.scrollHeight <= codeBlock.clientHeight) return;
            if (codeBlock.querySelector(".code-more-box")) return;
            var moreBox = document.createElement("div");
            moreBox.classList.add("code-more-box");
            var moreBtn = document.createElement("span");
            moreBtn.classList.add("code-more-btn");
            moreBtn.addEventListener("click", function () {
                codeBlock.classList.add("code-show");
                moreBox.style.display = "none";
                window.dispatchEvent(new Event("resize"));
            });
            var img = document.createElement("img");
            img.classList.add("code-more-img");
            img.src = SITE_BASE + "icons/codeMore.png";
            moreBtn.appendChild(img);
            moreBox.appendChild(moreBtn);
            codeBlock.appendChild(moreBox);
        });
    }


    /* ---------- 顶部进度条 ---------- */
    if (window.NProgress) {
        window.NProgress.start();
        document.addEventListener("readystatechange", function () {
            if (document.readyState === "interactive") window.NProgress.inc(0.8);
            if (document.readyState === "complete") window.NProgress.done();
        });
    }

    /* ---------- 天气明暗模式切换（访问者选择） ---------- */
    function initWeatherSchemeToggle() {
        var sidebar = document.querySelector(".left-sidebar");
        if (!sidebar) return;
        if (document.getElementById("weather-scheme-toggle")) return;

        var modes = [
            { value: "auto", label: "☁️ 跟随天气" },
            { value: "light", label: "☀️ 仅亮色" },
            { value: "dark", label: "🌙 仅暗色" }
        ];

        function currentIndex() {
            var saved = "auto";
            try {
                saved = localStorage.getItem("WeatherSchemeMode") || "auto";
            } catch (error) {
                saved = "auto";
            }
            for (var i = 0; i < modes.length; i++) {
                if (modes[i].value === saved) return i;
            }
            return 0;
        }

        var toggle = document.createElement("div");
        toggle.id = "weather-scheme-toggle";
        toggle.className = "weather-scheme-toggle";
        toggle.title = "切换天气联动的明暗模式";

        function render() {
            toggle.textContent = modes[currentIndex()].label;
        }

        toggle.addEventListener("click", function () {
            var next = (currentIndex() + 1) % modes.length;
            try {
                localStorage.setItem("WeatherSchemeMode", modes[next].value);
            } catch (error) {
                /* ignore storage errors */
            }
            render();
            if (typeof window.applyWeatherSchemeNow === "function") {
                window.applyWeatherSchemeNow();
            }
        });

        render();
        sidebar.appendChild(toggle);
    }

    /* ---------- 初始化 ---------- */
    window.addEventListener("load", function () {
        initTime();
        initTocHide();
        initScrollTop();
        initCodeMoreBox();
        initWeatherSchemeToggle();
    });
})();