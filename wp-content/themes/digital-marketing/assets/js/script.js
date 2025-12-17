   var swiper = new Swiper(".mySwiper", {
        slidesPerView: 2,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            1024: {
                slidesPerView: 2,
            }
        }
    });
  // FAQ Toggle
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const faq = btn.parentElement;
      faq.classList.toggle("active");
    });
  });

const cards = document.querySelectorAll('.service-card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 30px #8f68ff';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = 'none';
  });
});


  