// main-visualの動画をスライドさせる
$(function () {
    // <video>要素を直接取得
    const videoFirst = document.getElementById("video-first");
    const videoSecond = document.getElementById("video-second");
    const videoThird = document.getElementById("video-third");

    // 要素が存在しない場合は処理を中断
    if (!videoFirst || !videoSecond || !videoThird) {
        console.warn("ビデオ要素が見つかりません");
        return;
    }

    // <li>要素を取得（親要素）
    const liFirst = videoFirst.parentElement;
    const liSecond = videoSecond.parentElement;
    const liThird = videoThird.parentElement;

    // 動画のloop属性を削除（endedイベントを発生させるため）
    videoFirst.removeAttribute("loop");
    videoSecond.removeAttribute("loop");
    videoThird.removeAttribute("loop");
    videoFirst.loop = false;
    videoSecond.loop = false;
    videoThird.loop = false;

    // 初期表示の設定（画面幅に関係なく）
    // videoFirstは表示、videoSecondとvideoThirdは非表示
    $(liFirst).show();
    $(videoFirst).show();
    $(liSecond).hide();
    $(videoSecond).hide();
    $(liThird).hide();
    $(videoThird).hide();

    // 動画の再生準備
    const prepareVideo = (video) => {
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
    };

    // すべての動画を準備
    prepareVideo(videoFirst);
    prepareVideo(videoSecond);
    prepareVideo(videoThird);

    // 動画の再生を試行する関数
    const tryPlayVideo = (video) => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch((error) => {
                console.warn("動画の再生に失敗しました:", error);
            });
        }
    };

    // 初期動画の再生を試行
    tryPlayVideo(videoFirst);

    // 現在表示中の動画のインデックス（0: videoFirst, 1: videoSecond, 2: videoThird）
    let currentVideoIndex = 0;
    const videos = [videoFirst, videoSecond, videoThird];
    const lis = [liFirst, liSecond, liThird];

    // 動画を切り替える関数
    const switchToNextVideo = () => {
        // 現在の動画を非表示
        $(lis[currentVideoIndex]).hide();
        $(videos[currentVideoIndex]).hide();
        videos[currentVideoIndex].pause();

        // 次の動画のインデックスを計算（ループ）
        currentVideoIndex = (currentVideoIndex + 1) % videos.length;

        // 次の動画を表示
        $(lis[currentVideoIndex]).show();
        $(videos[currentVideoIndex]).show();
        videos[currentVideoIndex].currentTime = 0;
        tryPlayVideo(videos[currentVideoIndex]);
    };

    // 5秒間隔でスライドするタイマー
    const SLIDE_INTERVAL = 5000; // 5秒
    let slideTimer = setInterval(switchToNextVideo, SLIDE_INTERVAL);

    // 動画の再生が終わった場合も次の動画に切り替え
    videoFirst.addEventListener("ended", switchToNextVideo);
    videoSecond.addEventListener("ended", switchToNextVideo);
    videoThird.addEventListener("ended", switchToNextVideo);

    // ページが非表示になったらタイマーを停止、表示されたら再開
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
    // main-visualの高さを取得する関数
    function getMainVisualHeight() {
        return $(".p-main-visual").outerHeight() || 0;
    }

    // 画面幅を取得する関数
    function isMobileView() {
        return $(window).width() < 767;
    }

    // 初期位置を設定
    function setInitialHeaderPosition() {
        const header = $(".l-header");
        const mainVisualHeight = getMainVisualHeight();
        const isSubPage = header.hasClass("l-header--sub-page");
        const is404Page = header.hasClass("l-header--404-page");

        if (isMobileView()) {
            // SP表示：常に幅100%、headerのtopを0に
            header.css({
                top: "0",
                left: "0",
                right: "0",
                width: "100%",
                transform: "none",
            });
        } else {
            // PC表示
            if (isSubPage && is404Page) {
                // 404ページ：幅100%
                header.css({
                    top: mainVisualHeight - 47 + "px",
                    left: "0",
                    right: "0",
                    width: "100%",
                    transform: "none",
                });
            } else if (isSubPage) {
                // サブページ：幅85%、中央配置
                header.css({
                    top: mainVisualHeight - 47 + "px",
                    left: "50%",
                    right: "auto",
                    width: "85%",
                    transform: "translateX(-50%)",
                    marginLeft: "0",
                    marginRight: "0",
                });
            } else {
                // トップページ：幅85%、main-visualの下-47px
                header.css({
                    top: mainVisualHeight - 47 + "px",
                    left: "7.5%",
                    width: "85%",
                });
            }
        }
    }

    // 初期位置を設定
    setInitialHeaderPosition();

    // リサイズ時にも再計算
    $(window).on("resize", function () {
        setInitialHeaderPosition();
    });

    // スクロール時の処理
    $(window).on("scroll", function () {
        const scrollTop = $(window).scrollTop();
        const header = $(".l-header");
        const mainVisualHeight = getMainVisualHeight();
        const initialTop = isMobileView() ? mainVisualHeight : mainVisualHeight - 47;
        const isSubPage = header.hasClass("l-header--sub-page");
        const is404Page = header.hasClass("l-header--404-page");

        if (scrollTop >= initialTop) {
            // スクロール位置がmain-visualの高さ以上の場合、画面上部に固定
            if (isMobileView()) {
                // SP表示：常に幅100%
                header.css({
                    top: "0",
                    left: "0",
                    right: "0",
                    width: "100%",
                    transform: "none",
                });
            } else {
                // PC表示
                if (isSubPage && is404Page) {
                    // 404ページ：幅100%
                    header.css({
                        top: "0",
                        left: "0",
                        right: "0",
                        width: "100%",
                        transform: "none",
                    });
                } else if (isSubPage) {
                    // サブページ：幅100%
                    header.css({
                        top: "0",
                        left: "0",
                        right: "0",
                        width: "100%",
                        transform: "none",
                        marginLeft: "0",
                        marginRight: "0",
                    });
                } else {
                    // トップページ：幅100%
                    header.css({
                        top: "0",
                        left: "0",
                        right: "0",
                        width: "100%",
                    });
                }
            }
            header.addClass("is-fixed-top");
        } else {
            // スクロール位置がmain-visualの高さ未満の場合、main-visualに追従
            const newTop = initialTop - scrollTop;

            if (isMobileView()) {
                // SP表示：常に幅100%
                header.css({
                    top: newTop + "px",
                    left: "0",
                    right: "0",
                    width: "100%",
                    transform: "none",
                });
            } else {
                // PC表示
                if (isSubPage && is404Page) {
                    // 404ページ：幅100%
                    header.css({
                        top: newTop + "px",
                        left: "0",
                        right: "0",
                        width: "100%",
                        transform: "none",
                    });
                } else if (isSubPage) {
                    // サブページ：幅85%、中央配置
                    header.css({
                        top: newTop + "px",
                        left: "50%",
                        right: "auto",
                        width: "85%",
                        transform: "translateX(-50%)",
                        marginLeft: "0",
                        marginRight: "0",
                    });
                } else {
                    // トップページ：幅85%
                    header.css({
                        top: newTop + "px",
                        left: "7.5%",
                        width: "85%",
                    });
                }
            }
            header.removeClass("is-fixed-top");
        }
    });
});

// scroll-down要素のスムーススクロール機能
$(function () {
    $(".scroll_down a").on("click", function (e) {
        e.preventDefault();
        const target = $(this).attr("href");
        if (target) {
            const targetElement = $(target);
            if (targetElement.length) {
                const offset = targetElement.offset().top;
                $("html, body").animate(
                    {
                        scrollTop: offset,
                    },
                    800,
                    "swing"
                );
            }
        }
    });
});

// 左からフェードイン（表示領域に入ったら is-inview を付与）
// $(function () {
//     const targets = Array.from(document.querySelectorAll(".js-fadein-left"));
//     if (targets.length === 0) return;

//     const reveal = (el) => {
//         el.classList.add("is-inview");
//     };

//     if ("IntersectionObserver" in window) {
//         const observer = new IntersectionObserver(
//             (entries) => {
//                 entries.forEach((entry) => {
//                     if (!entry.isIntersecting) return;
//                     reveal(entry.target);
//                     observer.unobserve(entry.target);
//                 });
//             },
//             {
//                 root: null,
//                 rootMargin: "0px 0px -10% 0px",
//                 threshold: 0.1,
//             }
//         );

//         targets.forEach((el) => observer.observe(el));
//         return;
//     }

//     // IntersectionObserver 非対応ブラウザ向けフォールバック
//     const check = () => {
//         const winH = window.innerHeight || document.documentElement.clientHeight;
//         targets.forEach((el) => {
//             if (el.classList.contains("is-inview")) return;
//             const rect = el.getBoundingClientRect();
//             if (rect.top < winH * 0.9) {
//                 reveal(el);
//             }
//         });
//     };

//     check();
//     window.addEventListener("scroll", check, { passive: true });
//     window.addEventListener("resize", check, { passive: true });
// });

// ふわっと表示
$(function () {
    // ページ読み込み時にカードの初期化処理
    $(".p-service-page__card--list, .p-feature-page__card--list").each(function () {
        const $list = $(this);
        const $cards = $list.find(".c-card--fadein");
        
        // 各カードに初期クラスを追加（奇数番目は右から、偶数番目は左から）
        $cards.each(function (index) {
            const $card = $(this);
            const isOdd = (index + 1) % 2 === 1;
            
            if (!$card.hasClass("fadein-left") && !$card.hasClass("fadein-right")) {
                if (isOdd) {
                    $card.addClass("fadein-right");
                } else {
                    $card.addClass("fadein-left");
                }
            }
        });
    });

    $(window).scroll(function () {
        const wHeight = $(window).height();
        const scrollAmount = $(window).scrollTop();

        // 左からフェードイン（.js-fadein-left 要素に対する処理）
        $(".js-fadein-left").each(function () {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this).addClass("fadeIn");
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });

        // service page cardの処理（奇数番目は右から、偶数番目は左から）
        $(".c-card--fadein").each(function () {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this).addClass("fadeIn");
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });

        // future sectionの処理
        $(".future").each(function (i) {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this)
                        .delay(i * 400)
                        .queue(function (next) {
                            $(this).addClass("fadeIn");
                            next();
                        });
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });

        // .section-main-visual > strong 要素に対する処理
        $(".section__contents--description").each(function () {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this).addClass("fadeIn");
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });

        $(".section__future--headline, .section__headline").each(function () {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this).addClass("fadeIn");
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });

        $(".profile-headline").each(function () {
            const targetPosition = $(this).offset().top;
            if (scrollAmount > targetPosition - wHeight + 60) {
                if (!$(this).hasClass("fadeIn")) {
                    $(this).addClass("fadeIn");
                }
            } else {
                $(this).removeClass("fadeIn");
            }
        });
    });
});
