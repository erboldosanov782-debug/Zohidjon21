var reviewsSwiper = new Swiper(".reviewsSwiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
        delay: 2000,           // 4 soniyada 1 marta
        disableOnInteraction: false,
        pauseOnMouseEnter: true, // Sichqoncha ustida to'xtaydi
    },
    breakpoints: {
        640: { slidesPerView: 10 },
        1024: { slidesPerView: 10 },
    },
});
   