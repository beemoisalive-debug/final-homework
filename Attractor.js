class Attractor {
  constructor(x, y, radius) {
    this.position = createVector(x, y);
    this.radius = radius;
    this.strength = 100;
  }


  // 파티클을 끌어당기는 힘 (다음 단계에서 사용)
  attract(p) {
    let force = p5.Vector.sub(this.position, p.position);
    let d = constrain(force.mag(), 5, 50);
    force.setMag(this.strength / (d * d));
    return force;
  }


  // 검은 테두리 + 흰색 채움 원
  display() {
    stroke(0);
    strokeWeight(2);
    fill(255);
    circle(this.position.x, this.position.y, this.radius * 2);
  }
}
