// 움직이는 원 (리펠러)
class Repeller {
  constructor(x, y, r, side) {
    this.pos = createVector(x, y);   // 위치
    this.vel = createVector(0, 0);   // 속도
    this.acc = createVector(0, 0);   // 가속도
    this.r = r;
    this.side = side;                // -1이면 선 위, 1이면 선 아래
  }


  // 그냥 랜덤하게 움직이기
  wander() {
    this.acc.x += random(-0.2, 0.2);
    this.acc.y += random(-0.2, 0.2);
  }


  // 클릭하면 선 쪽으로 모이기 (모인 뒤에도 계속 흔들림)
  gather(line) {
    let targetX = width / 2 + this.side * 30;
    let targetY = line.y + this.side * 30;

    this.acc.x += (targetX - this.pos.x) * 0.01;
    this.acc.y += (targetY - this.pos.y) * 0.03;

    this.acc.x += random(-0.3, 0.3);
    this.acc.y += random(-0.3, 0.3);
  }


  update() {
    this.vel.add(this.acc);
    this.vel.limit(2);
    this.pos.add(this.vel);
    this.acc.mult(0);

    // 화면 밖으로 나가면 튕기기
    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
    this.pos.x = constrain(this.pos.x, 0, width);
    this.pos.y = constrain(this.pos.y, 0, height);
  }


  display() {
    stroke(0);
    strokeWeight(2);
    fill(255);
    circle(this.pos.x, this.pos.y, this.r * 2);
  }
}
