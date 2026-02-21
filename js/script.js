// main-visualの動画をスライドさせる
$(function () {
    const videoIds = ["video-first", "video-second", "video-third"];
    const videos = videoIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (videos.length !== 3) {
        console.warn("ビデオ要素が見つかりません");
        return;
    }

    const lis = videos.map((v) => v.parentElement);

    videos.forEach((video) => {
        video.removeAttribute("loop");
        video.loop = false;
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
    });

    $(lis[0]).show();
    $(videos[0]).show();
    lis.slice(1).forEach((li) => $(li).hide());
    videos.slice(1).forEach((v) => $(v).hide());

    const tryPlayVideo = (video) => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch((err) => console.warn("動画の再生に失敗しました:", err));
        }
    };
    tryPlayVideo(videos[0]);

    let currentVideoIndex = 0;
    const SLIDE_INTERVAL = 5000;

    const switchToNextVideo = () => {
        $(lis[currentVideoIndex]).hide();
        $(videos[currentVideoIndex]).hide();
        videos[currentVideoIndex].pause();
        currentVideoIndex = (currentVideoIndex + 1) % videos.length;
        $(lis[currentVideoIndex]).show();
        $(videos[currentVideoIndex]).show();
        videos[currentVideoIndex].currentTime = 0;
        tryPlayVideo(videos[currentVideoIndex]);
    };

    let slideTimer = setInterval(switchToNextVideo, SLIDE_INTERVAL);
    videos.forEach((v) => v.addEventListener("ended", switchToNextVideo));

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            clearInterval(slideTimer);
        } else {
            slideTimer = setInterval(switchToNextVideo, SLIDE_INTERVAL);
        }
    });
});

// ハンバーガーメニュー
$(function () {
    $(".js-hamburger").click(function () {
        $(".js-hamburger").toggleClass("is-active");
        $(".l-header__nav").toggleClass("open");
        $(".l-header__nav--list").toggleClass("open");
    });
});

// ヘッダーのmain-visual追従
$(function () {
    const header = $(".l-header");
    const getMainVisualHeight = () => $(".p-main-visual").outerHeight() || 0;
    const isMobileView = () => $(window).width() < 767;

    const getHeaderCss = (topVal, isFixed) => {
        const mobile = {
            top: topVal,
            left: "0",
            right: "0",
            width: "100%",
            transform: "none",
        };
        const isSub = header.hasClass("l-header--sub-page");
        const is404 = header.hasClass("l-header--404-page");

        if (isMobileView()) return mobile;

        if (isFixed) {
            if (isSub) {
                return { top: "0", left: "0", right: "0", width: "100%", transform: "none", marginLeft: "0", marginRight: "0" };
            }
            if (is404) {
                return { top: "0", left: "0", right: "0", width: "100%", transform: "none" };
            }
            return { top: "0", left: "0", right: "0", width: "100%" };
        }

        if (isSub && is404) return { ...mobile, top: topVal };
        if (isSub) {
            return {
                top: topVal,
                left: "50%",
                right: "auto",
                width: "85%",
                transform: "translateX(-50%)",
                marginLeft: "0",
                marginRight: "0",
            };
        }
        return { top: topVal, left: "7.5%", width: "85%" };
    };

    const setHeaderPosition = () => {
        const mainH = getMainVisualHeight();
        const initialTop = isMobileView() ? mainH : mainH - 47;
        const scrollTop = $(window).scrollTop();
        const isFixed = scrollTop >= initialTop;
        const topVal = isFixed ? "0" : initialTop - scrollTop + "px";

        header.css(getHeaderCss(topVal, isFixed));
        header.toggleClass("is-fixed-top", isFixed);
    };

    setHeaderPosition();
    $(window).on("resize", setHeaderPosition).on("scroll", setHeaderPosition);
});

// scroll-down要素のスムーススクロール
$(function () {
    $(".scroll_down a").on("click", function (e) {
        e.preventDefault();
        const target = $(this).attr("href");
        if (!target) return;
        const $el = $(target);
        if ($el.length) {
            $("html, body").animate({ scrollTop: $el.offset().top }, 800, "swing");
        }
    });
});

// ふわっと表示
$(function () {
    const FADE_OFFSET = 60;

    $(".p-service-page__card--list, .p-feature-page__card--list").each(function () {
        $(this)
            .find(".c-card--fadein")
            .each(function (index) {
                const $card = $(this);
                if (!$card.hasClass("fadein-left") && !$card.hasClass("fadein-right")) {
                    $card.addClass((index + 1) % 2 === 1 ? "fadein-right" : "fadein-left");
                }
            });
    });

    const applyFadeIn = (selector, useDelay = false) => {
        const wHeight = $(window).height();
        const scrollAmount = $(window).scrollTop();
        const threshold = wHeight - FADE_OFFSET;

        $(selector).each(function (i) {
            const $el = $(this);
            const inView = scrollAmount > $el.offset().top - threshold;
            if (useDelay && inView && !$el.hasClass("fadeIn")) {
                $el.delay(i * 400).queue(function (next) {
                    $el.addClass("fadeIn");
                    next();
                });
            } else if (inView) {
                $el.addClass("fadeIn");
            } else {
                $el.removeClass("fadeIn");
            }
        });
    };

    const fadeInSelectors = [
        ".js-fadein-left",
        ".c-card--fadein",
        ".section__contents--description",
        ".section__future--headline, .section__headline",
        ".profile-headline",
    ];

    $(window).scroll(function () {
        fadeInSelectors.forEach((sel) => applyFadeIn(sel));
        applyFadeIn(".future", true);
    });
});
