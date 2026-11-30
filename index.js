// script.js - JavaScript for Dushyant's portfolio
// Add this line just before </body> in your HTML:
// <script src="script.js"></script>

document.addEventListener("DOMContentLoaded", function () {

    // ---------- Small styles needed by the effects below ----------
    const style = document.createElement("style");
    style.textContent = `
        html { scroll-behavior: smooth; }
        nav a.active { color: #38bdf8; border-bottom: 2px solid #38bdf8; }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .form-note.success { color: #22c55e; }
        .form-note.error { color: #ef4444; }
        #toTopBtn {
            position: fixed; bottom: 20px; right: 20px; display: none;
            padding: 10px 14px; border: none; border-radius: 50%;
            background: #38bdf8; color: #000; font-size: 18px; cursor: pointer; z-index: 100;
        }
    `;
    document.head.appendChild(style);

    // ---------- 1. Typing effect in the hero section ----------
    const subtitle = document.querySelector(".hero-text h3");
    if (subtitle) {
        const text = subtitle.textContent.trim();
        subtitle.textContent = "";
        let i = 0;
        function type() {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 70);
            }
        }
        type();
    }

    // ---------- 2. Highlight the current section in the navbar ----------
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll("nav a");

    function highlightNav() {
        let current = "home";
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 120) {
                current = section.id;
            }
        });
        navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    }

    // ---------- 3. Reveal cards when they scroll into view ----------
    const revealItems = document.querySelectorAll(
        ".skill-card, .project-card, .about-content, .interests"
    );
    revealItems.forEach(function (item) { item.classList.add("reveal"); });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealItems.forEach(function (item) { observer.observe(item); });

    // ---------- 4. Back-to-top button ----------
    const toTopBtn = document.createElement("button");
    toTopBtn.id = "toTopBtn";
    toTopBtn.textContent = "↑";
    toTopBtn.setAttribute("aria-label", "Back to top");
    document.body.appendChild(toTopBtn);

    toTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", function () {
        toTopBtn.style.display = window.scrollY > 400 ? "block" : "none";
        highlightNav();
    });
    highlightNav();

    // ---------- 5. Contact form validation (demo, no backend) ----------
    const form = document.querySelector("form");
    const note = document.querySelector(".form-note");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = form.elements["name"].value.trim();
            const email = form.elements["email"].value.trim();
            const message = form.elements["message"].value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            note.classList.remove("success", "error");

            if (name.length < 2) {
                note.textContent = "Please enter a valid name.";
                note.classList.add("error");
                return;
            }
            if (!emailPattern.test(email)) {
                note.textContent = "Please enter a valid email address.";
                note.classList.add("error");
                return;
            }
            if (message.length < 10) {
                note.textContent = "Message should be at least 10 characters.";
                note.classList.add("error");
                return;
            }

            note.textContent = "Thanks, " + name + "! Your message was received (demo only).";
            note.classList.add("success");
            form.reset();
        });
    }

    // ---------- 6. Auto-update the year in the footer ----------
    const footerText = document.querySelector("footer p");
    if (footerText) {
        footerText.innerHTML = "&copy; " + new Date().getFullYear() + " Dushyant | Made by me";
    }
});