// Cursor Glow Effect
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Enlarge cursor on hover over interactive elements
const interactiveElements = document.querySelectorAll('a, .profile-image');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '40px';
        cursorGlow.style.height = '40px';
    });

    element.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '20px';
        cursorGlow.style.height = '20px';
    });
});

// Parallax Effect on Mouse Move
const mainTitle = document.querySelector('.main-title');
const profileContainer = document.querySelector('.profile-container');
const backgroundText = document.querySelectorAll('.outline-text');

document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    // Move main title
    const titleMoveX = (mouseX - 0.5) * 30;
    const titleMoveY = (mouseY - 0.5) * 30;
    mainTitle.style.transform = `translateY(-50%) translate(${titleMoveX}px, ${titleMoveY}px)`;

    // Move profile container
    const profileMoveX = (mouseX - 0.5) * -40;
    const profileMoveY = (mouseY - 0.5) * -40;
    profileContainer.style.transform = `translateY(-50%) translate(${profileMoveX}px, ${profileMoveY}px)`;

    // Move background text
    backgroundText.forEach((text, index) => {
        const speed = (index + 1) * 10;
        const bgMoveX = (mouseX - 0.5) * speed;
        const bgMoveY = (mouseY - 0.5) * speed;
        text.style.transform = `translate(${bgMoveX}px, ${bgMoveY}px)`;
    });
});

// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Add click animation
        link.style.transform = 'scale(0.95)';
        setTimeout(() => {
            link.style.transform = 'translateY(-2px)';
        }, 100);

        // Ripple effect
        createRipple(e);
    });
});

// Ripple Effect
function createRipple(e) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    ripple.style.width = '0px';
    ripple.style.height = '0px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(0, 0, 0, 0.1)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '10000';
    ripple.style.transition = 'all 0.6s ease-out';

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Profile Image Rotation on Scroll
let scrollRotation = 0;
window.addEventListener('scroll', () => {
    scrollRotation = window.scrollY * 0.1;
    profileContainer.style.transform = `translateY(-50%) rotate(${scrollRotation}deg)`;
});

// Floating Circles Interactive Movement
const floatingCircles = document.querySelectorAll('.floating-circle');

floatingCircles.forEach(circle => {
    circle.addEventListener('mouseenter', () => {
        circle.style.transform = 'scale(1.5)';
        circle.style.transition = 'transform 0.3s ease';
    });

    circle.addEventListener('mouseleave', () => {
        circle.style.transform = 'scale(1)';
    });
});

// Text Glitch Effect on Hover
const titleSolid = document.querySelector('.title-solid');
let glitchInterval;

titleSolid.addEventListener('mouseenter', () => {
    let glitchCount = 0;
    glitchInterval = setInterval(() => {
        if (glitchCount < 5) {
            const randomX = Math.random() * 4 - 2;
            const randomY = Math.random() * 4 - 2;
            titleSolid.style.transform = `translate(${randomX}px, ${randomY}px)`;
            glitchCount++;
        } else {
            titleSolid.style.transform = 'translate(0, 0)';
            clearInterval(glitchInterval);
        }
    }, 50);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        window.scrollBy({ top: -100, behavior: 'smooth' });
    } else if (e.key === 'ArrowDown') {
        window.scrollBy({ top: 100, behavior: 'smooth' });
    }
});

// Random Color Shift Effect (subtle)
let hue = 0;
setInterval(() => {
    hue = (hue + 0.5) % 360;
    document.body.style.filter = `hue-rotate(${hue * 0.1}deg)`;
}, 100);

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Profile SVG Animation on Click
const profileImage = document.querySelector('.profile-image');
let isAnimating = false;

profileImage.addEventListener('click', () => {
    if (!isAnimating) {
        isAnimating = true;
        profileImage.style.animation = 'none';

        // Spin animation
        let rotation = 0;
        const spinInterval = setInterval(() => {
            rotation += 10;
            profileImage.style.transform = `translateY(-50%) rotate(${rotation}deg)`;

            if (rotation >= 360) {
                clearInterval(spinInterval);
                profileImage.style.transform = 'translateY(-50%) rotate(0deg)';
                profileImage.style.animation = 'float 3s ease-in-out infinite';
                isAnimating = false;
            }
        }, 16);
    }
});

// Dynamic Background Pattern
const container = document.querySelector('.container');
let patternOpacity = 0;
let increasing = true;

setInterval(() => {
    if (increasing) {
        patternOpacity += 0.001;
        if (patternOpacity >= 0.05) increasing = false;
    } else {
        patternOpacity -= 0.001;
        if (patternOpacity <= 0) increasing = true;
    }

    container.style.background = `
        radial-gradient(circle at 20% 50%, rgba(0, 0, 0, ${patternOpacity}) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(0, 0, 0, ${patternOpacity}) 0%, transparent 50%)
    `;
}, 50);

// Console Easter Egg
console.log('%cSTORINA', 'font-size: 50px; font-weight: bold; color: #000;');
console.log('%cCreative Portfolio Design', 'font-size: 16px; color: #666;');
console.log('%cMade with ❤️ using HTML, CSS, and JavaScript', 'font-size: 12px; color: #999;');
