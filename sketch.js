let centerLine;   // ㅡ 중심 어트랙터
let system;       // ㅇ, ㅁ, . 파티클


function setup() {
  createCanvas(400, 400);

  // ㅡ 형태를 중심 Attractor로 설정
  centerLine = new Attractor(width / 2, height / 2, 55);

  // ㅡ는 중심이므로 움직이는 파티클에서는 제외
  system = new ParticleSystem(
    createVector(width / 2, height / 2),
    ["circle", "square", "dot"],
    { x: 0, y: 0, w: width, h: height }
  );
}


function draw() {
  background(255);

  system.addParticle();
  // 모든 파티클이 ㅡ의 영향을 받는다
  system.addForce(p => centerLine.attract(p));
  system.run();

  centerLine.display();
}
