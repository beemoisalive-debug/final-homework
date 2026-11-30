// 가운데 ㅡ자 선 (어트랙터)
class Attractor {
  constructor(x, y, len) {
    this.x = x;
    this.y = y;
    this.left = x - len / 2;
    this.right = x + len / 2;
  }

  display() {
    stroke(0);
    strokeWeight(2);
    line(this.left, this.y, this.right, this.y);
  }
}
