
const bgCanvas = document.getElementById('background-canvas');
const ctx = bgCanvas.getContext('2d');

function resize() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    draw();
}

function calculateCenter (canvasWidth, canvasHeight) {

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    return [centerX, centerY]

}

function drawLine (x1,y1,x2,y2, w) {
    console.log("hola");
}

function calculateLines (canvasWidth, canvasHeight, nLines){

    const lineGap = 0;

    if (canvasWidth <= canvasHeight) {
        lineGap = canvasWidth / nLines;
    } else {
        lineGap = canvasHeight / nLines;
    }
    return lineGap;
}

function mainGrid (centerX,centerY, nLines){

    const gap = calculateLines();
    

}

function draw() {
    canvasCenter = calculateCenter (bgCanvas.width, bgCanvas.height);
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    
    

    
}

window.addEventListener('resize', resize);

// Initial draw
resize();
