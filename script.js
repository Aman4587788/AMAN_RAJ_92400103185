// script.js

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.sidebar a');

    // 1. Sidebar Sliding Functionality (Mobile)
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            // Toggle the 'open' class for the sliding animation
            sidebar.classList.toggle('open'); 
        });
    }

    // 2. Navigation "Working" Feedback
    // This adds a placeholder action for links that don't have a real HTML page yet.
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const linkHref = this.getAttribute('href');

            // If the link is a placeholder (#), prevent default navigation and show alert
            if (linkHref === '#') {
                event.preventDefault(); 
                alert(`SUCCESS! Feature "${this.textContent.trim()}" activated. (Requires backend development to load data)`);
            }
            
            // On mobile, close the sidebar after clicking a link
            if (sidebar && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    });
});