// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    const distX = mouseX - followerX;
    const distY = mouseY - followerY;
    
    followerX += distX * 0.1;
    followerY += distY * 0.1;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}

animateFollower();

// Hover effects for links
const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// Parallax effect for image
const imageWrapper = document.querySelector('.image-wrapper');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    imageWrapper.style.transform = `translate(${x}px, ${y}px)`;
});

// Smooth scroll reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add floating animation to image
const imagePlaceholder = document.querySelector('.image-placeholder');
let floatDirection = 1;
let floatPosition = 0;

function floatAnimation() {
    floatPosition += 0.5 * floatDirection;
    
    if (floatPosition > 20 || floatPosition < -20) {
        floatDirection *= -1;
    }
    
    imagePlaceholder.style.transform = `translateY(${floatPosition}px)`;
    requestAnimationFrame(floatAnimation);
}

floatAnimation();

// Add glitch effect on title hover
const title = document.querySelector('.title');
let glitchInterval;

title.addEventListener('mouseenter', () => {
    let glitchCount = 0;
    glitchInterval = setInterval(() => {
        if (glitchCount < 5) {
            title.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            glitchCount++;
        } else {
            title.style.transform = 'translate(0, 0)';
            clearInterval(glitchInterval);
        }
    }, 50);
});

// Smooth page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add ripple effect on click
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '2px solid rgba(0, 0, 0, 0.3)';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.zIndex = '9999';
    
    document.body.appendChild(ripple);
    
    let size = 0;
    const growInterval = setInterval(() => {
        size += 10;
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.opacity = 1 - (size / 100);
        
        if (size >= 100) {
            clearInterval(growInterval);
            ripple.remove();
        }
    }, 20);
});

// Background text animation speed control
const bgTextLines = document.querySelectorAll('.bg-text-line');
let scrollSpeed = 1;

window.addEventListener('wheel', (e) => {
    scrollSpeed = Math.abs(e.deltaY) / 100;
    bgTextLines.forEach(line => {
        line.style.animationDuration = (20 / scrollSpeed) + 's';
    });
    
    setTimeout(() => {
        scrollSpeed = 1;
        bgTextLines.forEach(line => {
            line.style.animationDuration = '20s';
        });
    }, 500);
});
