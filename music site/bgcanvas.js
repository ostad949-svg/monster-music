const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

window.addEventListener('resize',()=>{
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
});

const orbs = [];
const colors = ["rgba(212,175,55,0.25)","rgba(91,44,111,0.25)","rgba(167,127,255,0.2)"];
const numOrbs = 10;

for(let i=0;i<numOrbs;i++){
    orbs.push({
        x: Math.random()*w,
        y: Math.random()*h,
        radius: 50 + Math.random()*80,
        color: colors[Math.floor(Math.random()*colors.length)],
        dx: (Math.random()-0.5)*0.2,
        dy: (Math.random()-0.5)*0.2
    });
}

function animate(){
    ctx.clearRect(0,0,w,h);
    orbs.forEach(o=>{
        o.x += o.dx;
        o.y += o.dy;
        if(o.x < -o.radius) o.x = w + o.radius;
        if(o.x > w + o.radius) o.x = -o.radius;
        if(o.y < -o.radius) o.y = h + o.radius;
        if(o.y > h + o.radius) o.y = -o.radius;

        let gradient = ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.radius);
        gradient.addColorStop(0,o.color);
        gradient.addColorStop(1,"rgba(0,0,0,0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(o.x,o.y,o.radius,0,Math.PI*2);
        ctx.fill();
    });
    requestAnimationFrame(animate);
}
animate();