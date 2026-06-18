const canvas = document.getElementById('circle-canvas');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('rotate-button');

const items = ['Option 1', 'Option 2', 'Option 3'];
const colors = ['#FF5733', '#33FF57', '#3357FF'];

const numSegments = items.length;
const segmentAngle = (2*Math.PI) / numSegments;

let currentAngle = 0;
let isSpinning = false;

// Draw wheele structure
function drawWheel() {

    const centerX = canvas.width / 2;
    const radius = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    ctx.clearRect(0, 0, centerX, centerY); //clear the canvas 

    for (let i = 0; i < numSegments; i++)
    {
        const startAngle = currentAngle + (i * segmentAngle);
        const endAngle = startAngle + segmentAngle;
        // draw the colored background wedge
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.stroke();

        // Draw and rotate the letters clearly inside each wedge
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + segmentAngle / 2);

        ctx.fillStyle = '#white';
        ctx.font = 'bold 36px sans-serif';;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        
        // Offset the text outward from the center point toward the rim
        ctx.fillText(items[i], radius - 40, 0); 
        ctx.restore();
    }
    // Draw the white inner hub ring matching your original setup
    // ctx.beginPath();
    // ctx.arc(centerX, centerY, 50, 0, 2 * Math.PI);
    // ctx.fillStyle = '#ffffff';
    // ctx.fill();
}
// Wheel rotation animation
function spinWheel()
{
    if (isSpinning) return;
    isSpinning = true;

}
drawWheel();