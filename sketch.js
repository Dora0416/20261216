/* =========================================================
   sketch.js：p5.js 起始畫面（任何 H5P 題型都能用）
   ---------------------------------------------------------
   已經會：
     - 顯示題型與分頁（頁籤點一下 → H5P 跳過去）
     - 互動影片顯示時間軸
     - 每作答一題就跳出一顆球（綠＝對、紅＝錯）
     - 右上角顯示得分圓環
     - 下方兩個按鈕：重新作答、顯示答案
   學習2～4 請 AI 依你的題型改寫這個檔案
   ========================================================= */
const KIND_NAME = { cp: "互動簡報", ib: "互動書", iv: "互動影片", bs: "分支情境", qs: "題組", gm: "遊戲地圖", other: "其他題型" };
let info = { kind: "", library: "等待 H5P 載入…", title: "", pages: [], mapNodes: [], mapImage: "" };
let page = { index: -1, total: 0, label: "" };
let time = null;
let gameMapImage = null;
let balls = [];
const pageResult = {};          // 第幾頁 → 'ok' / 'ng'
let tabs = [], buttons = [];

function setup() {
  const holder = document.getElementById("p5-holder");
  createCanvas(holder.clientWidth || 400, 420).parent(holder);
  textFont("sans-serif");

  H5PBridge.on("ready", d => {
    info = d;
    if (d.kind === "gm" && d.mapImage) {
      gameMapImage = loadImage(d.mapImage, () => {}, error => console.error("Game Map 背景圖載入失敗：", error));
    }
  });
  H5PBridge.on("page", p => { page = p; });
  H5PBridge.on("time", t => { time = t; });
  H5PBridge.on("answer", r => {
    if (page.index >= 0) pageResult[page.index] = r.correct ? "ok" : "ng";
    balls.push({ x: random(40, width - 40), y: 120, vy: random(-3, -1), r: 22, ok: r.correct, label: r.correct ? "✔" : "✘" });
    if (balls.length > 30) balls.shift();
  });
}

function windowResized() {
  const holder = document.getElementById("p5-holder");
  resizeCanvas(holder.clientWidth || 400, 420);
}

function draw() {
  background(250, 251, 255);
  drawHeader();
  if (info.kind === "gm") drawGameMap();
  else drawTabs();
  if (info.kind === "iv") drawTimeline();
  drawBalls();
  drawScore();
  drawButtons();
}

function drawHeader() {
  noStroke(); fill(31, 59, 87); rect(0, 0, width, 54);
  fill(255); textSize(16); textAlign(LEFT, CENTER);
  const title = KIND_NAME[info.kind] ? `${KIND_NAME[info.kind]}（${info.library}）` : info.library;
  text(fitText(title, width - 28), 14, 18);
  fill(190, 210, 230); textSize(13);
  const currentPage = page.index >= 0 ? `目前：${page.label}` : "還沒有分頁資訊";
  text(fitText(currentPage, width - 28), 14, 38);
}

function drawTabs() {
  tabs = [];
  const n = info.pages.length;
  if (!n) return;
  const w = min(120, (width - 20) / n - 6);
  info.pages.forEach((label, i) => {
    const x = 10 + i * (w + 6), y = 64, h = 34;
    const cur = i === page.index;
    stroke(cur ? color(31, 59, 87) : 200); strokeWeight(cur ? 2 : 1);
    fill(pageResult[i] === "ok" ? color(214, 245, 226) : pageResult[i] === "ng" ? color(255, 224, 228) : cur ? color(232, 240, 250) : 255);
    rect(x, y, w, h, 6);
    noStroke(); fill(40); textSize(12); textAlign(CENTER, CENTER);
    text(fitText(label, w), x + w / 2, y + h / 2);
    tabs.push({ x, y, w, h, i });
  });
}

function drawGameMap() {
  tabs = [];
  const nodes = info.mapNodes || [];
  const bounds = { x: 8, y: 82, w: width - 16, h: height - 160 };
  let imageX = bounds.x, imageY = bounds.y, imageW = bounds.w, imageH = bounds.h;

  if (gameMapImage && gameMapImage.width && gameMapImage.height) {
    const scale = min(bounds.w / gameMapImage.width, bounds.h / gameMapImage.height);
    imageW = gameMapImage.width * scale;
    imageH = gameMapImage.height * scale;
    imageX += (bounds.w - imageW) / 2;
    imageY += (bounds.h - imageH) / 2;
    image(gameMapImage, imageX, imageY, imageW, imageH);
  } else {
    noStroke(); fill(236, 243, 247); rect(bounds.x, bounds.y, bounds.w, bounds.h, 8);
  }

  fill(65); noStroke(); textSize(11); textAlign(LEFT, TOP);
  text("點選地圖上的數字站點，前往 H5P 活動", 12, 63);
  if (!nodes.length) return;

  const positions = nodes.map(node => ({
    x: imageX + imageW * node.x / 100,
    y: imageY + imageH * node.y / 100
  }));
  stroke(50, 119, 138, 180); strokeWeight(3);
  nodes.forEach((node, i) => {
    (node.neighbors || []).forEach(next => {
      if (next > i && positions[next]) line(positions[i].x, positions[i].y, positions[next].x, positions[next].y);
    });
  });

  nodes.forEach((node, i) => {
    const pos = positions[i], diameter = 34, cur = i === page.index;
    const result = pageResult[i];
    stroke(255); strokeWeight(cur ? 3 : 2);
    fill(cur ? color(255, 176, 32) : result === "ok" ? color(46, 170, 100) : result === "ng" ? color(220, 65, 80) : color(38, 112, 166));
    circle(pos.x, pos.y, diameter);
    noStroke(); fill(255); textSize(13); textAlign(CENTER, CENTER);
    text(String(i + 1), pos.x, pos.y);
    tabs.push({ x: pos.x - diameter / 2, y: pos.y - diameter / 2, w: diameter, h: diameter, i });
  });

  fill(31, 59, 87); textSize(11); textAlign(LEFT, CENTER);
  text("橘＝目前　藍＝未作答　綠＝答對　紅＝答錯", 12, height - 70);
}

function drawTimeline() {
  if (!time || !time.duration) return;
  const x = 14, y = 110, w = width - 28;
  noStroke(); fill(225); rect(x, y, w, 8, 4);
  fill(79, 209, 197); rect(x, y, w * time.now / time.duration, 8, 4);
  fill(90); textSize(11); textAlign(RIGHT, TOP);
  text(`${time.now.toFixed(1)} / ${time.duration.toFixed(0)} 秒`, x + w, y + 12);
}

function drawBalls() {
  for (const b of balls) {
    b.vy += 0.25; b.y += b.vy;
    const floor = height - 70;
    if (b.y > floor - b.r) { b.y = floor - b.r; b.vy *= -0.55; }
    noStroke(); fill(b.ok ? color(46, 170, 100) : color(230, 70, 90));
    circle(b.x, b.y, b.r * 2);
    fill(255); textSize(16); textAlign(CENTER, CENTER); text(b.label, b.x, b.y + 1);
  }
}

function drawScore() {
  const s = H5PBridge.score();
  if (info.kind === "gm") {
    noStroke(); fill(40); textAlign(RIGHT, TOP); textSize(12);
    text(`得分 ${s.score}/${s.max}`, width - 12, 63);
    return;
  }
  const cx = width - 60, cy = 190, d = 80;
  noFill(); stroke(230); strokeWeight(10); circle(cx, cy, d);
  if (s.max) { stroke(255, 176, 32); arc(cx, cy, d, d, -HALF_PI, -HALF_PI + TWO_PI * s.score / s.max); }
  noStroke(); fill(40); textAlign(CENTER, CENTER); textSize(18);
  text(`${s.score}/${s.max}`, cx, cy);
  textSize(11); fill(110); text("得分", cx, cy + d / 2 + 14);
}

function drawButtons() {
  buttons = [
    { label: "重新作答", fn: () => { H5PBridge.reset(); balls = []; for (const k in pageResult) delete pageResult[k]; } },
    { label: "顯示答案", fn: () => H5PBridge.showSolutions() }
  ];
  buttons.forEach((b, i) => {
    b.x = 14 + i * 110; b.y = height - 50; b.w = 100; b.h = 36;
    const hover = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
    noStroke(); fill(hover ? color(45, 85, 125) : color(31, 59, 87)); rect(b.x, b.y, b.w, b.h, 8);
    fill(255); textSize(14); textAlign(CENTER, CENTER); text(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
}

function mousePressed() {
  for (const t of tabs) if (inside(t)) return H5PBridge.goTo(t.i);
  for (const b of buttons) if (inside(b)) return b.fn();
}
const inside = r => mouseX > r.x && mouseX < r.x + r.w && mouseY > r.y && mouseY < r.y + r.h;

function fitText(s, w) {
  s = String(s || "");
  if (textWidth(s) <= w - 10) return s;
  while (s.length > 1 && textWidth(s + "…") > w - 10) s = s.slice(0, -1);
  return s + "…";
}
