// 가운데 ㅡ자 선 (어트랙터)
class Attractor {
  constructor(x, y, len) {
    this.x = x;
    this.y = y;
    this.left = x - len / 2;
    this.right = x + len / 2;

    this.G = 20;        // 인력의 세기
    this.maxForce = 0.3;
  }


  // ㅡ 위에서 파티클과 가장 가까운 점
  closestPoint(position) {
    return createVector(
      constrain(position.x, this.left, this.right),
      this.y
    );
  }


  // 파티클을 ㅡ 쪽으로 끌어당기는 힘
  attract(particle) {
    let force = p5.Vector.sub(this.closestPoint(particle.position), particle.position);
    let d = force.mag();

    if (d < 0.1) return createVector(0, 0);

    force.normalize();
    // 가까울수록 세게 당기되, 너무 강해지지 않도록 제한
    let strength = constrain(this.G / (d + 20), 0, this.maxForce);
    force.mult(strength);
    return force;
  }


  display() {
    // 파티클에 묻히지 않도록 흰 테두리를 먼저 그림
    stroke(255);
    strokeWeight(8);
    line(this.left, this.y, this.right, this.y);

    stroke(0);
    strokeWeight(3);
    line(this.left, this.y, this.right, this.y);
  }
}
