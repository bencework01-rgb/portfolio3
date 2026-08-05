document.addEventListener("DOMContentLoaded", () => {
    // ===== NAVIGÁCIÓ AKTIVÁLÁSA =====
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // ===== HAMBURGER MENÜ (mobil) =====
    const hamburger = document.querySelector(".hamburger");
    const navUl = document.querySelector("nav ul");
    
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            if (navUl.style.display === "flex") {
                navUl.style.display = "none";
            } else {
                navUl.style.display = "flex";
                navUl.style.flexDirection = "column";
                navUl.style.position = "absolute";
                navUl.style.top = "70px";
                navUl.style.left = "0";
                navUl.style.width = "100%";
                navUl.style.background = "#141824";
                navUl.style.padding = "2rem";
                navUl.style.borderBottom = "1px solid #2a2f42";
                navUl.style.gap = "1.5rem";
                navUl.style.alignItems = "center";
            }
        });
    }

    // ===== SKILL BAR ANIMÁCIÓ =====
    if (document.querySelector(".skill-progress")) {
        const skillBars = document.querySelectorAll(".skill-progress");
        
        setTimeout(() => {
            skillBars.forEach(bar => {
                const width = bar.getAttribute("data-width");
                bar.style.width = "0%";
                setTimeout(() => {
                    bar.style.width = width + "%";
                }, 100);
            });
        }, 300);
    }

    // ===== CONTACT FORM =====
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("name")?.value || "";
            const email = document.getElementById("email")?.value || "";
            const message = document.getElementById("message")?.value || "";
            
            if (name && email && message) {
                alert("✅ Köszönöm az üzenetet, " + name + "! Hamarosan válaszolok.");
                form.reset();
            } else {
                alert("⚠️ Kérlek, tölts ki minden kötelező mezőt!");
            }
        });
    }

    // ===== KONZOL ÜDVÖZLÉS =====
    console.log("🚀 Portfólió 9-esre belőve!");
    console.log("📧 bencework01@gmail.com");
    console.log("📞 0620-537-5428");
});