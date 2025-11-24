// Responsive navigation menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuItems = document.querySelector('.menu-items');
    const navLinks = document.querySelectorAll('.menu-items a');
    
    // Function to close menu
    function closeMenu() {
        if (menuItems) {
            menuItems.classList.remove('active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    }
    
    if (menuToggle && menuItems) {
        menuToggle.addEventListener('click', function() {
            menuItems.classList.toggle('active');
            
            // Update ARIA attributes for accessibility
            const isExpanded = menuItems.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
            
            // Change button text/icon for screen readers
            if (isExpanded) {
                menuToggle.setAttribute('aria-label', 'Stäng meny');
            } else {
                menuToggle.setAttribute('aria-label', 'Öppna meny');
            }
        });
        
        // Close menu when clicking on a navigation link (for mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                // Only close on mobile (when menu is active)
                if (window.innerWidth <= 768) {
                    closeMenu();
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !menuItems.contains(event.target)) {
                closeMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && menuItems.classList.contains('active')) {
                closeMenu();
                if (menuToggle) {
                    menuToggle.focus();
                }
            }
        });
    }
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
});

