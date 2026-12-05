/* Lucky Campus 冬令营课程 · 公共脚本
   - COURSE：五天全部 35 关课程表（来自 Figma 主表）
   - 时间轴跳转、点击/键盘 A 键揭晓答案、BOSS 战问答引擎
   - 通用互动实验室工具：checklist / judge / order / tabs / timer / copy */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var COURSE = [
    { d: 1, name: '认识 AI · 提示词', goal: '学会和智能体协作，做出第一个网页', slots: [
      { k: 'AM 09–12', t: '计算机基础', mods: [
        ['1-1', '开营 · 概念游乐场', 60, ['安顿学生，认识五天的课程和交付', '1–2 人一组：驾驶员和领航员', '学生自我介绍', '概念游乐场'], { href: 'lessons/1-1/' }]
      ] },
      { k: 'PM 14–17', t: '认识 AI / 提示词工程', mods: [
        ['1-2', 'ChatGPT 和 Codex', 35, ['聊天 AI 和智能体（Agent）差在哪？', '智能体怎样一步步把活干完？', '动手：用 DSH 让智能体做出第一个网页'], { href: 'lessons/1-2/' }],
        ['1-3', 'AI 使用与判断', 35, ['AI 为什么会说得很像真的，却是错的？', '什么事交给智能体，什么事必须自己判断？', '怎样用四把尺子检查 AI 的结果？'], { href: 'lessons/1-3/' }],
        ['1-4', '提示词架构', 45, ['为什么一句话的需求，智能体总做不对？', '一份好需求要交代哪五件事？', '什么叫「做到什么算完成」？', '大任务怎样拆成智能体一次能做完的小步？'], { href: 'lessons/1-4/' }],
        ['1-5', '查资料与核验答案', 25, ['AI 给的出处为什么要亲自打开看？', '两个答案不一样时听谁的？'], { href: 'lessons/1-5/' }],
        ['1-6', '多模态与 AI 生图', 40, ['什么叫多模态，AI 能看、能画、能听什么？', '生图提示词要写清哪几件事？', '怎样让同一个角色在多张图里长得一样？'], { href: 'lessons/1-6/' }]
      ] },
      { k: 'EVE 19–21', t: '审美积累', mods: [
        ['1-7', '把想法变成项目', 50, ['怎样从身边找到值得做的题目？', '谁会在什么时候用它？', '第一个版本只留哪一件事？', '怎样让 AI 扮演产品经理/用户来挑刺？'], { href: 'lessons/1-7/' }],
        ['1-8', '打字游戏', 30, ['打字游戏 30 分钟（英文高频词 / 拼音 / 编程符号）'], { href: 'lessons/1-8/' }],
        ['1-9', '界面审美', 40, ['一个界面好看，好在哪里？', '动手：收集 5 张喜欢的界面，写下喜欢的理由'], { href: 'lessons/1-9/' }]
      ] }
    ] },
    { d: 2, name: '仓库 · 公开网址', goal: '学会存档，把作品变成谁都能打开的网址', slots: [
      { k: 'AM 09–12', t: 'Git / Gitee / 魔搭社区', mods: [
        ['2-1', '创建仓库', 35, ['Git、Gitee 和魔搭社区各负责什么？', '为什么要把项目放进云端仓库？', '动手：让智能体建好仓库，上传第一个文件'], { href: 'lessons/2-1/' }],
        ['2-2', '保存版本与恢复', 35, ['什么是一次「存档」？什么时候该存？', '智能体改坏了，怎样回到上一个存档？', '动手：故意改坏，再救回来'], { href: 'lessons/2-2/' }],
        ['2-3', 'Gitee / URL 部署', 40, ['为什么自己电脑上的网页别人打不开？', '什么是部署？是在做什么？', '动手：让智能体发布网址，用手机打开检查'], { href: 'lessons/2-3/' }],
        ['2-4', '立项：写 README', 70, ['什么是立项？为什么写好 README 就是立项？', 'README 要写什么？', '怎样在 README 里写下对产品未来的想法？', '动手：让智能体起草 README，自己检查后存档'], { href: 'lessons/2-4/' }]
      ] },
      { k: 'PM 14–17', t: '公开网址', mods: [
        ['2-R', '户外活动', 60, ['14:00–15:00'], { kind: 'rest' }],
        ['2-5', '认识域名和网页', 45, ['网址的哪一部分告诉你去哪里？', '网页、网站和浏览器有什么区别？', '一个网站由哪几块组成？'], { href: 'lessons/2-5/' }],
        ['2-6', '产品 UI/UX', 45, ['UI 和 UX 是什么？各在问什么？', '点击之前和之后要告诉用户什么？', '动手：画出用户流程，让同学试用'], { href: 'lessons/2-6/' }],
        ['2-7', '学生分享', 30, ['2 分钟讲清：做了什么、为什么、下一步'], { kind: 'share', href: 'lessons/2-7/' }]
      ] },
      { k: 'EVE 19–21', t: '审美积累 · 上架交付', mods: [
        ['2-8', '网页审美', 30, ['好看的网页有哪些共同点？', '怎样把喜欢的风格写成智能体能照做的规范？'], { href: 'lessons/2-8/' }],
        ['2-9', '电影课', 90, ['观影：留意镜头、配色和节奏', '电影里哪个手法能借到自己的作品里？'], { href: 'lessons/2-9/' }],
        ['2-X', '我们的任务：上架交付', 60, ['App Store：全世界的 iPhone 从这里下载 App', '4399：打开网页就能玩的小游戏平台', '官网：一个链接，谁都能打开'], { href: 'lessons/2-X/' }]
      ] }
    ] },
    { d: 3, name: '3D 建模与打印', goal: '把屏幕里的东西拿到手上', slots: [
      { k: 'AM 09–12', t: '3D 建模工程 / 提示词', mods: [
        ['3-1', '认识 3D 建模', 35, ['3D 模型是由什么组成的？', 'AI 生成、手工建模、AI 生成再手工修，各适合什么？', '动手：用图片或文字让 AI 生成一个 3D 模型'], { href: 'lessons/3-1/' }],
        ['3-2', '认识 3D 打印 & 耗材', 35, ['打印机怎样把模型变成物体？', '耗材是什么，PLA 有什么特点？', '什么形状容易打，什么形状打不出来？'], { href: 'lessons/3-2/' }],
        ['3-3', '认识 Bambu Studio', 35, ['Bambu Studio 在哪一步出场？', '朝向和支撑会改变什么？', '怎样读切片预览和预估时长？'], { href: 'lessons/3-3/' }],
        ['3-4', '认识 Blender', 45, ['屏幕上的前后、左右、上下怎么算？', '怎样移动、旋转、缩放模型？', '动手：给 AI 生成的模型加底座并导出'], { href: 'lessons/3-4/' }],
        ['3-5', '3D 建模最优解', 30, ['要快、要准、要好，分别选哪条路线？', '发给 AI 的建模要求该写什么？'], { href: 'lessons/3-5/' }]
      ] },
      { k: 'PM 14–17', t: '3D 建模', mods: [
        ['3-R', '户外活动', 60, ['14:00–15:00'], { kind: 'rest' }],
        ['3-6', '学生自建模', 120, ['今天想打印一个什么小物件？', '动手：建模并修好模型', '通过切片检查，进入打印队列'], { href: 'lessons/3-6/' }]
      ] },
      { k: 'EVE 19–21', t: '打印', mods: [
        ['3-7', '打印与排错', 90, ['打印前要检查哪些地方？', '打印失败了，从哪些现象找原因？', '动手：排队打印，等待时整理过程照片'], { href: 'lessons/3-7/' }],
        ['3-8', '学生分享', 30, ['用了什么路线、踩了什么坑、怎么解决的？'], { kind: 'share', href: 'lessons/3-8/' }]
      ] }
    ] },
    { d: 4, name: '复盘 · 迭代', goal: '让别人来用，把作品改到 v1.0', slots: [
      { k: 'AM 09–12', t: '学生讨论', mods: [
        ['4-1', '学习复盘 · 可复用资产', 120, ['什么是可复用资产？', '动手：整理提示词模板、README、风格卡', '这四天做对了什么、踩了什么坑？'], { href: 'lessons/4-1/' }],
        ['4-2', '互相试用与反馈', 60, ['怎样试用别人的作品，给出有用的反馈？', '收到的反馈怎样排成「先改什么」？'], { href: 'lessons/4-2/' }]
      ] },
      { k: 'PM 14–17', t: '项目迭代与演讲准备', mods: [
        ['4-R', '户外活动', 60, ['14:00–15:00'], { kind: 'rest' }],
        ['4-3', '项目迭代', 120, ['为什么一次只让智能体改一处？', '出错时要告诉智能体哪三件事？', '动手：按清单迭代，每改一处就存档', '讲稿先写个开头'], { href: 'lessons/4-3/' }]
      ] },
      { k: 'EVE 19–21', t: '审美积累', mods: [
        ['4-4', '不用想就会用', 120, ['观影或赏析：好产品怎样做到「不用想就会用」？', '找出自己作品最后要打磨的一处'], { href: 'lessons/4-4/' }]
      ] }
    ] },
    { d: 5, name: 'Demo Day', goal: '站上台，讲清楚自己做了什么', final: true, slots: [
      { k: 'AM 09–11', t: '最后冲刺 · 11:00 前提交', mods: [
        ['5-1', '讲稿与演示', 60, ['作品讲解怎样开头、展开、收尾？', '怎样讲清自己、同伴和 AI 各做了什么？', '动手：写讲稿，录一段演示视频备份'], { href: 'lessons/5-1/' }],
        ['5-2', '整理作品集', 60, ['作品集要放哪些东西？', '动手：整理并提交，检查链接都能打开'], { href: 'lessons/5-2/' }]
      ] },
      { k: 'PM', t: 'Demo Day · 结营', mods: [
        ['5-3', 'Demo Day', 90, ['评分时看哪几个方面？', '可复用资产为什么也算分？'], { kind: 'boss', href: 'lessons/5-3/' }],
        ['5-4', '结营仪式', 30, ['颁发结营证书'], { kind: 'share', href: 'lessons/5-4/' }]
      ] }
    ] }
  ];

  /* ---------- 时间轴跳转 ---------- */
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (!g) return;
    var t = document.getElementById(g.dataset.go);
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }
  });

  function done(id) {
    $$('[data-go="' + id + '"]').forEach(function (b) { b.classList.add('is-done'); });
    var all = $$('.hp button'), n = all.filter(function (b) { return b.classList.contains('is-done'); }).length;
    var c = $('[data-count]'); if (c) c.textContent = n + ' / ' + all.length;
  }

  /* ---------- 揭晓答案：点击或按键盘 A 键 ---------- */
  function revealBtn(b) {
    if (!b || b.hidden) return;
    var body = b.nextElementSibling;
    if (body) { body.hidden = false; body.classList.add('is-in'); }
    b.hidden = true;
    var host = b.closest('[id]'); if (host) done(host.id);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-reveal]');
    if (b) revealBtn(b);
  });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key !== 'a' && e.key !== 'A') return;
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var btns = $$('[data-reveal]').filter(function (b) { return !b.hidden; });
    if (!btns.length) return;
    var vh = window.innerHeight || 800, mid = vh * 0.5;
    var visible = btns.filter(function (b) { var r = b.getBoundingClientRect(); return r.bottom > 40 && r.top < vh - 40; });
    var pool = visible.length ? visible : btns;
    pool.sort(function (x, y) { return Math.abs(x.getBoundingClientRect().top - mid) - Math.abs(y.getBoundingClientRect().top - mid); });
    e.preventDefault();
    revealBtn(pool[0]);
    var dlg = pool[0].closest('.dialog');
    if (dlg) dlg.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
  });

  /* ---------- 复制文本 ---------- */
  function copy(text, btn) {
    var ok = function () { if (!btn) return; var t = btn.textContent; btn.textContent = '已复制 ✓'; setTimeout(function () { btn.textContent = t; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, ok); else ok();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy-for]');
    if (!b) return;
    var t = document.getElementById(b.dataset.copyFor);
    if (t) copy(t.textContent, b);
  });

  /* ---------- 通用组件 1：可勾选实操清单 ---------- */
  function checklist(el, items, doneText) {
    if (!el) return;
    el.innerHTML = '<div class="cl-list">' + items.map(function (it, i) {
      var title = Array.isArray(it) ? it[0] : it, sub = Array.isArray(it) ? it[1] : '';
      return '<button type="button" class="cl-item" data-ci="' + i + '" aria-pressed="false"><i></i><span>' + title + (sub ? '<small>' + sub + '</small>' : '') + '</span></button>';
    }).join('') + '</div><p class="vd" data-cl-vd role="status">完成一项就打一个勾：0 / ' + items.length + '</p>';
    $$('.cl-item', el).forEach(function (b) {
      b.onclick = function () {
        var on = b.getAttribute('aria-pressed') === 'true';
        b.setAttribute('aria-pressed', !on);
        $('i', b).textContent = !on ? '✓' : '';
        var n = $$('.cl-item[aria-pressed="true"]', el).length, v = $('[data-cl-vd]', el);
        v.dataset.state = n === items.length ? 'ok' : '';
        v.textContent = n === items.length ? (doneText || '全部完成！可以进入下一步。') : '已完成 ' + n + ' / ' + items.length + ' 项。';
      };
    });
  }

  /* ---------- 通用组件 2：逐条判断训练 ---------- */
  function judge(el, items, labels) {
    if (!el) return;
    var L = labels || ['对 / 可以', '错 / 不行'], ans = 0, okN = 0;
    el.innerHTML = '<div class="jg-list">' + items.map(function (c, i) {
      return '<div class="jg-item" data-ji="' + i + '"><p>' + c[0] + '</p><div class="row">' +
        '<button type="button" class="chip-btn" data-a="1">' + L[0] + '</button>' +
        '<button type="button" class="chip-btn" data-a="0">' + L[1] + '</button></div><p class="jg-fb" hidden></p></div>';
    }).join('') + '</div><p class="vd" data-jg-vd role="status">逐条判断，看看你的直觉准不准。</p>';
    $$('.jg-item', el).forEach(function (row) {
      var c = items[+row.dataset.ji];
      $$('button', row).forEach(function (b) {
        b.onclick = function () {
          if (row.dataset.done) return;
          row.dataset.done = 1; ans++;
          var ok = +b.dataset.a === c[1]; if (ok) okN++;
          b.setAttribute('aria-pressed', 'true');
          $$('button', row).forEach(function (x) { x.disabled = true; });
          row.classList.add(ok ? 'ok' : 'bad');
          var fb = $('.jg-fb', row); fb.hidden = false; fb.innerHTML = c[2];
          var v = $('[data-jg-vd]', el);
          v.dataset.state = ans === items.length ? 'ok' : '';
          v.innerHTML = ans === items.length ? '全部判完！答对 <b>' + okN + ' / ' + items.length + '</b> 条。' : '已判断 ' + ans + ' / ' + items.length + ' 条。';
        };
      });
    });
  }

  /* ---------- 通用组件 3：步骤排序 ---------- */
  function order(el, steps, okMsg) {
    if (!el) return;
    function draw() {
      var idx = steps.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; }), cur = [];
      el.innerHTML = '<div class="ord-list">' + idx.map(function (i) {
        return '<button type="button" class="ord-btn" data-oi="' + i + '"><b>?</b><span>' + steps[i] + '</span></button>';
      }).join('') + '</div><div class="row" style="margin-top:10px"><button type="button" class="btn btn--ghost" data-ord-rst>↺ 打乱重排</button></div>' +
        '<p class="vd" data-ord-vd role="status">按正确先后顺序，从第 1 步开始依次点击。</p>';
      $$('.ord-btn', el).forEach(function (b) {
        b.onclick = function () {
          var i = +b.dataset.oi, v = $('[data-ord-vd]', el);
          if (i !== cur.length) {
            b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
            v.dataset.state = 'bad'; v.textContent = '顺序不对哦！再想想第 ' + (cur.length + 1) + ' 步应该先做什么。';
            return;
          }
          cur.push(i); b.disabled = true; b.classList.add('is-in'); $('b', b).textContent = cur.length;
          v.dataset.state = 'ok';
          v.textContent = cur.length === steps.length ? (okMsg || '全部排对！这就是最稳的工作顺序。') : '对！第 ' + cur.length + ' 步搞定，找下一步。';
        };
      });
      $('[data-ord-rst]', el).onclick = draw;
    }
    draw();
  }

  /* ---------- 通用组件 4：标签页切换 ---------- */
  function tabs(el, items) {
    if (!el) return;
    el.innerHTML = '<div class="tb-wrap"><div class="row" data-tb-btns>' + items.map(function (it, i) {
      return '<button type="button" class="chip-btn" data-ti="' + i + '" aria-pressed="' + (i === 0) + '">' + it[0] + '</button>';
    }).join('') + '</div><div class="tb-body" data-tb-body></div></div>';
    function show(i) {
      $$('[data-tb-btns] button', el).forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); });
      $('[data-tb-body]', el).innerHTML = items[i][1];
    }
    $$('[data-tb-btns] button', el).forEach(function (b) { b.onclick = function () { show(+b.dataset.ti); }; });
    show(0);
  }

  /* ---------- 通用组件 5：课堂倒计时器 ---------- */
  function timer(el, secs, label) {
    if (!el) return;
    var left = secs, id = null;
    function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
    el.innerHTML = '<div class="tm-box"><span class="tm-num" data-tm-n>' + fmt(secs) + '</span>' +
      '<div class="row"><button type="button" class="btn" data-tm-go>▶ 开始' + (label || '计时') + '</button>' +
      '<button type="button" class="btn btn--ghost" data-tm-rst>↺ 重置</button></div></div>';
    var n = $('[data-tm-n]', el), go = $('[data-tm-go]', el);
    go.onclick = function () {
      if (id) { clearInterval(id); id = null; go.textContent = '▶ 继续'; return; }
      if (left <= 0) left = secs;
      go.textContent = '⏸ 暂停';
      id = setInterval(function () {
        left--; n.textContent = fmt(Math.max(0, left));
        if (left <= 0) { clearInterval(id); id = null; go.textContent = '▶ 再来一次'; n.style.color = 'var(--coral)'; }
      }, 1000);
    };
    $('[data-tm-rst]', el).onclick = function () { clearInterval(id); id = null; left = secs; n.textContent = fmt(secs); n.style.color = ''; go.textContent = '▶ 开始' + (label || '计时'); };
  }

  /* ---------- BOSS 战问答 ---------- */
  function quiz(el, cfg) {
    if (!el) return;
    var deck, i, score, log;
    function shuffle(a) { var b = a.slice(); for (var x = b.length - 1; x > 0; x--) { var j = Math.floor(Math.random() * (x + 1)); var t = b[x]; b[x] = b[j]; b[j] = t; } return b; }
    function start() { deck = shuffle(cfg.cards); i = 0; score = 0; log = []; draw(); }
    function head() {
      return '<div class="qz-head"><div><p class="qz-k">' + (cfg.kicker || 'BOSS BATTLE') + '</p><h2>' + cfg.title + '</h2><p class="qz-sub">' + cfg.sub + '</p></div>' +
        '<p class="qz-score"><span>' + Math.min(i + 1, deck.length) + ' / ' + deck.length + '</span><span>得分 ' + score + '</span></p></div>';
    }
    function prog() {
      return '<div class="qz-prog" aria-hidden="true">' + deck.map(function (c, k) {
        return '<i class="' + (k < log.length ? (log[k] ? 'y' : 'n') : k === i ? 'c' : '') + '"></i>';
      }).join('') + '</div>';
    }
    function draw() {
      if (i >= deck.length) return end();
      var c = deck[i];
      el.innerHTML = head() + prog() +
        '<div class="qz-card"><p class="qz-ask">' + (c.ask || cfg.ask) + '</p><p class="qz-q">' + c.q + '</p>' +
        '<div class="qz-opts">' + (c.opts || cfg.opts).map(function (o) { return '<button type="button" class="qz-opt" data-k="' + o.k + '">' + o.t + '</button>'; }).join('') + '</div></div>' +
        '<p class="qz-fb" role="status"></p><button type="button" class="qz-next" hidden>下一题</button>';
      $$('.qz-opt', el).forEach(function (b) { b.onclick = function () { pick(b, c); }; });
    }
    function pick(b, c) {
      var opts = c.opts || cfg.opts, ok = b.dataset.k === c.a;
      if (ok) score++; log.push(ok);
      $$('.qz-opt', el).forEach(function (x) { x.disabled = true; if (x.dataset.k === c.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      var f = $('.qz-fb', el); f.dataset.state = ok ? 'ok' : 'bad';
      f.textContent = (ok ? '答对了！' : '差一点！答案是「' + opts.filter(function (o) { return o.k === c.a; })[0].t + '」。') + c.why;
      i++;
      $('.qz-score', el).innerHTML = '<span>' + i + ' / ' + deck.length + '</span><span>得分 ' + score + '</span>';
      $('.qz-prog', el).outerHTML = prog();
      var n = $('.qz-next', el); n.hidden = false; n.textContent = i >= deck.length ? '看成绩' : '下一题'; n.onclick = draw; n.focus();
    }
    function end() {
      var r = score / deck.length, st = r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1;
      el.innerHTML = head() + '<div class="qz-end"><p class="qz-stars" aria-label="' + st + ' 颗星">' + '★★★'.slice(0, st) + '☆☆☆'.slice(0, 3 - st) + '</p>' +
        '<p class="qz-q">' + cfg.badge[st - 1] + '</p><p class="qz-ask">答对 ' + score + ' / ' + deck.length + ' 题</p>' +
        '<button type="button" class="qz-next">再打一次</button></div>';
      $('.qz-next', el).onclick = start;
      if (cfg.id) done(cfg.id);
    }
    start();
  }

  window.LC = { $: $, $$: $$, calm: calm, esc: esc, COURSE: COURSE, quiz: quiz, done: done, copy: copy, checklist: checklist, judge: judge, order: order, tabs: tabs, timer: timer };
})();
