

const bgCanvas = document.getElementById('background-canvas');
const bgCtx = bgCanvas.getContext('2d');

let mouse = { x: 0, y: 0 };
let offset = { x: 0, y: 0 };
let isMouseMoving = false;
let idleTimer;

const ease = 0.05; 
const returnEase = 0.02; 
const intensity = 0.15;

function resize() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    mouse.x = bgCanvas.width / 2;
    mouse.y = bgCanvas.height / 2;
}

function update() {
    const centerX = bgCanvas.width / 2;
    const centerY = bgCanvas.height / 2;

    let targetX = 0;
    let targetY = 0;

    if (isMouseMoving) {
        targetX = (mouse.x - centerX) * intensity;
        targetY = (mouse.y - centerY) * intensity;
    }

    const currentEase = isMouseMoving ? ease : returnEase;

    offset.x += (targetX - offset.x) * currentEase;
    offset.y += (targetY - offset.y) * currentEase;
}

function draw() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

    update();

    const x = (bgCanvas.width / 2) + offset.x;
    const y = (bgCanvas.height / 2) + offset.y;
    const radius = 100;

    bgCtx.beginPath();
    bgCtx.arc(x, y, radius, 0, Math.PI * 2);
    bgCtx.fillStyle = '#1a1a1a';
    bgCtx.fill();
    bgCtx.strokeStyle = '#00f3ff';
    bgCtx.lineWidth = 2;
    bgCtx.stroke();
    bgCtx.closePath();

    requestAnimationFrame(draw);
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    isMouseMoving = true;

    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        isMouseMoving = false;
    }, 150); 
});

window.addEventListener('resize', resize);

resize();
draw();
