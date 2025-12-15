$(function () {
    const swiper = new Swiper(".p-main-visual__image--swiper", {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        breakpoints: {
            // 768px以上（PC表示）
            768: {
                slidesPerView: "auto",
                spaceBetween: 0,
            },
        },
        // autoplay: {
        //     delay: 3500,
        //     disableOnInteraction: false,
        // },
    });

    const directShopSwiper = new Swiper(".p-direct-shop__swiper", {
        slidesPerView: "auto",
        spaceBetween: 24,
        direction: "horizontal",
        breakpoints: {
            // 768px以上（PC表示）でスワイパーを無効化
            768: {
                enabled: false,
            },
        },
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

        if (isMobileView()) {
            // SP表示：常に幅100%、main-visualの下-47px
            header.css({
                top: mainVisualHeight - 47 + "px",
                left: "0",
                right: "0",
                width: "100%",
                transform: "none",
            });
        } else {
            // PC表示
            if (isSubPage) {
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
        const initialTop = mainVisualHeight - 47;
        const isSubPage = header.hasClass("l-header--sub-page");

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
                if (isSubPage) {
                    // サブページ：幅85%、中央配置
                    header.css({
                        top: "0",
                        left: "50%",
                        right: "auto",
                        width: "85%",
                        transform: "translateX(-50%)",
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
                if (isSubPage) {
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
