(function () {
    "use strict";

    /* 站点根路径（由模板注入，兼容 GitHub Pages 子路径） */
    var SITE_BASE = window.SITE_BASE || "/";

    /* ---------- 中英文自动空格 ---------- */
    var panguScript = document.createElement("script");
    panguScript.src = "//cdn.bootcss.com/pangu/4.0.7/pangu.min.js";
    panguScript.addEventListener("load", function () {
        if (window.pangu) window.pangu.spacingPage();
    });
    document.head.appendChild(panguScript);

    /* ---------- 机械时钟 ---------- */
    function setDeg(element, deg) {
        element.style.transform = "rotate(" + deg + "deg)";
    }

    function initTime() {
        var now = new Date(Date.now() + 3000);
        var perHour = 360 / 12;
        var perHourMinute = perHour / 60;
        var perSecond = 360 / 60;
        var hour = document.querySelector(".hour");
        var minute = document.querySelector(".minute");
        var second = document.querySelector(".second");
        if (!hour || !minute || !second) return;
        setDeg(hour, (now.getHours() % 12) * perHour + now.getMinutes() * perHourMinute);
        setDeg(minute, now.getMinutes() * perSecond + now.getSeconds() * perSecond / 60);
        setDeg(second, now.getSeconds() * perSecond);
    }

    /* ---------- 目录折叠展开 ---------- */
    function initTocHide() {
        var toc = document.querySelector(".widget--toc");
        if (!toc) return;
        window.addEventListener(
            "scroll",
            function () {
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

    /* ---------- 初始化 ---------- */
    window.addEventListener("load", function () {
        initTime();
        initTocHide();
        initScrollTop();
        initCodeMoreBox();

    });
})();