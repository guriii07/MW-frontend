// Smooth scrolling animation
function scrollToChat() {
    document.getElementById('chat').scrollIntoView({
        behavior: 'smooth'
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Enhanced navigation scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(255,255,255,0.15)';
        nav.style.borderBottom = '1px solid rgba(255,255,255,0.2)';
    } else {
        nav.style.background = 'rgba(255,255,255,0.1)';
        nav.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    }
});

// Enhanced message sending with animations
async function sendMessage() {
    const input = document.getElementById('userMessage');
    const message = input.value.trim();
    
    if (!message) {
        input.focus();
        input.style.borderColor = '#ff6b6b';
        setTimeout(() => {
            input.style.borderColor = 'rgba(255,255,255,0.2)';
        }, 2000);
        return;
    }

    // Show loading animation
    const loading = document.getElementById('loadingAnimation');
    const responseBox = document.getElementById('responseBox');
    const sendButton = document.querySelector('.send-button');
    
    loading.style.display = 'flex';
    sendButton.disabled = true;
    sendButton.textContent = 'Listening...';
    responseBox.style.display = 'none';

    // Simulate AI processing with realistic delay
    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });

        const data = await res.json();
        const reply = data.reply;

        loading.style.display = 'none';
        responseBox.style.display = 'block';

        // Typewriter effect
        const responseElement = document.getElementById('aiResponse');
        responseElement.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < reply.length) {
                responseElement.textContent += reply.charAt(i);
                i++;
                setTimeout(typeWriter, 30);
            }
        }

        typeWriter();

    } catch (error) {
        loading.style.display = 'none';
        responseBox.style.display = 'block';
        document.getElementById('aiResponse').textContent = 'Oops! Something went wrong. Please try again later.';
    }
}

// Enhanced input interactions
document.getElementById('userMessage').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        sendMessage();
    }
});

// Dynamic placeholder animation
const placeholders = [
    "What's weighing on your heart today?",
    "Share your thoughts freely, without judgment...",
    "What questions are you carrying?",
    "How are you really feeling right now?",
    "What's on your mind that you can't tell anyone else?",
    "What would you like to understand better about yourself?"
];

let placeholderIndex = 0;
const input = document.getElementById('userMessage');

setInterval(() => {
    if (document.activeElement !== input && input.value === '') {
        input.placeholder = placeholders[placeholderIndex];
        placeholderIndex = (placeholderIndex + 1) % placeholders.length;
    }
}, 4000);

// Enhanced feature card interactions
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Particle cursor effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // 10% chance to create particle
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(76, 201, 196, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.animation = 'particleFade 1s ease-out forwards';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
});

// Add particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFade {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-50px);
        }
    }
`;
document.head.appendChild(style);
