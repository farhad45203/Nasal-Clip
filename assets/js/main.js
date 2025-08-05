document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector(".header-section");
    const navBar = document.querySelector(".mobile-menu-icon");
    const mobilePopup = document.querySelector(".mobile-popup");
    const navClose = document.querySelector(".nav-close");
    const mobileNavLinks = document.querySelectorAll(".mobile-popup a");
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.single-thumb');

    // ===== Header Scroll Effect =====
    function handleHeaderScroll() {
        if (window.scrollY > 0) {
            header?.classList.add("scrolled");
        } else {
            header?.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleHeaderScroll);

    // ===== Mobile Menu Handlers =====
    function openMobileMenu() {
        mobilePopup?.classList.add("active");
        navBar.style.display = "none";
        navClose.style.display = "block";
    }

    function closeMobileMenu() {
        mobilePopup?.classList.remove("active");
        navBar.style.display = "block";
        navClose.style.display = "none";
    }

    navBar?.addEventListener("click", openMobileMenu);
    navClose?.addEventListener("click", closeMobileMenu);
    mobileNavLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // ===== Accordion Functionality =====
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;

            document.querySelectorAll('.accordion-content.open').forEach(openContent => {
                if (openContent !== content) {
                    openContent.style.maxHeight = null;
                    openContent.classList.remove('open');
                }
            });

            if (content.classList.contains('open')) {
                content.style.maxHeight = null;
                content.classList.remove('open');
            } else {
                content.classList.add('open');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ===== Image Gallery Functionality =====
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const newSrc = thumb.querySelector('img')?.src;
            if (!newSrc) return;

            mainImage.src = newSrc;

            thumbnails.forEach(el => el.classList.remove('selected'));
            thumb.classList.add('selected');
        });
    });
});
