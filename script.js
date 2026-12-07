document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initResponsiveNav();
  initSiteSearch();
  initSliders();
  initGalleryLightbox();
  initFormValidation();
});

/* =========================================================
   1. LIGHT MODE / DARK MODE
========================================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const applyTheme = (mode) => {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    toggleBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode")
      ? "light"
      : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  });
}

/* =========================================================
   2. INTERACTIVE NAVIGATION MENU
========================================================= */
function initResponsiveNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!menuToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("open"));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* =========================================================
   3. SEARCH FUNCTIONALITY
========================================================= */
function initSiteSearch() {
  const searchInput = document.getElementById("siteSearchInput");
  const resultsBox = document.getElementById("searchResults");
  if (!searchInput || !resultsBox) return;

  const siteIndex = [
    { title: "Home", category: "Page", desc: "Personal profile of Prince Hudda, Computer Engineering student.", url: "index.html", keywords: "home profile prince hudda hero" },
    { title: "Web Development", category: "Service", desc: "Building structured, responsive pages using HTML, CSS and JavaScript.", url: "index.html", keywords: "web development html css javascript responsive" },
    { title: "Programming", category: "Service", desc: "Learning and practising Java, OOP concepts and data structures.", url: "index.html", keywords: "programming java oop data structures" },
    { title: "Databases", category: "Service", desc: "Understanding DBMS concepts, tables, keys and SQL queries.", url: "index.html", keywords: "databases dbms sql tables keys" },
    { title: "About Me & Goals", category: "Page", desc: "Career, learning, and project goals at RK University, Rajkot.", url: "about.html", keywords: "about goals career rajkot gujarat university" },
    { title: "Diploma in Computer Engineering", category: "Education", desc: "Course at RK University, Rajkot.", url: "education.html", keywords: "education diploma computer engineering rk university" },
    { title: "Subjects: Web Technology & OOP Java", category: "Subject", desc: "HTML, CSS, JavaScript, jQuery, Java, Data Structures, DBMS, OS.", url: "education.html", keywords: "subjects web technology jquery java data structures dbms operating systems" },
    { title: "Technical Skills", category: "Skill", desc: "HTML (90%), CSS (80%), JavaScript/jQuery (70%), Java (75%), DBMS/SQL (65%).", url: "education.html", keywords: "skills html css javascript jquery java dbms sql" },
    { title: "Gallery & Design Work", category: "Page", desc: "UI/UX wireframes, responsive layouts, colour system, and seminar.", url: "gallery.html", keywords: "gallery design wireframes layouts presentation qr" },
    { title: "Portfolio Website Project", category: "Project", desc: "A personal portfolio built with HTML5, CSS3 and JavaScript.", url: "gallery.html", keywords: "portfolio website project html5 css3" },
    { title: "Lumen Salon & Spa Project", category: "Project", desc: "A salon website with services and a booking button.", url: "gallery.html", keywords: "lumen salon spa website services booking" },
    { title: "Registration Form & QR Project", category: "Project", desc: "A student registration form with QR code access.", url: "gallery.html", keywords: "registration form qr code student project" },
    { title: "Contact Prince Hudda", category: "Page", desc: "Location: RK University, Rajkot | Email: princehuda@gmail.com | Phone: 7862877563.", url: "contact.html", keywords: "contact email phone location message princehuda@gmail.com 7862877563" },
    { title: "Login", category: "Account", desc: "Sign in to your account with email and password.", url: "login.html", keywords: "login sign in account email password" },
    { title: "Register", category: "Account", desc: "Create a new account with validation.", url: "register.html", keywords: "register create account signup form" }
  ];

  const clearPageHighlights = () => {
    document.querySelectorAll(".search-highlight").forEach((el) => {
      el.classList.remove("search-highlight");
    });
  };

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    resultsBox.textContent = "";
    clearPageHighlights();

    if (!q) {
      resultsBox.classList.remove("open");
      return [];
    }

    const matches = siteIndex.filter((item) => {
      return (
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
      );
    });

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = `No results found for "${query.trim()}".`;
      resultsBox.appendChild(empty);
    } else {
      matches.slice(0, 6).forEach((item) => {
        const link = document.createElement("a");
        link.className = "search-item";
        link.href = item.url;

        const top = document.createElement("div");
        top.className = "search-item-top";

        const title = document.createElement("span");
        title.className = "search-item-title";
        title.textContent = item.title;

        const badge = document.createElement("span");
        badge.className = "search-badge";
        badge.textContent = item.category;

        const desc = document.createElement("div");
        desc.className = "search-item-desc";
        desc.textContent = item.desc;

        top.appendChild(title);
        top.appendChild(badge);
        link.appendChild(top);
        link.appendChild(desc);
        resultsBox.appendChild(link);
      });
    }

    // Highlight matching cards/shots/skills on the current page
    document.querySelectorAll("main .card, main .shot, main .skill").forEach((block) => {
      if (block.textContent.toLowerCase().includes(q)) {
        block.classList.add("search-highlight");
      }
    });

    resultsBox.classList.add("open");
    return matches;
  };

  searchInput.addEventListener("input", () => renderResults(searchInput.value));

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const matches = renderResults(searchInput.value);
      const firstHighlight = document.querySelector(".search-highlight");
      if (firstHighlight) {
        firstHighlight.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (matches.length > 0) {
        window.location.href = matches[0].url;
      }
    } else if (e.key === "Escape") {
      resultsBox.classList.remove("open");
      clearPageHighlights();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      resultsBox.classList.remove("open");
    }
  });
}

/* =========================================================
   4. IMAGE SLIDER & GALLERY PREVIEW (LIGHTBOX)
========================================================= */
function initSliders() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll(".slide"));
    const prevBtn = slider.querySelector(".slider-btn.prev");
    const nextBtn = slider.querySelector(".slider-btn.next");
    const dotsWrap = slider.querySelector(".slider-dots");
    if (slides.length === 0) return;

    let current = 0;
    let timer = null;

    const dots = slides.map((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === 0 ? "dot active" : "dot";
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        showSlide(idx);
        restartAutoPlay();
      });
      if (dotsWrap) dotsWrap.appendChild(dot);
      return dot;
    });

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    };

    const startAutoPlay = () => {
      timer = setInterval(() => showSlide(current + 1), 4000);
    };

    const restartAutoPlay = () => {
      clearInterval(timer);
      startAutoPlay();
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        showSlide(current - 1);
        restartAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        showSlide(current + 1);
        restartAutoPlay();
      });
    }

    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", startAutoPlay);
    startAutoPlay();
  });
}

function initGalleryLightbox() {
  const galleryImages = Array.from(document.querySelectorAll(".shot-wrap img"));
  const sliderImages = Array.from(document.querySelectorAll(".slide img[data-preview]"));
  const previewTargets = galleryImages.length > 0 ? galleryImages : sliderImages;
  if (previewTargets.length === 0) return;

  // Build lightbox modal once
  const modal = document.createElement("div");
  modal.id = "lightboxModal";
  modal.className = "lightbox-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Image preview");

  modal.innerHTML = `
    <div class="lightbox-content">
      <button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>
      <button type="button" class="lightbox-nav prev" aria-label="Previous image">&#10094;</button>
      <img src="" alt="">
      <button type="button" class="lightbox-nav next" aria-label="Next image">&#10095;</button>
      <div class="lightbox-footer">
        <span class="lightbox-caption"></span>
        <span class="lightbox-count"></span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector("img");
  const modalCaption = modal.querySelector(".lightbox-caption");
  const modalCount = modal.querySelector(".lightbox-count");
  const closeBtn = modal.querySelector(".lightbox-close");
  const prevBtn = modal.querySelector(".lightbox-nav.prev");
  const nextBtn = modal.querySelector(".lightbox-nav.next");

  let activeList = previewTargets;
  let activeIndex = 0;

  const getCaption = (img) => {
    if (img.dataset.preview) return img.dataset.preview;
    const shot = img.closest(".shot");
    if (shot) {
      const h3 = shot.querySelector("h3");
      const p = shot.querySelector("p");
      if (h3 && p) return `${h3.textContent} — ${p.textContent}`;
      if (p) return p.textContent;
    }
    return img.alt || "Preview";
  };

  const showPreview = (index) => {
    activeIndex = (index + activeList.length) % activeList.length;
    const img = activeList[activeIndex];
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalCaption.textContent = getCaption(img);
    modalCount.textContent = `${activeIndex + 1} / ${activeList.length}`;
    modal.classList.add("open");
  };

  const closePreview = () => modal.classList.remove("open");

  galleryImages.forEach((img, idx) => {
    img.addEventListener("click", () => {
      activeList = galleryImages;
      showPreview(idx);
    });
  });

  sliderImages.forEach((img, idx) => {
    img.addEventListener("click", () => {
      activeList = sliderImages;
      showPreview(idx);
    });
  });

  closeBtn.addEventListener("click", closePreview);
  prevBtn.addEventListener("click", () => showPreview(activeIndex - 1));
  nextBtn.addEventListener("click", () => showPreview(activeIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePreview();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closePreview();
    if (e.key === "ArrowLeft") showPreview(activeIndex - 1);
    if (e.key === "ArrowRight") showPreview(activeIndex + 1);
  });
}

/* =========================================================
   5. FORM VALIDATION (REGISTER, LOGIN, CONTACT)
========================================================= */
function initFormValidation() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;
  const nameRegex = /^[A-Za-z\s]{2,}$/;
  const strongPassRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

  const getErrorHost = (el) => {
    if (el.type === "radio") return el.closest(".radio-group") || el.parentElement;
    if (el.type === "checkbox") return el.closest(".terms-check") || el.parentElement;
    return el;
  };

  const showError = (el, message) => {
    const host = getErrorHost(el);
    if (el.type !== "radio" && el.type !== "checkbox") {
      el.classList.add("invalid");
    }
    let err = host.nextElementSibling;
    if (!err || !err.classList.contains("field-error")) {
      err = document.createElement("small");
      err.className = "field-error";
      host.insertAdjacentElement("afterend", err);
    }
    err.textContent = message;
  };

  const clearError = (el) => {
    const host = getErrorHost(el);
    el.classList.remove("invalid");
    const err = host.nextElementSibling;
    if (err && err.classList.contains("field-error")) {
      err.remove();
    }
  };

  const clearAllErrors = (form) => {
    form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    form.querySelectorAll(".field-error").forEach((el) => el.remove());
  };

  const setStatus = (form, type, text) => {
    const msg = form.querySelector(".form-msg");
    if (!msg) return;
    msg.textContent = text;
    msg.className = `form-msg ${type}`;
  };

  // --- Registration Form ---
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const fname = document.getElementById("fname");
    const lname = document.getElementById("lname");
    const email = document.getElementById("remail");
    const phone = document.getElementById("rphone");
    const dob = document.getElementById("rdob");
    const course = document.getElementById("rcourse");
    const pass = document.getElementById("rpass");
    const confirm = document.getElementById("rcpass");
    const terms = registerForm.querySelector('input[name="terms"]');
    const genders = registerForm.querySelectorAll('input[name="gender"]');

    [fname, lname, email, phone, dob, course, pass, confirm, terms].forEach((field) => {
      field.addEventListener("input", () => clearError(field));
      field.addEventListener("change", () => clearError(field));
    });
    genders.forEach((g) => g.addEventListener("change", () => clearError(g)));

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAllErrors(registerForm);
      let valid = true;

      if (!nameRegex.test(fname.value.trim())) {
        showError(fname, "First name must contain at least 2 letters.");
        valid = false;
      }
      if (!nameRegex.test(lname.value.trim())) {
        showError(lname, "Last name must contain at least 2 letters.");
        valid = false;
      }
      if (!emailRegex.test(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        valid = false;
      }
      if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, "Enter a valid 10-digit mobile number.");
        valid = false;
      }
      if (!dob.value) {
        showError(dob, "Please select your date of birth.");
        valid = false;
      } else if (new Date(dob.value) > new Date()) {
        showError(dob, "Date of birth cannot be in the future.");
        valid = false;
      }
      if (!registerForm.querySelector('input[name="gender"]:checked')) {
        showError(genders[0], "Please select your gender.");
        valid = false;
      }
      if (!course.value) {
        showError(course, "Please select your course.");
        valid = false;
      }
      if (!strongPassRegex.test(pass.value)) {
        showError(pass, "Password must be at least 6 characters with letters and numbers.");
        valid = false;
      }
      if (!confirm.value || confirm.value !== pass.value) {
        showError(confirm, "Passwords do not match.");
        valid = false;
      }
      if (!terms.checked) {
        showError(terms, "You must agree to the terms and conditions.");
        valid = false;
      }

      if (!valid) {
        setStatus(registerForm, "error", "Please fix the highlighted errors above.");
        return;
      }

      setStatus(registerForm, "success", "Registration successful! Redirecting to login...");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    });
  }

  // --- Login Form ---
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const email = document.getElementById("lemail");
    const pass = document.getElementById("lpass");

    [email, pass].forEach((field) => {
      field.addEventListener("input", () => clearError(field));
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAllErrors(loginForm);
      let valid = true;

      if (!emailRegex.test(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        valid = false;
      }
      if (pass.value.length < 6) {
        showError(pass, "Password must be at least 6 characters long.");
        valid = false;
      }

      if (!valid) {
        setStatus(loginForm, "error", "Please enter valid login credentials.");
        return;
      }

      setStatus(loginForm, "success", "Login successful! Redirecting to home...");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    });
  }

  // --- Contact Form ---
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const name = document.getElementById("cname");
    const email = document.getElementById("cemail");
    const subject = document.getElementById("csubject");
    const message = document.getElementById("cmsg");

    [name, email, subject, message].forEach((field) => {
      field.addEventListener("input", () => clearError(field));
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAllErrors(contactForm);
      let valid = true;

      if (name.value.trim().length < 2) {
        showError(name, "Please enter your name (at least 2 characters).");
        valid = false;
      }
      if (!emailRegex.test(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        valid = false;
      }
      if (subject.value.trim().length < 3) {
        showError(subject, "Subject must be at least 3 characters.");
        valid = false;
      }
      if (message.value.trim().length < 10) {
        showError(message, "Message must be at least 10 characters.");
        valid = false;
      }

      if (!valid) {
        setStatus(contactForm, "error", "Please complete all required fields properly.");
        return;
      }

      setStatus(contactForm, "success", "Thank you! Your message has been sent.");
      contactForm.reset();
    });
  }
}
