// 기본 파티클: ㅇ, ㅁ, ㅡ, . 네 가지 형태
const PARTICLE_TYPES = ["circle", "square", "line", "dot"];

// 형태별로 항상 같은 크기
const PARTICLE_SIZES = {
  circle: 22,
  square: 22,
  dot: 24,
  line: 22
};


class Particle {
  constructor(position, type) {
    // 파티클마다 독립적인 위치 / 속도 / 가속도
    this.position = position.copy();
    this.velocity = createVector(random(-1, 1), random(-1, 1));
    this.acceleration = createVector(0, 0);

    this.type = type || random(PARTICLE_TYPES);
    this.size = PARTICLE_SIZES[this.type] || 22;
    this.lifespan = 800;
    // 점(.) 대신 그릴 짧은 선의 기울기 (파티클마다 고정)
    this.angle = random(TWO_PI);
  }


  run() {
    this.update();
    this.display();
  }


  applyForce(aForce) {
    this.acceleration.add(aForce);
  }


  // 다른 파티클과 서로 밀어내는 힘 (가까울수록 강함)
  repel(other) {
    let force = p5.Vector.sub(this.position, other.position);
    let d = force.mag();
    let minDist = (this.size + other.size) / 2 + 6;

    if (d >= minDist) return null;

    // 완전히 겹쳐 있으면 방향이 없으므로 랜덤으로 밀어냄
    if (d === 0) {
      force = p5.Vector.random2D();
    } else {
      force.normalize();
    }

    force.mult(map(d, 0, minDist, 1.0, 0));
    return force;
  }


  update() {
    this.velocity.add(this.acceleration);
    this.velocity.mult(0.99);   // 약한 저항 (천천히 안정되도록)
    this.velocity.limit(0.5);   // 최대 속도 (느리게)
    this.position.add(this.velocity);
    this.lifespan -= 1;

    // 힘은 매 프레임 새로 받는다
    this.acceleration.mult(0);
  }


  display() {
    const x = this.position.x;
    const y = this.position.y;
    const r = this.size / 2;

    // 항상 불투명하게 그림
    stroke(0);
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
      // . 대신 다른 파티클과 같은 결의 짧은 선
      const dx = cos(this.angle) * r;
      const dy = sin(this.angle) * r;
      line(x - dx, y - dy, x + dx, y + dy);
    }
  }


  isDead() {
    return this.lifespan < 0;
  }
}
