const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButon = document.querySelector("#menu-open-button");
const menuCloseButon = document.querySelector("#menu-close-button");

menuOpenButon.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

menuCloseButon.addEventListener("click", () => {
  menuOpenButon.click();
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    console.log("clicked");
    menuOpenButon.click();
  });
});


const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  spaceBetween: 25,
  grabCursor: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,    
  }

}
});