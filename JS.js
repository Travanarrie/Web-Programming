/* Hampton School for Girls — style.css
   Web Programming (CIT2011) Group Project

   Group Members:
    [Jaheim Hall ]      | ID: [2101766] 
    [Jaya Beckford]  | ID: [2301522]  
    [Dante Morris]      | ID: [2407185] 
    [Kevaughn West]      | ID: [1807925] 
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open'); // CSS uses .open, not .is-open
            
            // Change Icon
            const icon = navToggle.querySelector('i');
            if (mainNav.classList.contains('open')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // 2. Slider Hero 
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;
    
    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    // 3. Back to Top Button 
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show'); // CSS uses .show, not .is-visible
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Admin Dashboard Modal Logic
    const openAdminBtn = document.getElementById('openAdminBtn');
    const closeAdminBtn = document.getElementById('closeAdminBtn');
    const adminDashboard = document.getElementById('adminDashboard');

    if (openAdminBtn && adminDashboard) {
        openAdminBtn.addEventListener('click', (e) => {
            e.preventDefault();
            adminDashboard.classList.add('show-modal');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }

    if (closeAdminBtn && adminDashboard) {
        closeAdminBtn.addEventListener('click', () => {
            adminDashboard.classList.remove('show-modal');
            document.body.style.overflow = ''; // Restore scrolling
        });
    }
});