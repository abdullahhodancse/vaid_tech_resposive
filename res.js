$(document).ready(function() {
    // Open modal on button click
    $('#contactBtn').click(function() {
        $('#contactModal').modal('show');
    });

    
});






 var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
