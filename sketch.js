let gravity;
let systems = [];
let attractor;
let repellers = [];
let orbiting = false;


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

  for (let r of repellers) {
    r.update();
  }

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
  // 클릭 지점에서 파티클 생성
  let mpos = createVector(mouseX, mouseY);
  systems.push(new ParticleSystem(mpos));

  // 첫 클릭에 두 선이 원 중심을 맴돌기 시작
  if (!orbiting) {
    orbiting = true;
    repellers[0].startOrbit(attractor.position, 100, PI, 0.03);
    repellers[1].startOrbit(attractor.position, 100, 0, 0.03);
  }
}
