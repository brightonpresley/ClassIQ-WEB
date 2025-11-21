// auth.js - Authentication functionality

// Check if user is logged in
function checkAuth() {
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');
    
    if (!username || !role) {
        // Redirect to login if not authenticated
        if (!window.location.href.includes('login.html') && 
            !window.location.href.includes('index.html') &&
            !window.location.href.includes('splash.html')) {
            window.location.href = 'login.html';
        }
        return null;
    }
    
    return { username, role };
}

// Logout function
function logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.location.href = 'login.html';
}

// Update user info in the UI
function updateUserInfo() {
    const userInfo = checkAuth();
    if (userInfo) {
        const userAvatarElements = document.querySelectorAll('.user-avatar');
        const usernameElements = document.querySelectorAll('.username-display');
        
        // Update avatars with initials
        userAvatarElements.forEach(avatar => {
            avatar.textContent = userInfo.username.charAt(0).toUpperCase();
        });
        
        // Update username displays
        usernameElements.forEach(element => {
            element.textContent = userInfo.username;
        });
        
        // Update sidebar header if exists
        const sidebarHeader = document.querySelector('.sidebar-header h2');
        if (sidebarHeader) {
            sidebarHeader.textContent = userInfo.username;
        }
    }
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    const userInfo = checkAuth();
    if (userInfo) {
        updateUserInfo();
    }
    
    // Add logout event listeners
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    logoutLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    });
});