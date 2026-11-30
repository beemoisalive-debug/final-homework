class Attractor {
  constructor(x, y, radius) {
    this.position = createVector(x, y);
    this.radius = radius;
  }


  // 검은 테두리 + 흰색 채움 원
  display() {
    stroke(0);
    strokeWeight(2);
    fill(255);
    circle(this.position.x, this.position.y, this.radius * 2);
  }
}
