class Repeller {
  // 선분(a~b) 모양의 리펠러
  constructor(x1, y1, x2, y2, strength) {
    this.a = createVector(x1, y1);
    this.b = createVector(x2, y2);
    this.strength = strength || 500;
  }


  // 선분 위에서 pos에 가장 가까운 점
  closestPoint(pos) {
    let ab = p5.Vector.sub(this.b, this.a);
    let ap = p5.Vector.sub(pos, this.a);
    let t = constrain(ap.dot(ab) / ab.dot(ab), 0, 1);
    return p5.Vector.add(this.a, p5.Vector.mult(ab, t));
  }


  // 선분에서 파티클을 밀어내는 힘
  repel(pos) {
    let target = this.closestPoint(pos);
    let force = p5.Vector.sub(pos, target);
    let d = force.mag();

    if (d < 0.001) {
      // 정확히 선 위에 있으면 선의 수직 방향으로 밀어냄
      force = p5.Vector.sub(this.b, this.a).rotate(HALF_PI);
      d = 0.001;
    }

    let dd = constrain(d, 20, 100);
    force.setMag(this.strength / (dd * dd));
    return force;
  }


  // 검은 선 두 개
  display() {
    stroke(0);
    strokeWeight(2);
    line(this.a.x, this.a.y, this.b.x, this.b.y);
  }
}
