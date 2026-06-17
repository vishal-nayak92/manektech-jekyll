function mobileNav() {
  document.querySelector('div.mobile-nav').setAttribute('style', 'right: 0vw;');
  document.querySelector('div.mobile-nav-screen').setAttribute('style', 'display:block;');
  document.querySelector('body').setAttribute('style', 'overflow: hidden;');
  document.querySelector('div.mobile-nav-btn').setAttribute('onclick', 'bodyFunctions()');
  document.querySelector('.mobile-dotnav-close').setAttribute('style', 'opacity: 1;');
  for (var i = 0; i < 3; i++) {
    document.querySelectorAll('.nav-dot')[i].setAttribute('style', 'opacity:0;');
  }
}
function bodyFunctions() {
  var navigation = document.querySelector('div.mobile-nav');
  navigation.setAttribute('style', 'right: -220vw;');
  document.querySelector('div.mobile-nav-screen').setAttribute('style', 'display:none;');
  document.querySelector('body').setAttribute('style', '');
  document.querySelector('div.mobile-nav-btn').setAttribute('onclick', 'mobileNav()');
  document.querySelector('.mobile-dotnav-close').setAttribute('style', 'opacity: 0;');
  for (var i = 0; i < 3; i++) {
    document.querySelectorAll('.nav-dot')[i].setAttribute('style', 'opacity:1;');
  }
}
  function mobilePracticeAreasOpen(e) {
    e.firstElementChild.innerHTML = "-";
    e.setAttribute('onclick', 'mobilePracticeAreasClose(this)');
    e.nextElementSibling.nextElementSibling.setAttribute('style', 'display:block;');
  }

  function mobilePracticeAreasClose(e) {
    e.firstElementChild.innerHTML = "+";
    e.setAttribute('onclick', 'mobilePracticeAreasOpen(this)');
    e.nextElementSibling.nextElementSibling.setAttribute('style', 'display:none;');
  }

  const nav = document.getElementById("mobile-sticky");
nav.classList.add("show"); 
const openBtn = document.getElementById("mobile-form-button");
const closeBtn = document.getElementById("close-form-button");
const modal = document.getElementById("mobile-form");
if (openBtn && closeBtn && modal) {
  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

let lastScrollY = window.scrollY;
let lastShowY = lastScrollY;
const HIDE_THRESHOLD = 150;
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight;
  const windowHeight = window.innerHeight;
  if (currentScrollY + windowHeight >= scrollHeight - 50) {
    nav.classList.remove("hide");
    nav.classList.add("show");
    lastShowY = currentScrollY;
  } else if (currentScrollY > lastScrollY) {
    if (currentScrollY - lastShowY > HIDE_THRESHOLD) {
      nav.classList.remove("show");
      nav.classList.add("hide");
    } else {
      nav.classList.remove("hide");
      nav.classList.add("show");
    }
  } else {
    nav.classList.remove("hide");
    nav.classList.add("show");
    lastShowY = currentScrollY;
  }
  lastScrollY = currentScrollY;
});

