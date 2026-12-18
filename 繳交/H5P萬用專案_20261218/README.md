---
title: H5P × p5.js 萬用專案：任何 H5P 題型都能接　作業筆記

---


# H5P × p5.js 萬用專案：任何 H5P 題型都能接　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://dora0416.github.io/20261216/
📦 **程式碼壓縮檔下載**：https://dora0416.github.io/20261216/%E7%B9%B3%E4%BA%A4/H5P%E8%90%AC%E7%94%A8%E5%B0%88%E6%A1%88_20261218/H5P%E8%90%AC%E7%94%A8%E5%B0%88%E6%A1%88_20261218_%E7%A8%8B%E5%BC%8F%E7%A2%BC.zip
💻 **GitHub 原始碼**：https://github.com/Dora0416/20261216
📝 **HackMD 筆記**：https://hackmd.io/@OprVz10tT3KB0kGtu8l2zQ/S1sH-7fW7g
:::

## 詢問AI_1

> 需求卡｜結果：部分成功｜2026/12/18 10:28:07

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【本專案需求書】
1. 放入我的 H5P，請 AI 補齊函數庫：我從 Lumi（或 H5P 網站）匯出了一個「（填題型，例如：拖放題）」的 .h5p，請帶我把它放進 h5p/main，並依照檢查報告補齊缺少的函數庫
2. H5P → p5.js（依我的題型串接）：H5P 換頁／作答時，p5.js 畫面跟著改變：換到第幾頁就畫第幾段的動畫，答對答錯有不同效果
3. p5.js → H5P（按 p5.js 控制 H5P）：p5.js 上的頁籤或按鈕可以控制 H5P：跳頁、重新作答、顯示答案
4. 作答紀錄、總分與 CSV：作答紀錄放在下方，同一題只算最後一次，最後顯示總分，可以匯出 CSV
5. 修正：H5P 沒出現或出現錯誤訊息：H5P 沒有出現（或出現錯誤），請依照我貼上的錯誤訊息找出原因並修正
【目標】依照本專案需求書，做出「H5P × p5.js 萬用專案：任何 H5P 題型都能接」
【使用對象】國中生，電腦與手機都會使用
【內容】我會貼上「H5P 載入檢查報告」或 node tools/h5p.mjs check 的結果（整段複製）
【版面】題目在上方、四個選項兩欄排列；手機寬度時改成一欄
【互動】bridge.js 已經把所有題型包成 on('page')、on('answer')、on('time')；我的題型是「（填題型）」，如果 bridge.js 還沒支援這個題型的換頁，請在 bridge.js 的 attach() 補上這個題型的寫法
用 H5PBridge.goTo(i)、reset()、showSolutions()；p5.js 不需要知道是哪一種題型
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」（例如 H5P.MultiChoice-1.16），而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼；缺函數庫時請告訴我要從哪種 .h5p 匯入，並用 node tools/h5p.mjs 檢查。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。這一步只能修改 h5p/main/h5p.json；請先告訴我要執行哪些指令（例如 node tools/h5p.mjs import 檔名.h5p），再根據我貼上的報告說明下一步
【驗收條件】
1. 當我開啟網頁，應該看到我的 H5P，而且下方沒有出現「H5P 載入檢查」黃色報告
2. 當我執行 node tools/h5p.mjs check，應該看到「✅ 全部通過」
3. 當我在 H5P 換到第 2 頁，應該看到 p5.js 的標題換成第 2 頁的名稱
4. 當我答錯 1 題，應該看到 p5.js 出現紅色提示
5. 當我點 p5.js 的第 3 個頁籤，應該看到 H5P 跳到第 3 頁
6. 當我按「重新作答」，應該看到 H5P 和得分都歸零
7. 當我同一題答兩次，應該看到總分只算最後一次
8. 當我按匯出，應該下載 CSV，用 Excel 打開中文不會亂碼
9. 當我重新整理網頁，應該看到 H5P 正常出現，F12 Console 沒有紅字

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
（這次沒有修改程式檔）
:::
::::

![貼圖_1]()

---

## 詢問AI_2

> 需求卡｜結果：成功｜2026/12/18 10:37:42

:::success
```tex!
📥 已匯入 game map_2..h5p → h5p/examples/game-map
➕ 新增函數庫 17 個：H5PEditor.RangeList-1.0、H5PEditor.TableList-1.0、H5PEditor.ShowWhen-1.0、H5P.MemoryGame-1.3、H5P.Timer-0.4、H5PEditor.ColorSelector-1.3、H5PEditor.VerticalTabs-1.3、H5PEditor.AudioRecorder-1.0、H5P.DragText-1.10、H5P.Dialogcards-1.9、H5P.SingleChoiceSet-1.11、H5PEditor.SingleChoiceSetTextualEditor-1.0、H5P.SoundJS-1.0、H5P.GameMap-1.5、H5PEditor.Wizard-1.2、H5PEditor.GameMap-1.2、H5PEditor.DateTime-1.0
↩️ 已經有、略過 14 個
h5p.json 不需要修改。

📦 內容資料夾：h5p/examples/game-map
標題：Game Map　題型：H5P.GameMap

✅ 全部通過：共需要 19 個函數庫，都已經在 h5p/libraries。

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_2
::::spoiler 按下顯示_程式碼_2
:::info
**bridge.js**
```javascript=
/* =========================================================
   bridge.js：任何 H5P 題型 ⇄ p5.js 的橋樑
   ---------------------------------------------------------
   index.html 載入 H5P 後會呼叫 H5PBridge.attach()，
   之後 p5.js 只要用下面這些，不需要知道是哪一種題型：

   事件（H5P → p5.js）
     H5PBridge.on("ready",    info)   載入完成 info = { library, title, kind, pages }
                                      Game Map 另外提供 mapNodes、mapImage
     H5PBridge.on("page",     p)      換頁／換章節／影片到下一段／分支換節點／地圖站點
                                      p = { index, total, label }
     H5PBridge.on("answer",   r)      某一題作答 r = { question, response, correct, score, max, type, id }
     H5PBridge.on("xapi",     st)     原始 xAPI（想自己處理的時候用）
     H5PBridge.on("time",     t)      只有互動影片：t = { now, duration }（每 0.25 秒）

   方法（p5.js → H5P）
     H5PBridge.goTo(i)        跳到第 i 頁／章節／書籤／節點（0 開始）
     H5PBridge.reset()        重新作答
     H5PBridge.showSolutions() 顯示答案
     H5PBridge.score()        { score, max }（同一題只算最後一次）
     H5PBridge.records        作答紀錄陣列
     H5PBridge.toCSV()        作答紀錄轉 CSV 文字
   ========================================================= */
const H5PBridge = (() => {
  const handlers = {};
  let H5P = null, inst = null, kind = "other", lib = "", pages = [];
  let gameMapStages = [], frameDoc = null, mapImage = "";
  const records = [];
  const latest = new Map();            // subContentId → 最後一次作答
  let pageIndex = -1;

  const on = (name, fn) => (handlers[name] ||= []).push(fn);
  const emit = (name, data) => (handlers[name] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } });
  const strip = html => (html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const pick = obj => (obj ? obj["zh-hant"] || obj["zh-TW"] || obj["en-US"] || Object.values(obj)[0] : "");

  // 這些題型是「容器」：它們自己發出的 answered/completed 不算一題
  const CONTAINERS = ["H5P.CoursePresentation", "H5P.InteractiveBook", "H5P.InteractiveVideo", "H5P.QuestionSet",
    "H5P.BranchingScenario", "H5P.Column", "H5P.SingleChoiceSet", "H5P.GameMap"];
  const libOf = st => {
    const c = st.context && st.context.contextActivities && st.context.contextActivities.category;
    const id = c && c[0] && c[0].id || "";
    return (/library\/(H5P\.[\w.]+)-/.exec(id) || [])[1] || "";
  };

  function setPage(i) {
    if (i === pageIndex || i == null || i < 0) return;
    pageIndex = i;
    emit("page", { index: i, total: pages.length, label: pages[i] || `第 ${i + 1} 頁` });
  }

  /* ---------- index.html 載入完成後呼叫 ---------- */
  function attach(innerH5P, instance, library, title = "", contentPath = "") {
    H5P = innerH5P; inst = instance; lib = library;
    kind = { "H5P.CoursePresentation": "cp", "H5P.InteractiveBook": "ib", "H5P.InteractiveVideo": "iv",
             "H5P.BranchingScenario": "bs", "H5P.QuestionSet": "qs", "H5P.GameMap": "gm" }[lib] || "other";
    gameMapStages = []; frameDoc = null; mapImage = "";
    const p = inst.params || inst.options || {};

    /* ① 各題型的「頁」是什麼 */
    if (kind === "cp") {
      pages = (inst.slides || p.presentation && p.presentation.slides || []).map((s, i) =>
        strip(s.keywords && s.keywords[0] && s.keywords[0].main) || (i === (inst.slides || []).length - 1 && inst.showSummarySlide !== false ? "總結" : `投影片 ${i + 1}`));
      inst.on("changedSlide", e => setPage(e.data));
      setPage(inst.getCurrentSlideIndex ? inst.getCurrentSlideIndex() : 0);
    } else if (kind === "ib") {
      pages = (p.chapters || []).map((c, i) => (c.metadata && c.metadata.title) || `章節 ${i + 1}`);
      setInterval(() => setPage(inst.getActiveChapter()), 200);   // 互動書換章後才更新編號，用輪詢最穩
    } else if (kind === "iv") {
      const bm = ((p.assets || p.interactiveVideo && p.interactiveVideo.assets || {}).bookmarks || [])
        .slice().sort((a, b) => a.time - b.time);
      pages = bm.map(b => strip(b.label));
      inst._bridgeBookmarks = bm;
      setInterval(() => {
        const v = inst.video;
        if (!v || !v.getCurrentTime) return;
        const now = v.getCurrentTime() || 0, duration = v.getDuration ? v.getDuration() || 0 : 0;
        emit("time", { now, duration });
        let i = -1; bm.forEach((b, k) => { if (now >= b.time) i = k; });
        if (i >= 0) setPage(i);
      }, 250);
    } else if (kind === "bs") {
      const nodes = p.content || (p.branchingScenario && p.branchingScenario.content) || [];
      pages = nodes.map((n, i) => {
        const q = n.type && n.type.params && n.type.params.branchingQuestion;   // 選擇題節點：用題目文字
        return q ? "❓" + strip(q.question) : (n.type && n.type.metadata && n.type.metadata.title) || `節點 ${i}`;
      });
      inst.on("navigated", e => { const id = e.data && e.data.nextContentId; if (id >= 0) setPage(id); });
      inst.on("restarted", () => { pageIndex = -1; setPage(0); });
      setPage(0);
    } else if (kind === "qs") {
      // 題組的設定和「目前第幾題」都沒有公開，改看 iframe 裡的畫面
      const doc = H5P.jQuery ? H5P.jQuery("body")[0].ownerDocument : null;
      inst._bridgeDoc = doc;
      pages = doc ? [...doc.querySelectorAll(".questionset .question-container")].map((q, i) => `第 ${i + 1} 題`) : [];     // iframe 裡的 document
      setInterval(() => {
        if (!doc) return;
        const qs = [...doc.querySelectorAll(".questionset .question-container")];
        const i = qs.findIndex(el => el.offsetParent !== null);
        if (i >= 0) setPage(i);
      }, 200);
    } else if (kind === "gm") {
      const map = p.gamemapSteps && p.gamemapSteps.gamemap;
      gameMapStages = map && Array.isArray(map.elements) ? map.elements : [];
      pages = gameMapStages.map((stage, i) => strip(stage.label) || `站點 ${i + 1}`);
      const body = H5P.jQuery ? H5P.jQuery("body")[0] : null;
      frameDoc = body && body.ownerDocument;
      const background = p.gamemapSteps && p.gamemapSteps.backgroundImageSettings &&
        p.gamemapSteps.backgroundImageSettings.backgroundImage;
      if (background && background.path && contentPath) {
        mapImage = `${contentPath.replace(/\/$/, "")}/content/${background.path}`;
      }
      const start = gameMapStages.findIndex(stage => stage.canBeStartStage);
      if (pages.length) setPage(start >= 0 ? start : 0);
    }

    /* ② 作答：所有題型都用 xAPI */
    H5P.externalDispatcher.on("xAPI", e => {
      const st = e.data.statement;
      emit("xapi", st);
      const verb = st.verb.id.split("/").pop();
      if (kind === "gm" && verb === "progressed") {
        const extensions = st.object && st.object.definition && st.object.definition.extensions || {};
        const stage = Number(extensions["http://id.tincanapi.com/extension/ending-point"]);
        if (Number.isFinite(stage) && stage > 0) setPage(stage - 1);
      }
      if (verb !== "answered") return;
      const from = libOf(st);
      if (CONTAINERS.includes(from)) return;                      // 容器的總結不算一題
      const def = st.object && st.object.definition || {};
      const s = st.result && st.result.score || {};
      const ext = st.object.definition && st.object.definition.extensions || {};
      const id = ext["http://h5p.org/x-api/h5p-subContentId"] || st.object.id;
      const r = {
        time: new Date().toLocaleTimeString("zh-TW", { hour12: false }),
        page: pageIndex + 1,
        question: strip(pick(def.description)) || strip(pick(def.name)) || from,
        response: st.result && st.result.response || "",
        correct: st.result && st.result.success != null ? !!st.result.success : s.max > 0 && s.raw === s.max,
        score: s.raw || 0, max: s.max || 0,
        type: def.interactionType || from, id
      };
      records.push(r);
      latest.set(id, r);
      emit("answer", r);
    });

    const mapNodes = gameMapStages.map((stage, index) => {
      const telemetry = stage.telemetry || {};
      return {
        index,
        label: pages[index],
        x: Number(telemetry.x) + Number(telemetry.width || 0) / 2,
        y: Number(telemetry.y) + Number(telemetry.height || 0) / 2,
        neighbors: (stage.neighbors || []).map(Number).filter(Number.isInteger)
      };
    });
    emit("ready", { library: lib, kind, title, pages, mapNodes, mapImage });
  }

  /* ---------- p5.js → H5P ---------- */
  function goTo(i) {
    if (!inst) return;
    if (kind === "cp") inst.jumpToSlide(i);
    else if (kind === "ib") inst.trigger("newChapter", {
      h5pbookid: inst.contentId,
      chapter: "h5p-interactive-book-chapter-" + inst.params.chapters[i].subContentId, section: 0 });
    else if (kind === "iv") { const b = inst._bridgeBookmarks[i]; if (b) { inst.video.seek(b.time); inst.video.play(); } }
    else if (kind === "bs") inst.trigger("navigated", { nextContentId: i });
    else if (kind === "gm") {
      const stage = gameMapStages[i];
      const button = stage && frameDoc && frameDoc.getElementById(`stage-button-${stage.id}`);
      if (button && !button.disabled) button.click();
      else console.warn("這個遊戲地圖站點目前無法前往：", pages[i] || i);
    }
    else if (kind === "qs") {
      // 題組：按下方的進度點最穩；沒有進度點就用 moveQuestion（往前／往後幾題）
      const dot = inst._bridgeDoc && inst._bridgeDoc.querySelectorAll(".progress-dot")[i];
      if (dot) dot.click(); else inst.moveQuestion(i - Math.max(pageIndex, 0));
    }
    else console.warn("這個題型沒有『頁』可以跳：", lib);
  }
  function reset() {
    if (!inst) return;
    records.length = 0; latest.clear();
    if (kind === "bs") inst.trigger("restarted");
    else if (inst.resetTask) inst.resetTask();
    if (kind === "gm" && pages.length) {
      pageIndex = -1;
      const start = gameMapStages.findIndex(stage => stage.canBeStartStage);
      setPage(start >= 0 ? start : 0);
    } else {
      emit("page", { index: Math.max(pageIndex, 0), total: pages.length, label: pages[pageIndex] || "" });
    }
  }
  const showSolutions = () => inst && inst.showSolutions && inst.showSolutions();
  function score() {
    // 有些題型（互動書、簡報）自己會算總分；沒有就用作答紀錄加總
    let sc = 0, mx = 0;
    latest.forEach(r => { sc += r.score; mx += r.max; });
    if (inst && inst.getMaxScore && inst.getScore) {
      try { const m = inst.getMaxScore(), g = inst.getScore(); if (m && typeof g === "number") { mx = m; sc = g; } } catch (e) {}
    }
    return { score: sc, max: mx };
  }
  function toCSV() {
    const head = ["時間", "頁", "題目", "作答", "對錯", "得分", "滿分", "題型"];
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    return "﻿" + [head, ...records.map(r => [r.time, r.page, r.question, r.response, r.correct ? "對" : "錯", r.score, r.max, r.type])]
      .map(row => row.map(q).join(",")).join("\n");
  }

  return {
    on, attach, goTo, reset, showSolutions, score, toCSV, records,
    get kind() { return kind; }, get library() { return lib; }, get pages() { return pages; },
    get page() { return pageIndex; }, get instance() { return inst; }
  };
})();
```
:::
:::info
**sketch.js**
```javascript=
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
```
:::
::::

![貼圖_2]()

---


## 作業檢核清單

> 完成 2 / 10 項（打包時間：2026/12/18 10:58:12）

- [x] 有詢問 AI 的筆記紀錄（2 段）
- [x] 驗收條件全部通過（5 / 5）
- [ ] 筆記有網頁截圖（0 張）
- [ ] 反思三題都寫了（0 / 3）
- [ ] h5p/main 是我自己的內容（不是範例）　*自行勾選*
- [ ] node tools/h5p.mjs check 全部通過　*自行勾選*
- [ ] 影片、圖片都放在 h5p/main/content 裡（沒有外部網址）　*自行勾選*
- [ ] 雙向串接都正常　*自行勾選*
- [ ] 總分正確、CSV 不亂碼　*自行勾選*
- [ ] 手機寬度不會左右捲動　*自行勾選*
