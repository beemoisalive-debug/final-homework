let attractor;
let repellers = [];
let gathered = false;


function setup() {
  createCanvas(400, 400);

  attractor = new Attractor(width / 2, height / 2, 60);

  // 총 3개의 물체: 선 2개 + 원 1개
  repellers.push(new Repeller(100, 200, 160));
  repellers.push(new Repeller(300, 200, 160));

  repellers[0].orbitRadius = 110;
  repellers[1].orbitRadius = 150;
}


function draw() {
  background(255);

  for (let r of repellers) {
    if (gathered) {
      r.gather(attractor);
    } else {
      r.wander();
      r.repelFrom(attractor, 30);
    }
    r.update();
  }

  attractor.display();

  for (let r of repellers) {
    r.display();
  }
}


function mouseClicked() {
  gathered = true;
}
