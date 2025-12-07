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
    $(window).on("scroll", function () {
        const scrollTop = $(window).scrollTop();
        const header = $(".l-header");
        const initialTop = 913;

        if (scrollTop >= initialTop) {
            // スクロール位置が800px以上の場合、画面上部に固定
            header.css({
                top: "0",
                left: "0",
                right: "0",
                width: "100%",
            });
            header.addClass("is-fixed-top");
        } else {
            // スクロール位置が800px未満の場合、main-visualに追従
            const newTop = initialTop - scrollTop;
            header.css({
                top: newTop + "px",
                left: "7.5%",
                // right: "5%",
                width: "85%",
            });
            header.removeClass("is-fixed-top");
        }
    });
});
