// 기본 파티클: ㅇ, ㅁ, ㅡ, . 네 가지 형태
const PARTICLE_TYPES = ["circle", "square", "line", "dot"];


class Particle {
  constructor(position, type) {
    // 파티클마다 독립적인 위치 / 속도 / 가속도
    this.position = position.copy();
    this.velocity = createVector(random(-1, 1), random(-1, 1));
    this.acceleration = createVector(0, 0);

    this.type = type || random(PARTICLE_TYPES);
    this.size = random(12, 32);
    this.lifespan = 255;
  }


  run() {
    this.update();
    this.display();
  }


  applyForce(aForce) {
    this.acceleration.add(aForce);
  }


  update() {
    this.velocity.add(this.acceleration);
    this.velocity.mult(0.99);   // 약한 저항 (천천히 안정되도록)
    this.velocity.limit(5);
    this.position.add(this.velocity);
    this.lifespan -= 1;

    // 힘은 매 프레임 새로 받는다
    this.acceleration.mult(0);
  }


  display() {
    const x = this.position.x;
    const y = this.position.y;
    const r = this.size / 2;

    stroke(0, this.lifespan);
    strokeWeight(2);
    noFill();

    if (this.type === "circle") {
      // ㅇ
      circle(x, y, this.size);

    } else if (this.type === "square") {
      // ㅁ
      rect(x - r, y - r, this.size, this.size);

    } else if (this.type === "line") {
      // ㅡ
      line(x - r, y, x + r, y);

    } else {
      // .
      noStroke();
      fill(0, this.lifespan);
      circle(x, y, this.size * 0.3);
    }
  }


  isDead() {
    return this.lifespan < 0;
  }
}
