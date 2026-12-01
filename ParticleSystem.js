class ParticleSystem {
  constructor(position) {
    this.origin = position.copy();
    this.particles = [];
  }


  addParticle() {
    if (frameCount % 5 === 0) {
      // 네 가지 형태가 골고루 나오도록 랜덤으로 선택
      this.particles.push(new Particle(this.origin));
    }
  }


  add(aForce) {
    // applyForce for all particles
    for (let p of this.particles) {
      p.applyForce(aForce);
    }
  }


  // 파티클마다 다른 힘을 계산해서 적용 (Attractor / Repeller 용)
  addForce(fn) {
    for (let p of this.particles) {
      p.applyForce(fn(p));
    }
  }


  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.run();

      if (p.isDead()) {
        this.particles.splice(i, 1);
      }
    }
  }
}
