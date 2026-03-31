const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const gameOverMsg = document.getElementById('game-over');
let score = 0, mouseX = 0, mouseY = 0, isDead = false, frame = 0;

window.onmousemove = e => {
  mouseX = (e.clientX - window.innerWidth/2);
  mouseY = (e.clientY - window.innerHeight/2);
};

// Ostacoli infiniti
let obs = [];
function initObs() {
  obs = [];
  for(let i=0; i<12; i++) {
    obs.push({ z: 600 + (i * 150), x: (Math.random()-0.5)*800, y: (Math.random()-0.5)*800 });
  }
}
initObs();

function draw() {
  if(isDead) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  frame++;
  
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // DISEGNA IL TUBO ARCOBALENO
  for(let i=10; i>1; i--) {
    let z = i * 100 - (frame % 100);
    let p = 400 / z;
    let r = 800 * p;
    ctx.strokeStyle = `hsl(${(frame + i*20)%360}, 100%, 50%)`;
    ctx.lineWidth = 5 * p;
    ctx.beginPath();
    ctx.arc(window.innerWidth/2, window.innerHeight/2, r, 0, Math.PI*2);
    ctx.stroke();
  }

  // GESTIONE OSTACOLI
  obs.forEach(o => {
    o.z -= 8; // Velocità
    if(o.z <= 1) { 
      o.z = 1800; o.x = (Math.random()-0.5)*1000; o.y = (Math.random()-0.5)*1000;
      score++; document.getElementById('score').innerText = score;
    }

    let p = 400 / o.z;
    let sx = window.innerWidth/2 + (o.x - mouseX) * p;
    let sy = window.innerHeight/2 + (o.y - mouseY) * p;
    let size = 80 * p;

    // Colore ostacolo
    ctx.fillStyle = "white";
    ctx.shadowBlur = 15; ctx.shadowColor = "white";
    ctx.fillRect(sx - size/2, sy - size/2, size, size);
    ctx.shadowBlur = 0;

    // COLLISIONE (PAM!)
    if(o.z < 50 && o.z > 5) {
      let d = Math.sqrt(Math.pow(sx - window.innerWidth/2, 2) + Math.pow(sy - window.innerHeight/2, 2));
      if(d < size) {
        isDead = true;
        gameOverMsg.style.display = "block";
        setTimeout(() => { 
            isDead = false; score = 0; frame = 0; 
            document.getElementById('score').innerText = 0;
            gameOverMsg.style.display = "none";
            initObs();
            requestAnimationFrame(draw);
        }, 1500);
      }
    }
  });

  if(!isDead) requestAnimationFrame(draw);
}
draw();