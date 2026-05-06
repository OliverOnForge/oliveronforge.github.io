
const bgCanvas = document.getElementById('background-canvas');
const ctx = bgCanvas.getContext('2d');

function resize() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    draw();
}

function drawRegular(centerX, centerY, radius, sides, color = 'black') {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
        const angulo = (i * 2 * Math.PI) / sides;
        const x = centerX + radius * Math.cos(angulo);
        const y = centerY + radius * Math.sin(angulo);

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}

function draw() {
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    const centerX = bgCanvas.width / 2;
    const centerY = bgCanvas.height / 2;
    // A regular 4-sided polygon is a square, which is a parallelogram.
    drawRegular(centerX, centerY, 40, 4, 'black');
}

window.addEventListener('resize', resize);

// Initial draw
resize();
