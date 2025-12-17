// Scroll Trigger Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.1
});

// Sab sections ko target karo jisme animation chahiye
document.querySelectorAll('.skills, .projects, .about').forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
});
// Custom Cursor Effect
const cursor = document.createElement('div');
const cursorFollower = document.createElement('div');

cursor.classList.add('cursor');
cursorFollower.classList.add('cursor-follower');

document.body.appendChild(cursor);
document.body.appendChild(cursorFollower);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// Hover effect on links/buttons
document.querySelectorAll('a, button, .hamburger').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(0)';
    });

    element.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});
// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const icon = themeToggle.querySelector('i');

// Check saved theme
if(localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    icon.classList.replace('bx-moon', 'bx-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    if(document.body.classList.contains('light-mode')) {
        icon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'dark');
    }
});