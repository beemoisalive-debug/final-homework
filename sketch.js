let centerLine;   // ㅡ자 선
let circles = []; // 원 2개
let gathered = false;


function setup() {
  createCanvas(400, 400);

  // 총 3개의 물체: 선 1개 + 원 2개
  centerLine = new Attractor(width / 2, height / 2, 110);
  circles.push(new Repeller(90, 110, 18, -1));   // 선 위로 모임
  circles.push(new Repeller(310, 290, 18, 1));   // 선 아래로 모임
}


function draw() {
  background(255);

  for (let c of circles) {
    if (gathered) {
      c.gather(centerLine);
    } else {
      c.wander();
    }
    c.update();
  }

  centerLine.display();

  for (let c of circles) {
    c.display();
  }
}


function mouseClicked() {
  // 캔버스 안을 눌렀을 때만
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  gathered = true;
}
