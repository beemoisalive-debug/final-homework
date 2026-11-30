let gravity;
let systems = [];
let attractor;
let repellers = [];


function setup() {
  createCanvas(400, 400);
  gravity = createVector(0, 0.05);

  attractor = new Attractor(width / 2, height / 2, 60);

  // 원을 사이에 두고 좌우에 세로선 리펠러 두 개
  repellers.push(new Repeller(100, 120, 100, 280));
  repellers.push(new Repeller(300, 120, 300, 280));
}


function draw() {
  background(255);

  for (let s of systems) {
    s.addParticle();
    s.add(gravity);
    for (let r of repellers) {
      s.addForce(p => r.repel(p.position));
    }
    s.run();
  }

  attractor.display();

  for (let r of repellers) {
    r.display();
  }
}


function mouseClicked() {
  let mpos = createVector(mouseX, mouseY);
  let s = new ParticleSystem(mpos);
  systems.push(s);
}
