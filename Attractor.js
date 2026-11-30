class Attractor {
  // ㅡ자 선 모양의 어트랙터
  constructor(x, y, length) {
    this.position = createVector(x, y);
    this.length = length || 220;
    this.dir = createVector(1, 0);
    this.a = p5.Vector.add(this.position, p5.Vector.mult(this.dir, -this.length / 2));
    this.b = p5.Vector.add(this.position, p5.Vector.mult(this.dir, this.length / 2));
  }


  // 선에 수직인 방향
  normal() {
    return createVector(-this.dir.y, this.dir.x);
  }


  // 선 위의 점 (t: -1 ~ 1)
  pointAt(t) {
    return p5.Vector.add(this.position, p5.Vector.mult(this.dir, (this.length / 2) * t));
  }


  // 선분 위에서 pos에 가장 가까운 점
  closestPoint(pos) {
    let ab = p5.Vector.sub(this.b, this.a);
    let ap = p5.Vector.sub(pos, this.a);
    let t = constrain(ap.dot(ab) / ab.dot(ab), 0, 1);
    return p5.Vector.add(this.a, p5.Vector.mult(ab, t));
  }


  display() {
    stroke(0);
    strokeWeight(2);
    line(this.a.x, this.a.y, this.b.x, this.b.y);
  }
}
