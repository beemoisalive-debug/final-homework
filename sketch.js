let centerLine;   // ㅡ 중심 어트랙터
let systems = []; // ㅇ, ㅁ, . 각각의 파티클 시스템


function setup() {
  createCanvas(400, 400);

  // ㅡ 형태를 중심 Attractor로 설정
  centerLine = new Attractor(width / 2, height / 2, 55);

  // 파티클 형태별로 독립된 시스템을 만든다
  for (let type of ["circle", "square", "dot"]) {
    systems.push(new ParticleSystem(
      createVector(width / 2, height / 2),
      [type],
      { x: 0, y: 0, w: width, h: height },
      32
    ));
  }
}


function draw() {
  background(255);

  for (let s of systems) s.addParticle();

  // 시스템 사이를 포함해 모든 파티클끼리 서로 밀어낸다
  applyRepulsion();

  // 모든 파티클이 ㅡ의 영향을 받는다
  for (let s of systems) {
    s.addForce(p => centerLine.attract(p));
    s.run();
  }

  // ㅡ에 닿은 파티클은 바로 사라진다
  absorbParticles();

  centerLine.display();
}


// 가운데 ㅡ에 닿은 파티클 제거
function absorbParticles() {
  for (let s of systems) {
    for (let i = s.particles.length - 1; i >= 0; i--) {
      let p = s.particles[i];
      let closest = centerLine.closestPoint(p.position);

      // 점(.)은 실제로 그려지는 크기가 작으므로 별도로 계산
      let radius = p.type === "dot" ? p.size * 0.15 : p.size / 2;
      radius = Math.max(radius, 5);

      if (p5.Vector.dist(p.position, closest) < radius) {
        s.particles.splice(i, 1);
      }
    }
  }
}


// 모든 시스템의 파티클을 모아서 서로 밀어내는 힘을 적용
function applyRepulsion() {
  let all = [];
  for (let s of systems) all.push(...s.particles);

  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      let a = all[i];
      let b = all[j];

      let force = a.repel(b);
      if (force) {
        a.applyForce(force);
        b.applyForce(force.copy().mult(-1));
      }
    }
  }
}
