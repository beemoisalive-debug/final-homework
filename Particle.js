class Particle {
  constructor(position) {
    this.acceleration = createVector(0, 0);
    this.velocity = createVector(random(-1, 1), random(-1, 0));
    this.position = position.copy();
    this.lifespan = 255;
    this.w = random(4, 14);
  }

  
  run() {
    this.update();
    this.display();
  }

  
  applyForce(aForce) {
    this.acceleration.add(aForce);
  }

  
  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.lifespan -= 6;
  
    this.acceleration = createVector(0, 0);
  }

  
  display() {
    // 파티클을 짧은 선(스트로크)으로 그림
    let dir = this.velocity.copy();
    if (dir.magSq() < 0.0001) dir = createVector(0, 1);
    dir.setMag(this.w * 2);

    stroke(0, this.lifespan);
    strokeWeight(1);
    line(this.position.x, this.position.y,
         this.position.x - dir.x, this.position.y - dir.y);
  }

  
  isDead() {
    return this.lifespan < 0;
  }
}
