let attractor;
let repellers = [];
let gathered = false;


function setup() {
  createCanvas(400, 400);

  // 가운데 ㅡ자 선 (어트랙터)
  attractor = new Attractor(width / 2, height / 2, 110);

  // 총 3개의 물체: 선 1개 + 원 2개
  repellers.push(new Repeller(90, 110, 18, -1, -0.35));
  repellers.push(new Repeller(310, 290, 18, 1, 0.35));
}


function draw() {
  background(255);

  for (let r of repellers) {
    if (gathered) {
      r.gather(attractor);
    } else {
      r.wander();
      r.repelFromLine(attractor, 40);
    }
    r.update();
  }

  attractor.display();

  for (let r of repellers) {
    r.display();
  }
}


function mouseClicked() {
  // 캔버스 밖 클릭은 무시 (페이지 아무 곳이나 눌러도 반응하던 문제 방지)
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  gathered = true;
}
