/**
 * ✈️ 机上代码寻宝 — script.js
 * 纯前端游戏逻辑 · localStorage存档 · 关卡控制
 *
 * 🌟 第三关线索：下面这些变量的首字母连起来就是最终密码
 */
const fortune = '✨ 宝藏';
const light   = '☀️ 光芒';
const youth   = '🌱 青春';
// 提示：仔细看上面的变量名——每个名字的第一个字母拼在一起是什么？
// 答案: fortune → f, light → l, youth → y → "fly"

/* ===== 游戏状态 ===== */
const STATE = {
  currentLevel: 0,  // 0=欢迎, 1=第一关, 2=第二关, 3=第三关, 4=宝藏
};
const STORAGE_KEY = 'aircode-treasure-progress';

/* ===== DOM 引用 ===== */
const screens = {
  welcome: document.getElementById('screen-welcome'),
  level1:  document.getElementById('screen-level1'),
  level2:  document.getElementById('screen-level2'),
  level3:  document.getElementById('screen-level3'),
  treasure: document.getElementById('screen-treasure'),
};

const cloudsContainer = document.getElementById('clouds-container');
const pass2Input = document.getElementById('pass2');
const pass3Input = document.getElementById('pass3');
const feedback1 = document.getElementById('feedback-1');
const feedback2 = document.getElementById('feedback-2');
const feedback3 = document.getElementById('feedback-3');

/* ================================================================
   初始化
   ================================================================ */
document.addEventListener('DOMContentLoaded', function () {
  loadProgress();
  showScreen(STATE.currentLevel);

  // 云朵点击（事件委托）
  cloudsContainer.addEventListener('click', function (e) {
    const cloud = e.target.closest('.cloud');
    if (cloud) handleCloudClick(cloud);
  });

  // 密码输入框回车事件
  pass2Input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') checkLevel2();
  });
  pass3Input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') checkLevel3();
  });
});

/* ================================================================
   屏幕切换
   ================================================================ */
function showScreen(level) {
  Object.values(screens).forEach(function (s) {
    s.classList.remove('active');
    s.classList.add('hidden');
  });

  var map = {
    0: 'welcome',
    1: 'level1',
    2: 'level2',
    3: 'level3',
    4: 'treasure',
  };
  var key = map[level];
  if (key && screens[key]) {
    screens[key].classList.remove('hidden');
    screens[key].classList.add('active');
  }
  STATE.currentLevel = level;
}

/* ================================================================
   进度管理（localStorage）
   ================================================================ */
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      level: STATE.currentLevel,
    }));
  } catch (_) { /* 无痕模式可能失败 */ }
}

function loadProgress() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      var data = JSON.parse(raw);
      if (typeof data.level === 'number' && data.level >= 0 && data.level <= 4) {
        STATE.currentLevel = data.level;
      }
    }
  } catch (_) { /* 忽略 */ }
}

function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

/* ================================================================
   开始 / 重置
   ================================================================ */
function startGame() {
  STATE.currentLevel = 1;
  saveProgress();
  showScreen(1);
}

function resetGame() {
  clearProgress();
  STATE.currentLevel = 0;
  // 清除彩纸
  var container = document.getElementById('confetti-container');
  container.innerHTML = '';
  showScreen(0);
}

/* ================================================================
   第一关：云朵点击
   ================================================================ */
function handleCloudClick(cloud) {
  var id = cloud.getAttribute('data-id');

  if (id === 'secret') {
    // 正确！
    cloud.classList.add('correct-click');
    setFeedback(feedback1, '🎉 答对了！你找到了 secret 云朵！', 'success');
    setTimeout(function () {
      STATE.currentLevel = 2;
      saveProgress();
      showScreen(2);
    }, 800);
  } else {
    // 错误
    cloud.classList.add('wrong-click');
    setFeedback(feedback1, '❌ 这朵云不是 secret，再试试！', 'error');
    setTimeout(function () {
      cloud.classList.remove('wrong-click');
    }, 500);
  }
}

/* ================================================================
   第二关：CSS 密码检查
   ================================================================ */
function checkLevel2() {
  var answer = pass2Input.value.trim();
  if (answer === '蓝天白云') {
    setFeedback(feedback2, '✅ 正确！密码就是"蓝天白云"！', 'success');
    setTimeout(function () {
      STATE.currentLevel = 3;
      saveProgress();
      showScreen(3);
    }, 800);
  } else {
    setFeedback(feedback2, '❌ 密码不对，再查看 style.css 找找线索！', 'error');
  }
}

/* ================================================================
   第三关：JS 变量首字母密码
   ================================================================ */
function checkLevel3() {
  var answer = pass3Input.value.trim().toLowerCase();
  if (answer === 'fly') {
    setFeedback(feedback3, '✅ 太棒了！fortune → f, light → l, youth → y → "fly" ✈️', 'success');
    setTimeout(function () {
      STATE.currentLevel = 4;
      saveProgress();
      showScreen(4);
      startCelebration();
    }, 800);
  } else {
    setFeedback(feedback3, '❌ 密码不对，再看 script.js 中的变量首字母！', 'error');
  }
}

/* ================================================================
   宝藏页庆祝动画
   ================================================================ */
function startCelebration() {
  var container = document.getElementById('confetti-container');
  container.innerHTML = '';

  var colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43', '#00d2d3', '#f368e0'];
  var shapes = ['■', '●', '▲', '★', '♦'];

  for (var i = 0; i < 80; i++) {
    var piece = document.createElement('div');
    piece.className = 'confetti-piece';

    var color = colors[Math.floor(Math.random() * colors.length)];
    var left = Math.random() * 100;
    var size = 8 + Math.random() * 10;
    var duration = 2.5 + Math.random() * 3;
    var delay = Math.random() * 3;
    var shape = shapes[Math.floor(Math.random() * shapes.length)];
    var rotation = Math.random() * 360;

    piece.style.cssText =
      'left:' + left + '%;' +
      'width:' + size + 'px;' +
      'height:' + size + 'px;' +
      'background:' + color + ';' +
      'animation-duration:' + duration + 's;' +
      'animation-delay:' + delay + 's;' +
      'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px') + ';' +
      'transform:rotate(' + rotation + 'deg);' +
      'display:flex;align-items:center;justify-content:center;' +
      'font-size:' + (size * 0.7) + 'px;' +
      'color:' + color + ';';

    // 部分元素显示形状字符
    if (i % 3 === 0) {
      piece.textContent = shape;
      piece.style.background = 'transparent';
      piece.style.fontSize = (size * 1.2) + 'px';
    }

    container.appendChild(piece);
  }
}

/* ================================================================
   工具函数
   ================================================================ */
function setFeedback(el, msg, type) {
  if (!el) return;
  el.textContent = msg;
  el.className = 'feedback';
  if (type) el.classList.add(type);
}

/**
 * 如果你读到这里，恭喜你已经掌握了所有关卡的核心！
 * 记住：好奇心是最好的导航仪 🧭
 */
