class Repeller {
  // 선 하나. 스스로 랜덤하게 움직이고, 클릭하면 원 주변으로 모여듦
  constructor(x, y, length) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.length = length || 160;
    this.angle = random(TWO_PI);
    this.maxSpeed = 2;
    this.orbitRadius = 120;
    this.orbitDir = random() < 0.5 ? -1 : 1;
  }


  // 기본 상태: 랜덤하게 떠돌아다님
  wander() {
    this.acceleration.add(p5.Vector.random2D().mult(0.25));
  }


  // 원에서 밀려남 (리펠러 역할)
  repelFrom(circle, margin) {
    let away = p5.Vector.sub(this.position, circle.position);
    let minDist = circle.radius + this.length / 2 + margin;
    if (away.mag() < minDist) {
      away.setMag(0.6);
      this.acceleration.add(away);
    }
  }


  // 원 주변으로 모여들며 랜덤하게 맴돎
  gather(circle) {
    let radial = p5.Vector.sub(this.position, circle.position);
    let dist = radial.mag();

    // 목표 반지름으로 당기기
    let pull = radial.copy().setMag((this.orbitRadius - dist) * 0.02);

    // 접선 방향으로 돌기
    let swirl = radial.copy().rotate(HALF_PI * this.orbitDir).setMag(0.8);

    this.acceleration.add(pull);
    this.acceleration.add(swirl);
    this.acceleration.add(p5.Vector.random2D().mult(0.3));
  }


  update() {
    this.velocity.add(this.acceleration);
    this.velocity.limit(this.maxSpeed);
    this.position.add(this.velocity);
    this.acceleration.mult(0);

    // 화면 밖으로 나가면 튕겨 돌아옴
    if (this.position.x < 0 || this.position.x > width) this.velocity.x *= -1;
    if (this.position.y < 0 || this.position.y > height) this.velocity.y *= -1;
    this.position.x = constrain(this.position.x, 0, width);
    this.position.y = constrain(this.position.y, 0, height);

    // 움직이는 방향으로 선을 세움
    if (this.velocity.magSq() > 0.01) {
      this.angle = this.velocity.heading();
    }
  }


  display() {
    let half = p5.Vector.fromAngle(this.angle, this.length / 2);
    stroke(0);
    strokeWeight(2);
    line(this.position.x - half.x, this.position.y - half.y,
         this.position.x + half.x, this.position.y + half.y);
  }
}
