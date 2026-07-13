'use strict';

// ----------------------------------------------------
// ADVANCED UI ELEMENTS (CURSOR, PARTICLES, PROGRESS)
// ----------------------------------------------------

// Particle Canvas Background
const initParticlesBg = () => {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let particles = [];
  const particleCount = 45;
  let mouse = { x: null, y: null, radius: 150 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.color = Math.random() > 0.5 ? "rgba(139, 92, 246, 0.18)" : "rgba(236, 72, 153, 0.18)";
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      // Mouse proximity interaction
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          let force = (mouse.radius - distance) / mouse.radius;
          let angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.2;
          this.y -= Math.sin(angle) * force * 1.2;
        }
      }
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Connect particles to mouse
    if (mouse.x !== null && mouse.y !== null) {
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 110) {
          ctx.strokeStyle = document.body.classList.contains("light-mode") 
            ? `rgba(109, 40, 217, ${0.08 * (1 - distance / 110)})`
            : `rgba(139, 92, 246, ${0.12 * (1 - distance / 110)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateParticles);
  }
  animateParticles();
};
initParticlesBg();

// Custom Cursor Engine
const initCustomCursor = () => {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");
  if (!cursorDot || !cursorOutline) return;

  let cursorX = 0, cursorY = 0;
  let outlineX = 0, outlineY = 0;
  let isCursorActive = false;

  window.addEventListener("mousemove", (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    
    if (!isCursorActive) {
      document.body.classList.add("cursor-active");
      isCursorActive = true;
    }
    
    cursorDot.style.left = `${cursorX}px`;
    cursorDot.style.top = `${cursorY}px`;
  });

  function updateOutlineCursor() {
    let ease = 0.12;
    outlineX += (cursorX - outlineX) * ease;
    outlineY += (cursorY - outlineY) * ease;
    
    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
    
    requestAnimationFrame(updateOutlineCursor);
  }
  updateOutlineCursor();

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-active");
    isCursorActive = false;
  });

  // Setup cursor hover detection on interactive elements
  const updateHoverTargets = () => {
    const hoverTargets = document.querySelectorAll("a, button, [data-testimonials-item], .project-item, .blog-post-item, input, textarea, .filter-item button");
    hoverTargets.forEach(target => {
      // Avoid double listeners
      target.removeEventListener("mouseenter", addHoverClass);
      target.removeEventListener("mouseleave", removeHoverClass);
      
      target.addEventListener("mouseenter", addHoverClass);
      target.addEventListener("mouseleave", removeHoverClass);
    });
  };

  const addHoverClass = () => document.body.classList.add("cursor-hover");
  const removeHoverClass = () => document.body.classList.remove("cursor-hover");

  updateHoverTargets();
  
  // Expose function globally so we can refresh target listeners after page transitions
  window.refreshCursorTargets = updateHoverTargets;
};
initCustomCursor();

// Scroll Progress Tracker
const initScrollProgress = () => {
  window.addEventListener("scroll", () => {
    const scrollProgress = document.querySelector(".scroll-progress");
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrollPercent}%`;
  });
};
initScrollProgress();

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

let isTransitioning = false;

// Function to animate skill progress circles
const animateSkillsCircles = (pageElement) => {
  const skillCards = pageElement.querySelectorAll(".skills-card");
  if (!skillCards.length) return;
  
  skillCards.forEach(card => {
    const skillValue = parseInt(card.dataset.skill);
    const circle = card.querySelector(".skills-circle-fill");
    if (!circle) return;
    
    const circumference = 2 * Math.PI * 40; // 251.2
    const offset = circumference - (skillValue / 100) * circumference;
    
    // reset first
    gsap.set(circle, { strokeDashoffset: circumference });
    
    // animate
    gsap.to(circle, {
      strokeDashoffset: offset,
      duration: 1.2,
      ease: "power2.out",
      delay: 0.1
    });
  });
};

// Function to play entry animation on active page items
const animatePageContent = (pageElement) => {
  const heading = pageElement.querySelector(".article-title");
  const timelineSections = pageElement.querySelectorAll(".timeline");
  const skillSection = pageElement.querySelector(".skill");
  const filterBox = pageElement.querySelector(".filter-select-box");
  const filterList = pageElement.querySelector(".filter-list");
  const projectListItems = pageElement.querySelectorAll(".project-item.active");
  const blogListItems = pageElement.querySelectorAll(".blog-post-item");
  const contactMap = pageElement.querySelector(".mapbox");
  const contactForm = pageElement.querySelector(".contact-form");
  const servicesList = pageElement.querySelectorAll(".service-item");
  const testimonialsList = pageElement.querySelectorAll(".testimonials-item");
  
  const tl = gsap.timeline();
  
  if (heading) {
    tl.fromTo(heading, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
  }
  
  if (servicesList.length) {
    tl.fromTo(servicesList, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, "-=0.2");
  }
  
  if (testimonialsList.length) {
    tl.fromTo(testimonialsList, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, "-=0.2");
  }
  
  if (timelineSections.length) {
    tl.fromTo(timelineSections, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, "-=0.2");
  }
  
  if (skillSection) {
    tl.fromTo(skillSection, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.2");
    animateSkillsCircles(pageElement);
  }
  
  if (filterBox || filterList) {
    const el = filterBox || filterList;
    tl.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, "-=0.2");
  }
  
  if (projectListItems.length) {
    tl.fromTo(projectListItems, { opacity: 0, y: 20, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(1.2)" }, "-=0.15");
  }
  
  if (blogListItems.length) {
    tl.fromTo(blogListItems, { opacity: 0, y: 20, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(1.2)" }, "-=0.15");
  }
  
  if (contactMap) {
    tl.fromTo(contactMap, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.2");
  }
  
  if (contactForm) {
    tl.fromTo(contactForm, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.2");
  }
};

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPageName = this.innerHTML.toLowerCase().trim();
    const activePage = document.querySelector("[data-page].active");
    const targetPage = document.querySelector(`[data-page="${targetPageName}"]`);
    
    if (!targetPage || activePage === targetPage || isTransitioning) return;
    
    isTransitioning = true;
    
    gsap.to(activePage, {
      opacity: 0,
      y: -15,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        activePage.classList.remove("active");
        navigationLinks.forEach(link => link.classList.remove("active"));
        
        targetPage.classList.add("active");
        this.classList.add("active");
        
        window.scrollTo(0, 0);
        
        gsap.set(targetPage, { opacity: 0, y: 15 });
        
        gsap.to(targetPage, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            isTransitioning = false;
            if (window.refreshCursorTargets) window.refreshCursorTargets();
          }
        });
        
        animatePageContent(targetPage);
      }
    });
  });
}

// Initial entry animation for the active page on load
window.addEventListener("DOMContentLoaded", () => {
  const activePage = document.querySelector("[data-page].active");
  if (activePage) {
    gsap.set(activePage, { opacity: 1, y: 0 });
    animatePageContent(activePage);
  }
});


// project modal variables
const projectItems = document.querySelectorAll("[data-filter-item]");
const projectModalContainer = document.querySelector("[data-project-modal-container]");
const projectModalCloseBtn = document.querySelector("[data-project-modal-close-btn]");
const projectOverlay = document.querySelector("[data-overlay-project]");

const projectModalImg = document.querySelector("[data-project-modal-img]");
const projectModalTitle = document.querySelector("[data-project-modal-title]");
const projectModalCategory = document.querySelector("[data-project-modal-category]");
const projectModalText = document.querySelector("[data-project-modal-text]");

const projectModalFunc = function () {
  projectModalContainer.classList.toggle("active");
  projectOverlay.classList.toggle("active");
}

for (let i = 0; i < projectItems.length; i++) {
  if (projectItems[i].classList.contains("project-item")) {
    projectItems[i].addEventListener("click", function (e) {
      e.preventDefault();

      const img = this.querySelector("img");
      const title = this.querySelector(".project-title");
      const category = this.querySelector(".project-category");

      projectModalImg.src = img.src;
      projectModalImg.alt = img.alt;
      projectModalTitle.innerHTML = title.innerHTML;
      projectModalCategory.innerHTML = category.innerHTML;

      let desc = "";
      if (category.innerHTML.toLowerCase() === "graphic design") {
        desc = "Designed premium promotional graphics for branding and digital marketing campaigns. Created using industry-standard tools like Adobe Photoshop, Illustrator, and Canva. Focusing on clean visual hierarchy, modern typography, and high-impact layouts.";
      } else if (category.innerHTML.toLowerCase() === "video editing") {
        desc = "Edited professional promotional video campaigns, short-form reels, and YouTube video content. Performed advanced cuts, sound transitions, visual enhancements, and color grading. Tailored to maximize engagement on social media platforms.";
      } else if (category.innerHTML.toLowerCase() === "social media") {
        desc = "Developed visual creatives and social media campaigns for client organizations and student communities (CONNECT SRM AP and Microsoft Student Community). Managed branding alignment, poster spreads, and targeted content layouts.";
      }
      projectModalText.innerHTML = `<p>${desc}</p>`;

      projectModalFunc();
    });
  }
}

// creative/blog modal activation
const blogItems = document.querySelectorAll(".blog-post-item");
for (let i = 0; i < blogItems.length; i++) {
  blogItems[i].addEventListener("click", function (e) {
    e.preventDefault();

    const img = this.querySelector("img");
    const title = this.querySelector(".blog-item-title");
    const category = this.querySelector(".blog-category");
    const text = this.querySelector(".blog-text");
    const link = this.querySelector("a").getAttribute("href");

    projectModalImg.src = img.src;
    projectModalImg.alt = img.alt;
    projectModalTitle.innerHTML = title.innerHTML;
    projectModalCategory.innerHTML = category.innerHTML;

    let linkButton = "";
    if (link && link !== "#") {
      linkButton = `
        <div style="margin-top: 20px;">
          <a href="${link}" target="_blank" class="form-btn" style="display: inline-flex; align-items: center; gap: 8px; justify-content: center; padding: 10px 20px; font-size: 14px; width: auto; background: var(--border-gradient-onyx); border-radius: 8px; cursor: pointer; color: var(--orange-yellow-crayola);">
            <span>Visit Project</span>
            <ion-icon name="open-outline"></ion-icon>
          </a>
        </div>
      `;
    }

    projectModalText.innerHTML = `<p>${text.innerHTML.trim()}</p>${linkButton}`;

    projectModalFunc();
  });
}

if (projectModalCloseBtn) {
  projectModalCloseBtn.addEventListener("click", projectModalFunc);
}
if (projectOverlay) {
  projectOverlay.addEventListener("click", projectModalFunc);
}

// contact form submit event
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector("[data-form-btn]");
    const btnText = submitBtn.querySelector("span");
    const originalText = btnText.innerHTML;
    const accessKeyInput = this.querySelector('input[name="access_key"]');
    
    btnText.innerHTML = "Sending...";
    submitBtn.setAttribute("disabled", "");
    
    // Check if the user has entered their real Web3Forms access key
    if (!accessKeyInput || accessKeyInput.value === "YOUR_ACCESS_KEY_HERE") {
      // Simulate form submission for preview / local testing
      setTimeout(() => {
        alert("Success! Your message has been sent. Durga will get back to you soon!");
        form.reset();
        btnText.innerHTML = originalText;
        submitBtn.setAttribute("disabled", "");
      }, 1500);
    } else {
      // Send real email via Web3Forms API
      const formData = new FormData(form);
      
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          alert("Success! Your message has been sent. Durga will get back to you soon!");
          form.reset();
        } else {
          alert("Oops! Something went wrong: " + data.message);
        }
        btnText.innerHTML = originalText;
        submitBtn.setAttribute("disabled", "");
      })
      .catch(error => {
        console.error("Error:", error);
        alert("Oops! There was a network error. Please try again later.");
        btnText.innerHTML = originalText;
        submitBtn.setAttribute("disabled", "");
      });
    }
  });
}

// preloader fadeout event
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("loaded");
    }, 600); // smooth cinematic transition buffer
  }
});

// back to top variables
const backToTopBtn = document.querySelector("[data-back-to-top]");

if (backToTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY >= 300) {
      backToTopBtn.classList.add("active");
    } else {
      backToTopBtn.classList.remove("active");
    }
  });

  backToTopBtn.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Theme toggle functionality
const themeBtn = document.querySelector("[data-theme-btn]");

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
    if (document.body.classList.contains("light-mode")) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
  });
}