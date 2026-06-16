/* =======================
About Scroll Animation
======================= */
const aboutScroll = document.querySelector(".about-scroll");
const aboutImg = document.querySelector(".about-scroll-img");
const aboutText = document.querySelector(".about-scroll-text");

function clamp(value, min, max) {
return Math.min(Math.max(value, min), max);
}

window.addEventListener("scroll", () => {

const rect = aboutScroll.getBoundingClientRect();
const total = aboutScroll.offsetHeight - window.innerHeight;

let progress = -rect.top / total;
progress = clamp(progress, 0, 1);

  // 图片从小图放大
  const scale = 0.38 + progress * 0.75;

aboutImg.style.transform =
    `translate(-50%,-50%) scale(${scale})`;

aboutImg.style.opacity = 0.75;

  // 文字渐显
const textProgress =
    clamp((progress - 0.30) / 0.35,0,1);

aboutText.style.opacity = textProgress;

});


/* =======================
About Card Reveal
======================= */
const aboutReveal = document.querySelector(".about-reveal");
function revealAboutCard(){
if (!aboutReveal) return;
const top = aboutReveal.getBoundingClientRect().top;
  const trigger = window.innerHeight * 0.75;
if (top < trigger) {
    aboutReveal.classList.add("active");
}
}
window.addEventListener("scroll", revealAboutCard);
revealAboutCard();

/* =======================
Project Element Reveal
======================= */

const projectReveals = document.querySelectorAll(".project-reveal");

function revealProjectElements(){
projectReveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    const trigger = window.innerHeight * 0.82;

    if (top < trigger) {
    item.classList.add("active");
    }
});
}

window.addEventListener("scroll", revealProjectElements);
revealProjectElements();

/* =======================
Exhibition Slideshow
======================= */

const exhibitionImages = [
"img/exhibition1.jpg",
"img/exhibition2.jpg",
"img/exhibition3.jpg"
];

let current = 0;

const slideshow = document.getElementById("slideshow");

if (slideshow) {
setInterval(() => {
    slideshow.style.opacity = 0;

    setTimeout(() => {
    current++;

    if (current >= exhibitionImages.length) {
        current = 0;
    }

    slideshow.src = exhibitionImages[current];
    slideshow.style.opacity = 1;
    }, 600);
}, 3500);
}


/* =======================
More Photos Slideshow
======================= */

const morePhotosImages = [
"img/more-photos-01.jpg",
"img/more-photos-02.jpg",
"img/more-photos-03.jpg",
"img/more-photos-04.jpg",
"img/more-photos-05.jpg"
];
let morePhotosCurrent = 0;
const morePhotosSlideshow = document.getElementById("morePhotosSlideshow");
if (morePhotosSlideshow) {
setInterval(() => {
    morePhotosSlideshow.style.opacity = 0;
    setTimeout(() => {
    morePhotosCurrent++;
    if (morePhotosCurrent >= morePhotosImages.length) {
        morePhotosCurrent = 0;
    }
    morePhotosSlideshow.src = morePhotosImages[morePhotosCurrent];
    morePhotosSlideshow.style.opacity = 1;
    }, 700);
}, 4000);
}

/* =======================
   Hero Slideshow
======================= */

const heroImages = [
  "img/hero-01.jpg",
  "img/hero-02.jpg",
  "img/hero-03.jpg"
];

let heroCurrent = 0;

const heroSlideshow = document.getElementById("heroSlideshow");

if (heroSlideshow) {
  setInterval(() => {
    heroSlideshow.style.opacity = 0;

    setTimeout(() => {
      heroCurrent = (heroCurrent + 1) % heroImages.length;

      const nextImage = new Image();
      nextImage.src = heroImages[heroCurrent];

      nextImage.onload = () => {
        heroSlideshow.src = nextImage.src;
        heroSlideshow.style.opacity = 1;
      };
    }, 900);
  }, 5000);
}

/* =======================
   Header color change by background
======================= */

const mainHeader = document.querySelector(".header");

function updateHeaderColor() {
  if (!mainHeader) return;

  const checkPoint = window.scrollY + 70;
  const sections = document.querySelectorAll("section");

  let currentSection = null;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (checkPoint >= top && checkPoint < bottom) {
      currentSection = section;
    }
  });

  if (!currentSection) return;

  const isLightSection =
    currentSection.classList.contains("about") ||
    currentSection.classList.contains("about-scroll") ||
    currentSection.classList.contains("projects") ||
    currentSection.classList.contains("contact") ||
    currentSection.classList.contains("light-screen");

  if (isLightSection) {
    mainHeader.classList.add("header-on-light");
    mainHeader.classList.remove("header-on-dark");
  } else {
    mainHeader.classList.add("header-on-dark");
    mainHeader.classList.remove("header-on-light");
  }
}

window.addEventListener("scroll", updateHeaderColor);
window.addEventListener("load", updateHeaderColor);
window.addEventListener("resize", updateHeaderColor);

updateHeaderColor();