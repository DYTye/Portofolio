
// main.js
import "./style.css";

import navbar from "./header.html?raw";
import footer from "./footer.html?raw";
import homePage from "./landing.html?raw";
import projectPage from "./project.html?raw";
import artPage from "./art.html?raw";
import botNav from "./bottomNav.html?raw";

import pasar3d from "./assets/project/pasar3d.html?raw";
import sidangpanic from "./assets/project/sidangpanic.html?raw";
import bfod from "./assets/project/bfod.html?raw";
import setupPage from "./setup.html?raw";
import smartreceipt from "./assets/project/smartreceipt.html?raw";
import quizfrankk from "./assets/project/quizfrankk.html?raw";


import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import "@fortawesome/fontawesome-free/css/all.min.css";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";

// ========================================
// SWIPER INSTANCES
// ========================================

let mainSwiperInstance = null;
let projectSwiperInstances = [];
let artAnimationContext = null;

function swiperDestroy() {
  // Hancurkan semua nested project swiper
  projectSwiperInstances.forEach((swiper) => {
    if (swiper && !swiper.destroyed) {
      swiper.destroy(true, true);
    }
  });

  projectSwiperInstances = [];

  // Hancurkan main swiper
  if (mainSwiperInstance && !mainSwiperInstance.destroyed) {
    mainSwiperInstance.destroy(true, true);
  }

  mainSwiperInstance = null;
}

// ========================================
// INITIAL SETUP
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  const footerPlaceholder = document.getElementById("footer-placeholder");
  const mainElement = document.getElementById("main");
  const navbarPlaceholder = document.getElementById("navbar-placeholder");
  const botNavElement = document.getElementById("botNav");

  if (footerPlaceholder) footerPlaceholder.innerHTML = footer;
  if (mainElement) mainElement.innerHTML = homePage;
  if (navbarPlaceholder) navbarPlaceholder.innerHTML = navbar;
  if (botNavElement) botNavElement.innerHTML = botNav;

  navbarRun();
  initBebekInteraction();
});

// ========================================
// LOADING SCREEN
// ========================================

window.addEventListener("load", () => {
  const loading = document.getElementById("loading");

  if (loading) {
    gsap.to(loading, {
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power2.inOut",
      onComplete: () => {
        loading.style.display = "none";
        bebekAwal();
      },
    });
  } else {
    bebekAwal();
  }
});

// ========================================
// RANDOM COLOR
// ========================================

function ranColor() {
  const colors = [
    "bg-[#d23b7b]",
    "bg-[#831C91]",
    "bg-[#462C7D]",
    "bg-[#FCBF49]",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

// ========================================
// NAVBAR
// ========================================

function navbarRun() {
  const navItems = document.querySelectorAll(".nav-items");
  const bg = document.getElementById("bg");
  const bgBot = document.getElementById("bg-bot");

  function moveIndicator(nav, indicator) {
    if (!nav || !indicator || !nav.parentElement) return;

    const navPosition = nav.getBoundingClientRect();
    const parentPosition = nav.parentElement.getBoundingClientRect();

    indicator.style.width = `${navPosition.width}px`;
    indicator.style.height = `${navPosition.height}px`;
    indicator.style.left = `${navPosition.left - parentPosition.left}px`;
    indicator.style.top = `${navPosition.top - parentPosition.top}px`;
  }

  navItems.forEach((nav) => {
    nav.addEventListener("click", () => {
      moveIndicator(nav, bg);
      moveIndicator(nav, bgBot);
    });
  });

  if (navItems.length > 0) {
    setTimeout(() => {
      moveIndicator(navItems[0], bg);

      // Item terakhir untuk indikator bottom navigation
      if (navItems.length > 5) {
        moveIndicator(navItems[5], bgBot);
      }
    }, 100);
  }
}

// ========================================
// HOME PAGE
// ========================================

function renderHome() {
  swiperDestroy();

  const mainElement = document.getElementById("main");
  if (!mainElement) return;

  mainElement.innerHTML = homePage;

  window.scrollTo({ top: 0, behavior: "smooth" });

  const bebek = document.getElementById("bebek");
  if (bebek) bebek.classList.remove("hidden");

  const body = document.getElementById("body");
  if (body) {
    body.classList.add("bg-[url('/public/bgc.webp')]");
    body.classList.remove("bg-[#212326]");
  }

  const footerElement = document.getElementById("footer-placeholder");

  if (footerElement) {
    footerElement.classList.remove(
      "h-fit",
      "w-fit",
      "mx-auto",
      "rounded-md",
      "bg-[#212326]/70",
      "backdrop-blur-sm",
      "text-amber-100"
    );
  }

  const glass = document.getElementById("glass");

  if (glass) {
    glass.classList.remove("opacity-100");
  }

  bebekAwal();
}

// ========================================
// PROJECT PAGE
// ========================================

function renderProject() {
  // Bersihkan swiper lama sebelum mengganti DOM
  swiperDestroy();

  const mainElement = document.getElementById("main");
  if (!mainElement) return;

  // Render kerangka dari project.html
  mainElement.innerHTML = projectPage;

  // Masukkan masing-masing project ke slide
  
const smartReceiptElement = document.getElementById("smart-receipt");
const sidangElement = document.getElementById("sidang-panic");
const pasarElement = document.getElementById("pasar");
const bfodElement = document.getElementById("bfod");
const quizElement = document.getElementById("quiz-frankk");

if (smartReceiptElement) smartReceiptElement.innerHTML = smartreceipt;
if (sidangElement) sidangElement.innerHTML = sidangpanic;
if (pasarElement) pasarElement.innerHTML = pasar3d;
if (bfodElement) bfodElement.innerHTML = bfod;
if (quizElement) quizElement.innerHTML = quizfrankk;


  window.scrollTo({ top: 0, behavior: "smooth" });

  // Atur elemen halaman
  const bebek = document.getElementById("bebek");
  if (bebek) bebek.classList.add("hidden");

  const footerElement = document.getElementById("footer-placeholder");

  if (footerElement) {
    footerElement.classList.add(
      "h-fit",
      "w-fit",
      "mx-auto",
      "rounded-md",
      "bg-[#212326]/70",
      "backdrop-blur-sm",
      "text-amber-100"
    );
  }

  const body = document.getElementById("body");

  if (body) {
    body.classList.remove("bg-[url('/public/bgc.webp')]");
    body.classList.add(
      "bg-[#212326]",
      "lg:bg-[url('/public/bgc.webp')]"
    );
  }

  const glass = document.getElementById("glass");

  if (glass) {
    glass.classList.add(
      "opacity-100",
      "bg-[#212326]",
      "lg:bg-[#212326]/70"
    );
  }

  // Animasi halaman project
  const projectContainer = document.getElementById("anima");

  if (projectContainer) {
    gsap.fromTo(
      projectContainer,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "back.out(1.7)",
      }
    );
  }

  // Inisialisasi swiper setelah semua HTML masuk ke DOM
  setTimeout(() => {
    initProjectSwipers();
  }, 100);
}

// ========================================
// PROJECT SWIPER INITIALIZATION
// ========================================

function initProjectSwipers() {
  const mainContainer = document.querySelector(".swiper-main");

  if (!mainContainer) return;

  // Main carousel: perpindahan antar project
  mainSwiperInstance = new Swiper(mainContainer, {
    modules: [Navigation, Pagination],

    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,

    loop: true,
    grabCursor: true,
    observer: true,
    observeParents: true,

    navigation: {
      nextEl: mainContainer.querySelector(".main-next"),
      prevEl: mainContainer.querySelector(".main-prev"),
    },

    pagination: {
      el: mainContainer.querySelector(".main-pagination"),
      clickable: true,
    },
  });

  // Nested carousel: screenshot di masing-masing project
  const nestedSwipers = document.querySelectorAll(".swiper-project");

  nestedSwipers.forEach((element) => {
    const pagination = element.querySelector(".project-pagination");
    const nextButton = element.querySelector(".project-next");
    const prevButton = element.querySelector(".project-prev");

    const swiper = new Swiper(element, {
      modules: [Navigation, Pagination, Autoplay],

      slidesPerView: 1,
      speed: 600,
      loop: true,

      observer: true,
      observeParents: true,

      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },

      pagination: pagination
        ? {
            el: pagination,
            clickable: true,
          }
        : undefined,

      navigation: nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton,
          }
        : undefined,
    });

    projectSwiperInstances.push(swiper);
  });
}

// ========================================
// ART PAGE
// ========================================


function animateArtPage() {
  if (artAnimationContext) {
    artAnimationContext.revert();
    artAnimationContext = null;
  }

  const mainElement = document.getElementById("main");
  if (!mainElement) return;

  artAnimationContext = gsap.context(() => {

    // HERO ANIMATION
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(".art-label", {
      opacity: 0,
      y: 20,
      duration: 0.7,
    })
      .from(".art-title", {
        opacity: 0,
        y: 60,
        scale: 0.9,
        duration: 1,
      }, "-=0.3")
      .from(".art-quote", {
        opacity: 0,
        y: 25,
        duration: 0.8,
      }, "-=0.5")
      .from(".art-scroll", {
        opacity: 0,
        y: 15,
        duration: 0.7,
      }, "-=0.3");


    // GALLERY HEADING
    gsap.from(".art-gallery-heading", {
      scrollTrigger: {
        trigger: ".art-gallery-heading",
        scroller: window,
        start: "top 85%",
        once: true,
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });


    // GALLERY ITEMS
    gsap.from(".art-gallery-item", {
      scrollTrigger: {
        trigger: ".art-gallery-item",
        scroller: window,
        start: "top 90%",
        once: true,
      },
      opacity: 0,
      y: 50,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });


    // FOOTER
    gsap.from(".art-gallery-footer", {
      scrollTrigger: {
        trigger: ".art-gallery-footer",
        scroller: window,
        start: "top 90%",
        once: true,
      },
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power3.out",
    });

  }, mainElement);

  ScrollTrigger.refresh();
}


function renderArt() {
  swiperDestroy();

  // Cleanup previous animation
  if (artAnimationContext) {
    artAnimationContext.revert();
    artAnimationContext = null;
  }

  const mainElement = document.getElementById("main");
  if (!mainElement) return;

  mainElement.innerHTML = artPage;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  const bebek = document.getElementById("bebek");
  if (bebek) bebek.classList.add("hidden");

  const body = document.getElementById("body");

  if (body) {
    body.classList.remove(
      "lg:bg-[url('/public/bgc.webp')]",
      "bg-[url('/public/bgc.webp')]"
    );

    body.classList.add("bg-[#212326]");
  }

  // Initialize GSAP animation
  animateArtPage();

  // Initialize Swiper
  setTimeout(() => {
    const artSwipers = document.querySelectorAll(".swiper-project");

    artSwipers.forEach((element) => {

      const pagination =
        element.querySelector(".swiper-pagination") ||
        element.querySelector(".project-pagination");

      const nextButton =
        element.querySelector(".swiper-button-next") ||
        element.querySelector(".project-next");

      const prevButton =
        element.querySelector(".swiper-button-prev") ||
        element.querySelector(".project-prev");

      const swiper = new Swiper(element, {
        modules: [Navigation, Pagination, Autoplay],

        slidesPerView: 1,
        speed: 1000,
        loop: true,

        observer: true,
        observeParents: true,
        watchSlidesProgress: true,

        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },

        pagination: pagination
          ? {
              el: pagination,
              clickable: true,
            }
          : undefined,

        navigation:
          nextButton && prevButton
            ? {
                nextEl: nextButton,
                prevEl: prevButton,
              }
            : undefined,
      });

      projectSwiperInstances.push(swiper);

      swiper.update();
    });

    ScrollTrigger.refresh();

  }, 100);
}


// ========================================
// SETUP PAGE
// ========================================

function renderSetup() {
  swiperDestroy();

  const mainElement = document.getElementById("main");
  if (!mainElement) return;

  mainElement.innerHTML = setupPage;

  const bebek = document.getElementById("bebek");
  if (bebek) bebek.classList.add("hidden");

  const body = document.getElementById("body");

  if (body) {
    body.classList.remove(
      "lg:bg-[url('/public/bgc.webp')]",
      "bg-[url('/public/bgc.webp')]"
    );

    body.classList.add("bg-[#212326]");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ========================================
// NAVIGATION EVENT DELEGATION
// ========================================

document.addEventListener("click", (event) => {
  if (event.target.closest(".lofi")) {
    renderHome();
    return;
  }

  if (event.target.closest(".project")) {
    renderProject();
    return;
  }

  if (event.target.closest(".art")) {
    renderArt();
    return;
  }

  if (event.target.closest(".setup")) {
    renderSetup();
    return;
  }

  if (event.target.closest(".source")) {
    window.location.href = "https://github.com/DYTye";
  }
});

// ========================================
// BEBEK ANIMATION
// ========================================

function bebekAwal() {
  const bebek = document.getElementById("bebek");

  if (!bebek || bebek.classList.contains("hidden")) return;

  gsap.fromTo(
    bebek,
    { rotationY: 0 },
    {
      rotationY: 360,
      duration: 1,
      ease: "back.out(1.5)",
    }
  );
}

function initBebekInteraction() {
  document.addEventListener("mouseenter", (event) => {
    const bebek = event.target.closest("#bebek");

    if (!bebek || bebek.dataset.animating === "true") return;

    bebek.dataset.animating = "true";

    gsap.fromTo(
      bebek,
      { rotationY: 0 },
      {
        rotationY: 360,
        duration: 1,
        ease: "back.out(1.7)",
        onComplete: () => {
          bebek.dataset.animating = "false";
        },
      }
    );
  }, true);
}
