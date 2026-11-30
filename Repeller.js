class Repeller {
  // 선분(a~b) 모양의 리펠러
  constructor(x1, y1, x2, y2, strength) {
    this.a = createVector(x1, y1);
    this.b = createVector(x2, y2);
    this.strength = strength || 500;

    // 궤도(맴돌기) 상태
    this.center = null;
    this.orbitRadius = 0;
    this.angle = 0;
    this.speed = 0;
    this.length = p5.Vector.dist(this.a, this.b);
  }


  // 원 중심 주위를 맴돌기 시작
  startOrbit(center, radius, angle, speed) {
    this.center = center.copy();
    this.orbitRadius = radius;
    this.angle = angle;
    this.speed = speed;
    this.length = p5.Vector.dist(this.a, this.b);
  }


  // 궤도 위에서 선의 양 끝점을 갱신 (선은 반지름에 수직 = 접선 방향)
  update() {
    if (!this.center) return;

    this.angle += this.speed;

    let radial = p5.Vector.fromAngle(this.angle);
    let tangent = p5.Vector.fromAngle(this.angle + HALF_PI);
    let c = p5.Vector.add(this.center, p5.Vector.mult(radial, this.orbitRadius));
    let half = p5.Vector.mult(tangent, this.length / 2);

    this.a = p5.Vector.sub(c, half);
    this.b = p5.Vector.add(c, half);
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
