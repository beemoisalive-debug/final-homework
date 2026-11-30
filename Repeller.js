class Repeller {
  // 원 하나. 스스로 랜덤하게 움직이고, 클릭하면 선 주변으로 모여듦
  constructor(x, y, radius, side, spot) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.radius = radius || 18;
    this.maxSpeed = 2;

    // 선 주변에서 자리 잡을 위치 (위/아래, 선 위 지점)
    this.side = side !== undefined ? side : (random() < 0.5 ? -1 : 1);
    this.spot = spot !== undefined ? spot : random(-0.7, 0.7);
    this.spotSpeed = 0;
  }


  // 기본 상태: 랜덤하게 떠돌아다님
  wander() {
    this.acceleration.add(p5.Vector.random2D().mult(0.25));
  }


  // 선에서 밀려남 (리펠러 역할)
  repelFromLine(line, margin) {
    let closest = line.closestPoint(this.position);
    let away = p5.Vector.sub(this.position, closest);
    let minDist = this.radius + margin;
    if (away.mag() < minDist) {
      away.setMag(0.8);
      this.acceleration.add(away);
    }
  }


  // 선 주변으로 모여들며 랜덤하게 흔들림
  gather(line) {
    // 선을 따라 천천히 랜덤하게 미끄러짐 (모인 뒤에도 계속 움직이도록)
    this.spotSpeed += random(-0.02, 0.02);
    this.spotSpeed = constrain(this.spotSpeed, -0.02, 0.02);
    this.spot += this.spotSpeed;
    if (this.spot < -0.8 || this.spot > 0.8) this.spotSpeed *= -1;

    let offset = line.normal().mult((this.radius + 12) * this.side);
    let target = p5.Vector.add(line.pointAt(this.spot), offset);

    let steer = p5.Vector.sub(target, this.position);
    steer.limit(0.7);

    this.acceleration.add(steer);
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
  }


  display() {
    stroke(0);
    strokeWeight(2);
    fill(255);
    circle(this.position.x, this.position.y, this.radius * 2);
  }
}
