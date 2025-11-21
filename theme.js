// theme.js - Theme Management
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme toggle on all pages
    const themeToggle = document.getElementById('theme-toggle');
    const lightIcon = document.querySelector('.light-icon');
    const darkIcon = document.querySelector('.dark-icon');
    
    if (themeToggle) {
        // Update icon colors based on theme
        function updateThemeIcons(isDark) {
            if (lightIcon && darkIcon) {
                if (isDark) {
                    lightIcon.style.color = 'var(--text-light)';
                    darkIcon.style.color = 'white';
                } else {
                    lightIcon.style.color = 'white';
                    darkIcon.style.color = 'var(--text-light)';
                }
            }
        }
        
        themeToggle.addEventListener('change', function() {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            
            // Update theme icons
            updateThemeIcons(isDarkMode);
            
            // Save theme preference to localStorage
            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        });

        // Check for saved theme preference
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.checked = true;
            updateThemeIcons(true);
        } else {
            updateThemeIcons(false);
        }
    }
    
    // Update current year in copyright
    const copyrightElements = document.querySelectorAll('.copyright');
    copyrightElements.forEach(element => {
        element.textContent = `© ${new Date().getFullYear()} ClassIQ/Presstech Industries. All rights reserved.`;
    });
});