/* =========================================================
   PORTFOLIO JAVASCRIPT (Vanilla JS - Beginner Friendly)
   Each feature is grouped into its own clean section.
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Set current year automatically in the footer
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // ====================== MOBILE NAVIGATION MENU TOGGLE ======================
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav__link");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close the mobile menu when a link is clicked
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ================= DARK / LIGHT THEME TOGGLE (Saved in localStorage) ==================
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");

    function applyTheme(theme) {
        htmlEl.setAttribute("data-theme", theme);
        if (themeIcon) {
            themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
        }
        localStorage.setItem("portfolio-theme", theme);
    }

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlEl.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }

    // ====================== HERO TYPING EFFECT ======================

    const typingEl = document.getElementById("typing-text");
    const roles = [
        "Frontend Beginner",
        "Web Design Student",
        "JavaScript Learner",
        "Problem Solver"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typingEl) return;

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingEl.textContent = currentRole.slice(0, charIndex);

        let speed = isDeleting ? 55 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause briefly when the word finishes typing
            speed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 350;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // ========================== ACTIVE NAVBAR LINK ON SCROLL ===============================
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 140;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavLink);

    // ========================== SCROLL REVEAL & SKILL BAR ANIMATION ==========================

    const revealElements = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-bar__fill");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    // Animate any skill bars inside this revealed element
                    const bars = entry.target.querySelectorAll(".skill-bar__fill");
                    bars.forEach((bar) => {
                        const targetWidth = bar.getAttribute("data-width");
                        if (targetWidth) {
                            bar.style.width = targetWidth;
                        }
                    });

                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));

    // Fallback: ensure skill bars inside already-visible cards animate cleanly
    skillFills.forEach((bar) => {
        const parentReveal = bar.closest(".reveal");
        if (parentReveal && parentReveal.classList.contains("visible")) {
            bar.style.width = bar.getAttribute("data-width") || "0%";
        }
    });

    // ========================PROJECT CATEGORY FILTER========================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Update active button style
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach((card) => {
                const categories = card.getAttribute("data-category") || "";
                const shouldShow = filterValue === "all" || categories.includes(filterValue);
                card.classList.toggle("hidden", !shouldShow);
            });
        });
    });

    // ========================PROJECT DETAILS MODAL========================

    const modal = document.getElementById("project-modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalCloseBtn = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalTech = document.getElementById("modal-tech");
    const modalSummary = document.getElementById("modal-summary");
    const modalLive = document.getElementById("modal-live");
    const modalCode = document.getElementById("modal-code");
    const viewProjectButtons = document.querySelectorAll(".view-project-btn");

    function openProjectModal(btn) {
        if (!modal) return;
        modalTitle.textContent = btn.dataset.title || "Project";
        modalTech.textContent = btn.dataset.tech || "";
        modalSummary.textContent = btn.dataset.summary || "";
        modalLive.href = btn.dataset.live || "#";
        modalCode.href = btn.dataset.code || "#";

        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeProjectModal() {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    viewProjectButtons.forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn));
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }
    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", closeProjectModal);
    }
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && !modal.hidden) {
            closeProjectModal();
        }
    });

    // ================CONTACT FORM VALIDATION================

    const contactForm = document.getElementById("contact-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            // Clear previous error & status messages
            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";
            formStatus.textContent = "";
            formStatus.className = "form-status";

            let isValid = true;
            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();
            const messageVal = messageInput.value.trim();

            if (nameVal.length < 2) {
                nameError.textContent = "Please enter at least 2 characters for your name.";
                isValid = false;
            }

            if (!isValidEmail(emailVal)) {
                emailError.textContent = "Please enter a valid email address.";
                isValid = false;
            }

            if (messageVal.length < 10) {
                messageError.textContent = "Please write a message of at least 10 characters.";
                isValid = false;
            }

            if (!isValid) {
                formStatus.textContent = "Please fix the highlighted fields above.";
                formStatus.classList.add("error");
                return;
            }

            // Demo success message (since this is a frontend-only static site)
            formStatus.textContent = `Thanks, ${nameVal}! Your message has been validated and sent (demo mode).`;
            formStatus.classList.add("success");
            contactForm.reset();
        });
    }
});
