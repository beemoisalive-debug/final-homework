class ParticleSystem {
  constructor(position, types, area, rate) {
    this.origin = position.copy();
    // 이 시스템이 만들 파티클 형태 (기본: 네 가지 전부)
    this.types = types || PARTICLE_TYPES;
    // area가 있으면 그 사각형 안의 랜덤한 위치에서 생성
    this.area = area || null;
    // 몇 프레임마다 파티클을 만들지
    this.rate = rate || 5;
    // 시스템마다 생성 시점이 겹치지 않도록 어긋나게 시작
    this.offset = Math.floor(random(this.rate));
    this.particles = [];
  }


  addParticle() {
    // 시스템마다 조금씩 어긋난 시점에 생성 (한꺼번에 몰려 나오지 않도록)
    if ((frameCount + this.offset) % this.rate !== 0) return;

    let position = this.origin;
    if (this.area) {
      position = createVector(
        random(this.area.x, this.area.x + this.area.w),
        random(this.area.y, this.area.y + this.area.h)
      );
    }
    this.particles.push(new Particle(position, random(this.types)));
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
