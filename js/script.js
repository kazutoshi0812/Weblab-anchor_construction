$(function() {
    const swiper = new Swiper(".p-main-visual__image--swiper", {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        breakpoints: {
            // 768px以上（PC表示）
            768: {
                slidesPerView: 'auto',
                spaceBetween: 0,
            },
        },
        // autoplay: {
        //     delay: 3500,
        //     disableOnInteraction: false,
        // },
    });

    const directShopSwiper = new Swiper(".p-direct-shop__swiper", {
        slidesPerView: 'auto',
        spaceBetween: 24,
        direction: 'horizontal',
        breakpoints: {
            // 768px以上（PC表示）でスワイパーを無効化
            768: {
                enabled: false,
            },
        },
    });
});

// ハンバーガーメニュー
$(function(){
    $('.js-hamburger').click(function(){
        $(".js-hamburger").toggleClass("is-active");
        $(".l-header__nav").toggleClass("open");
        $(".l-header__nav--list").toggleClass("open");
    });
});