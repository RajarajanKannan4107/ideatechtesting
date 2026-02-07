
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const photoScroll = document.getElementById('photoScroll');
let scrollPosition = 0;
let isPaused = false;
const scrollSpeed = 1; 
let animationId;


const photos = Array.from(photoScroll.children);
photos.forEach(photo => {
    const clone = photo.cloneNode(true);
    photoScroll.appendChild(clone);
});

function animatePhotos() {
    if (!isPaused) {
        scrollPosition += scrollSpeed;
        
   
        const itemWidth = photos[0].offsetWidth + 24; 
        const totalWidth = itemWidth * photos.length;
        
        if (scrollPosition >= totalWidth) {
            scrollPosition = 0;
        }
        
        photoScroll.style.transform = `translateX(-${scrollPosition}px)`;
    }
    
    animationId = requestAnimationFrame(animatePhotos);
}


animatePhotos();


photoScroll.addEventListener('mouseenter', () => {
    isPaused = true;
});

photoScroll.addEventListener('mouseleave', () => {
    isPaused = false;
});


window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.style.background = 'rgba(0, 212, 255, 0.05)';
        link.style.borderColor = 'rgba(0, 212, 255, 0.2)';
        link.style.color = '#ffffff';
        
        if (link.getAttribute('href') === `#${current}`) {
            link.style.background = 'rgba(0, 212, 255, 0.2)';
            link.style.borderColor = '#00d4ff';
            link.style.color = '#00d4ff';
            link.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4)';
        }
    });
    
    
    const nav = document.getElementById('navbar');
    
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(13, 31, 53, 0.6)';
        nav.style.boxShadow = '0 8px 32px rgba(0, 212, 255, 0.3)';
    } else {
        nav.style.background = 'rgba(13, 31, 53, 0.3)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.1)';
    }
});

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


document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.round-card, .prize-card, .benefit-card, .contact-card');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});


document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.width = '5px';
    cursor.style.height = '5px';
    cursor.style.borderRadius = '50%';
    cursor.style.background = 'rgba(0, 212, 255, 0.6)';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.8)';
    
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.style.opacity = '0';
        cursor.style.transition = 'opacity 0.5s ease';
    }, 100);
    
    setTimeout(() => {
        cursor.remove();
    }, 600);
});


function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}


document.querySelectorAll('.round-card, .prize-card, .benefit-card').forEach(card => {
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 212, 255, 0.4)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});


const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.style.position = 'fixed';
    particlesContainer.style.top = '0';
    particlesContainer.style.left = '0';
    particlesContainer.style.width = '100%';
    particlesContainer.style.height = '100%';
    particlesContainer.style.pointerEvents = 'none';
    particlesContainer.style.zIndex = '0';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(0, 212, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${5 + Math.random() * 10}s infinite ease-in-out`;
        particlesContainer.appendChild(particle);
    }
    
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-20px) translateX(10px); }
        }
    `;
    document.head.appendChild(floatStyle);
}

createParticles();


console.log('🚀 Idea Tech website loaded successfully!');
