
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      nav.classList.toggle('open');
    });
  }

  const scheduleBtn = document.getElementById('toggleSchedule');
  const scheduleBlock = document.getElementById('scheduleBlock');
  if(scheduleBtn && scheduleBlock){
    scheduleBtn.addEventListener('click', function(){
      scheduleBlock.classList.toggle('active');
    });
  }

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Дякую! Повідомлення відправлено.');
      form.reset();
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox .close');
  if(lightbox && lightboxImg){
    document.querySelectorAll('.gallery-grid img').forEach(function(img){
      img.addEventListener('click', function(){
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
      });
    });
    if(closeBtn){
      closeBtn.addEventListener('click', function(){
        lightbox.style.display = 'none';
      });
    }
    lightbox.addEventListener('click', function(e){
      if(e.target === lightbox){
        lightbox.style.display = 'none';
      }
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
  }

  const practiceBtn = document.querySelector(".practice-dropdown > .dropbtn");
  const practiceMenu = document.querySelector(".practice-dropdown > .dropdown-content");

  const zzsoBtn = document.querySelector(".sub-dropbtn");
  const zzsoMenu = document.querySelector(".sub-dropdown-content");

  if (practiceBtn && practiceMenu) {
    practiceBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      practiceMenu.classList.toggle("show");
    });
  }

  if (zzsoBtn && zzsoMenu) {
    zzsoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      zzsoMenu.classList.toggle("show");
    });
  }

  document.addEventListener("click", function () {
    if (practiceMenu) practiceMenu.classList.remove("show");
    if (zzsoMenu) zzsoMenu.classList.remove("show");
  });
});
