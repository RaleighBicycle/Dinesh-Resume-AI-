// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : null;

// If preferred or saved theme is dark, apply it
if (currentTheme === 'dark' || (!currentTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.setAttribute('data-theme', 'dark');
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    let theme = 'light';
    if (body.getAttribute('data-theme') === 'light') {
        theme = 'dark';
    }

    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

// Particles background
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let mouse = {x: undefined, y: undefined};

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
});

class Particle {
    constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 3 + 1;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.color = 'rgba(255,255,255,' + this.opacity + ')';
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > window.innerWidth) this.vx *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

let particlesArray = [];
function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 120; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(particle => {
        let distToMouse;
        if (mouse.x !== undefined && mouse.y !== undefined) {
            distToMouse = Math.sqrt((particle.x - mouse.x)**2 + (particle.y - mouse.y)**2);
            if (distToMouse < 120) {
                const dx = mouse.x - particle.x;
                const dy = mouse.y - particle.y;
                const force = (120 - distToMouse) / 120 * 0.05;
                particle.vx += dx * force;
                particle.vy += dy * force;
            }
        }
        particle.update();
        particle.draw();
    });

    // Connections
    particlesArray.forEach((particle, index) => {
        // Mouse connection
        if (mouse.x !== undefined && mouse.y !== undefined) {
            const distToMouse = Math.sqrt((particle.x - mouse.x)**2 + (particle.y - mouse.y)**2);
            if (distToMouse < 250) {
                const opacity = (250 - distToMouse) / 250 * 0.5;
                drawLine(particle.x, particle.y, mouse.x, mouse.y, opacity, 2);
            }
        }

        // Particle connections
        for (let j = index + 1; j < particlesArray.length; j++) {
            const other = particlesArray[j];
            const dist = Math.sqrt((particle.x - other.x)**2 + (particle.y - other.y)**2);
            if (dist < 120) {
                const opacity = (120 - dist) / 120 * 0.2;
                drawLine(particle.x, particle.y, other.x, other.y, opacity, 2);
            }
        }
    });

    requestAnimationFrame(animateParticles);
}

function drawLine(x1, y1, x2, y2, opacity, width = 1) {
    ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateParticles();