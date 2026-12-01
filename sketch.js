let systems = [];


function setup() {
  createCanvas(400, 400);
  systems.push(new ParticleSystem(createVector(width / 2, height / 2)));
}


function draw() {
  background(255);

  for (let s of systems) {
    s.addParticle();
    s.run();
  }
}


function mouseClicked() {
  // 캔버스 안을 눌렀을 때만
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  systems.push(new ParticleSystem(createVector(mouseX, mouseY)));
}
