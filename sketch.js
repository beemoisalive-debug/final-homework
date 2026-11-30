let gravity;
let systems = [];
let attractor;


function setup() {
  createCanvas(400, 400);
  gravity = createVector(0, 0.05);
  attractor = new Attractor(width / 2, height / 2, 120);
}


function draw() {
  background(255);

  for (let s of systems) {
    s.addParticle();
    s.add(gravity);
    s.run();
  }

  attractor.display();
}


function mouseClicked() {
  let mpos = createVector(mouseX, mouseY);
  let s = new ParticleSystem(mpos);
  systems.push(s);
}
