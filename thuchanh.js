(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const LV = ['Dễ', 'Trung bình', 'Khó'];
  const GV_PASS = 'gv123';
  const TPL = 'function solve(input) {\n  // input: chuỗi dữ liệu đầu vào (ví dụ "3 5")\n  // return: chuỗi kết quả cần in ra\n  return "";\n}';
  const T = (i, o) => ({ in: i, out: o });

  const SEED = [
    { id: 1, title: 'Tổng hai số', lv: 0, desc: 'Cho hai số nguyên a, b (cách nhau một khoảng trắng). In ra a + b.', tests: [T('1 2','3'), T('5 7','12'), T('-3 3','0'), T('10 20','30'), T('100 250','350')] },
    { id: 2, title: 'Số chẵn hay lẻ', lv: 0, desc: 'Cho số nguyên n. In "Chan" nếu n chẵn, ngược lại in "Le".', tests: [T('4','Chan'), T('7','Le'), T('0','Chan'), T('15','Le'), T('100','Chan')] },
    { id: 3, title: 'Số nguyên tố', lv: 1, desc: 'Cho số nguyên n. In "YES" nếu n là số nguyên tố, ngược lại in "NO".', tests: [T('2','YES'), T('9','NO'), T('17','YES'), T('1','NO'), T('97','YES')] },
    { id: 4, title: 'Giai thừa', lv: 1, desc: 'Cho n (0 ≤ n ≤ 12). In ra n!.', tests: [T('0','1'), T('3','6'), T('5','120'), T('7','5040'), T('10','3628800')] },
    { id: 5, title: 'Đảo ngược chuỗi', lv: 2, desc: 'Cho một chuỗi. In ra chuỗi đảo ngược.', tests: [T('hello','olleh'), T('java','avaj'), T('a','a'), T('12345','54321'), T('Xin chao','oahc niX')] },
    { id: 6, title: 'Số Fibonacci thứ n', lv: 2, desc: 'Cho n ≥ 1. In ra số Fibonacci thứ n (F1 = F2 = 1).', tests: [T('1','1'), T('2','1'), T('5','5'), T('10','55'), T('20','6765')] }
  ];

  let ex = load('java_exercises', null);
  if (!ex || !ex.length) { ex = SEED; save('java_exercises', ex); }
  let cfg = load('java_config', null);
  if (!cfg) { cfg = { kiemtra: ex.map(e => e.id), thi: ex.map(e => e.id) }; save('java_config', cfg); }

  const S = {
    tab: 'kiemtra', role: sessionStorage.getItem('role') || 'sv', gv: sessionStorage.getItem('gv') === '1',
    name: sessionStorage.getItem('name') || '', sid: sessionStorage.getItem('sid') || '',
    started: { kiemtra: false, thi: false }, pick: { kiemtra: [], thi: [] }, codes: {}, result: {}
  };
  const TABS = [['create', '📝 Tạo bài tập', 'gv'], ['kiemtra', '✅ Kiểm tra', 'sv'], ['thi', '🏆 Thi', 'sv'], ['cham', '📊 Chấm điểm trực tiếp', 'gv']];
  const byId = id => ex.find(e => e.id === id);
  const lvTag = e => `<span class="lv l${e.lv}">${LV[e.lv]}</span>`;

  /* ---------- Chấm điểm ---------- */
  function runTests(e, code) {
    let fn;
    try { fn = new Function('"use strict";\n' + code + '\n;return typeof solve === "function" ? solve : null;')(); }
    catch (err) { return { err: 'Lỗi cú pháp: ' + err.message }; }
    if (!fn) return { err: 'Chưa khai báo hàm solve(input).' };
    const rows = e.tests.map(t => {
      let out;
      try { out = String(fn(String(t.in).replace(/\\n/g, '\n'))); } catch (err) { out = 'Lỗi: ' + err.message; }
      return { ok: out.trim() === String(t.out).trim(), inp: t.in, out };
    });
    return { rows, score: rows.filter(r => r.ok).length * 2, max: rows.length * 2 };
  }

  /* ---------- Khung chính ---------- */
  function render() {
    $('#app').innerHTML = `
      <div class="rolebar"><b>Vai trò:</b>
        <button class="chip ${S.role === 'sv' ? 'on' : ''}" data-act="role" data-v="sv">🎓 Sinh viên</button>
        <button class="chip ${S.role === 'gv' ? 'on' : ''}" data-act="role" data-v="gv">👨‍🏫 Giáo viên</button></div>
      <div class="tabs">${TABS.map(t => `<button class="tab ${S.tab === t[0] ? 'on' : ''}" data-act="tab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="panel" id="panel"></div>`;
    renderPanel();
  }

  function renderPanel() {
    const t = TABS.find(x => x[0] === S.tab);
    let h;
    if (t[2] === 'gv' && S.role !== 'gv') h = `<div class="lock"><h3>🔒 Chức năng dành cho Giáo viên</h3><p>Hãy chọn vai trò Giáo viên ở phía trên.</p></div>`;
    else if (t[2] === 'gv' && !S.gv) h = `<div class="lock"><h3>🔐 Đăng nhập Giáo viên</h3><div style="max-width:300px;margin:auto"><input type="password" id="f-pw" placeholder="Mật khẩu"><br><br><button class="btn" data-act="login">Đăng nhập</button><div class="msg" id="msg"></div><p style="color:var(--muted);font-size:.85rem;margin-top:10px">Mật khẩu demo: ${GV_PASS}</p></div></div>`;
    else if (t[2] === 'sv' && S.role !== 'sv') h = `<div class="lock"><h3>🎓 Chức năng dành cho Sinh viên</h3><p>Hãy chọn vai trò Sinh viên ở phía trên để làm bài.</p></div>`;
    else h = S.tab === 'create' ? createPanel() : S.tab === 'cham' ? chamPanel() : examPanel(S.tab);
    $('#panel').innerHTML = h;
  }

  /* ---------- Giáo viên: tạo bài tập ---------- */
  function createPanel() {
    let rows = '';
    for (let i = 1; i <= 5; i++) rows += `<b>${i}</b><input id="ti${i}" placeholder="Đầu vào test ${i} (xuống dòng: \\n)"><input id="to${i}" placeholder="Đầu ra mong đợi">`;
    return `<h3>Tạo bài tập mới (đề bài + bộ test)</h3>
      <div class="form-grid"><div><label>Tên bài tập</label><input id="c-title"></div>
      <div><label>Mức độ</label><select id="c-lv">${LV.map((l, i) => `<option value="${i}">${l}</option>`).join('')}</select></div></div>
      <label>Đề bài</label><textarea id="c-desc" rows="3"></textarea>
      <label>Bộ test (mỗi bộ đúng = 2 điểm, thường có 5 bộ)</label><div class="tests">${rows}</div><br>
      <button class="btn" data-act="addex">Lưu bài tập</button><div class="msg" id="msg"></div>
      <h3 style="margin-top:26px">Danh sách bài tập (${ex.length})</h3><div class="tblwrap"><table>
      <tr><th>#</th><th>Tên bài</th><th>Mức</th><th>Số test</th><th></th></tr>
      ${ex.map(e => `<tr><td>${e.id}</td><td>${esc(e.title)}</td><td>${lvTag(e)}</td><td>${e.tests.length}</td><td><button class="btn sm danger" data-act="delex" data-id="${e.id}">Xóa</button></td></tr>`).join('')}</table></div>`;
  }

  /* ---------- Giáo viên: chấm điểm trực tiếp ---------- */
  function resultsHtml() {
    const res = load('java_results', []);
    if (!res.length) return '<p class="empty">Chưa có bài nộp nào.</p>';
    return `<div class="tblwrap"><table><tr><th>Thời gian</th><th>Họ tên</th><th>MSSV</th><th>Phần</th><th>Chi tiết</th><th>Điểm</th></tr>` +
      res.slice().reverse().map(r => `<tr><td>${esc(r.t)}</td><td>${esc(r.name)}</td><td>${esc(r.sid)}</td><td>${r.part === 'thi' ? 'Thi' : 'Kiểm tra'}</td>
      <td>${r.items.map(i => `${esc(i.title)}: ${i.score}/${i.max}`).join('<br>')}</td><td><b>${r.total}</b>/10</td></tr>`).join('') + '</table></div>';
  }
  function chamPanel() {
    const box = part => ex.map(e => `<label><input type="checkbox" data-cfg="${part}" value="${e.id}" ${cfg[part].includes(e.id) ? 'checked' : ''}> ${lvTag(e)} ${esc(e.title)}</label>`).join('');
    return `<h3>Chọn đề giao cho sinh viên</h3>
      <div class="cfg"><div><b>✅ Đề Kiểm tra</b> (SV chọn 1 bài)${box('kiemtra')}</div><div><b>🏆 Đề Thi</b> (SV chọn 2–3 bài)${box('thi')}</div></div>
      <button class="btn" data-act="savecfg">Giao đề</button><span class="msg ok" id="msg"></span>
      <h3 style="margin-top:26px">Kết quả chấm điểm trực tiếp</h3><div id="resBox">${resultsHtml()}</div><br>
      <button class="btn sm danger" data-act="clearres">Xóa toàn bộ kết quả</button>`;
  }

  /* ---------- Sinh viên: Kiểm tra / Thi ---------- */
  function examPanel(part) {
    const nm = part === 'thi' ? 'Thi' : 'Kiểm tra';
    if (!S.started[part]) return `<h3>${nm} – Thông tin sinh viên</h3><div class="form-grid">
      <div><label>Họ tên</label><input id="f-name" value="${esc(S.name)}"></div><div><label>Mã SV</label><input id="f-sid" value="${esc(S.sid)}"></div></div>
      <button class="btn" data-act="start" data-part="${part}">Bắt đầu ${nm}</button><div class="msg" id="msg"></div>`;
    const list = cfg[part].map(byId).filter(Boolean);
    if (!list.length) return '<p class="empty">Giáo viên chưa giao đề cho phần này.</p>';
    const multi = part === 'thi', picked = S.pick[part];
    let h = `<p>👤 <b>${esc(S.name)}</b> – MSSV <b>${esc(S.sid)}</b></p><h3>${nm}: chọn ${multi ? '2 đến 3 bài tập' : '1 bài tập'}</h3><div class="pick">` +
      list.map(e => `<label class="pickitem"><input type="${multi ? 'checkbox' : 'radio'}" name="p-${part}" data-act="pick" data-part="${part}" value="${e.id}" ${picked.includes(e.id) ? 'checked' : ''}> ${lvTag(e)} ${esc(e.title)}</label>`).join('') + '</div>';
    picked.forEach(id => {
      const e = byId(id); if (!e) return;
      h += `<div class="exbox"><h4>${lvTag(e)} ${esc(e.title)}</h4><p>${esc(e.desc)}</p><textarea class="code" spellcheck="false" data-code="${e.id}">${esc(S.codes[e.id] ?? TPL)}</textarea></div>`;
    });
    if (picked.length) h += `<button class="btn" data-act="submit" data-part="${part}">📤 Nộp bài</button>`;
    return h + `<div class="msg" id="msg"></div><div id="out">${S.result[part] || ''}</div>`;
  }

  function submit(part) {
    const picked = S.pick[part].map(byId).filter(Boolean);
    if (part === 'thi' && (picked.length < 2 || picked.length > 3)) return say('Phần Thi cần chọn 2 đến 3 bài tập.');
    if (!picked.length) return say('Hãy chọn bài tập.');
    let html = '', items = [], sum = 0;
    picked.forEach(e => {
      const r = runTests(e, S.codes[e.id] ?? TPL);
      if (r.err) { items.push({ title: e.title, score: 0, max: e.tests.length * 2 }); html += `<div class="exbox"><h4>${esc(e.title)}</h4><p class="t-no">${esc(r.err)}</p></div>`; return; }
      items.push({ title: e.title, score: r.score, max: r.max }); sum += r.score / r.max * 10;
      html += `<div class="exbox"><h4>${esc(e.title)}</h4><div class="score">${r.score}/${r.max} điểm</div>` +
        r.rows.map((x, i) => `<div class="${x.ok ? 't-ok' : 't-no'}">${x.ok ? '✔' : '✘'} Test ${i + 1}: đầu vào <code>${esc(x.inp)}</code>${x.ok ? '' : ' → kết quả của bạn: <code>' + esc(x.out) + '</code>'}</div>`).join('') + '</div>';
    });
    const total = +(sum / picked.length).toFixed(1);
    html = `<h3>🎉 Kết quả: ${total}/10 điểm</h3>` + html;
    S.result[part] = html;
    const res = load('java_results', []);
    res.push({ t: new Date().toLocaleString('vi-VN'), name: S.name, sid: S.sid, part, items, total });
    save('java_results', res);
    renderPanel();
    $('#out').scrollIntoView({ behavior: 'smooth' });
  }

  function say(m, ok) { const el = $('#msg'); if (el) { el.textContent = m; el.className = 'msg' + (ok ? ' ok' : ''); } }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'role') { S.role = b.dataset.v; sessionStorage.setItem('role', S.role); S.tab = S.role === 'gv' ? 'create' : 'kiemtra'; render(); }
    else if (a === 'tab') { S.tab = b.dataset.v; render(); }
    else if (a === 'login') { if ($('#f-pw').value === GV_PASS) { S.gv = true; sessionStorage.setItem('gv', '1'); renderPanel(); } else say('Sai mật khẩu!'); }
    else if (a === 'start') {
      const n = $('#f-name').value.trim(), s = $('#f-sid').value.trim();
      if (!n || !s) return say('Vui lòng nhập Họ tên và Mã SV.');
      S.name = n; S.sid = s; sessionStorage.setItem('name', n); sessionStorage.setItem('sid', s);
      S.started[b.dataset.part] = true; renderPanel();
    }
    else if (a === 'pick') {
      const part = b.dataset.part, id = Number(b.value);
      if (part === 'kiemtra') S.pick.kiemtra = [id];
      else if (b.checked) { if (S.pick.thi.length >= 3) { b.checked = false; return say('Chỉ được chọn tối đa 3 bài tập.'); } S.pick.thi.push(id); }
      else S.pick.thi = S.pick.thi.filter(x => x !== id);
      S.result[part] = ''; renderPanel();
    }
    else if (a === 'submit') submit(b.dataset.part);
    else if (a === 'addex') {
      const title = $('#c-title').value.trim(), desc = $('#c-desc').value.trim(), tests = [];
      for (let i = 1; i <= 5; i++) { const o = $('#to' + i).value; if (o.trim() !== '') tests.push(T($('#ti' + i).value, o)); }
      if (!title || !desc || !tests.length) return say('Cần nhập tên, đề bài và ít nhất 1 bộ test hoàn chỉnh.');
      ex.push({ id: Math.max(0, ...ex.map(x => x.id)) + 1, title, desc, lv: Number($('#c-lv').value), tests });
      save('java_exercises', ex); renderPanel(); say('Đã lưu bài tập!', true);
    }
    else if (a === 'delex') {
      const id = Number(b.dataset.id); ex = ex.filter(x => x.id !== id);
      cfg.kiemtra = cfg.kiemtra.filter(x => x !== id); cfg.thi = cfg.thi.filter(x => x !== id);
      save('java_exercises', ex); save('java_config', cfg); renderPanel();
    }
    else if (a === 'savecfg') {
      ['kiemtra', 'thi'].forEach(p => cfg[p] = [...document.querySelectorAll(`[data-cfg="${p}"]:checked`)].map(x => Number(x.value)));
      save('java_config', cfg); say('Đã giao đề cho sinh viên!', true);
    }
    else if (a === 'clearres') { if (confirm('Xóa toàn bộ kết quả?')) { save('java_results', []); renderPanel(); } }
  });
  document.addEventListener('input', e => { const c = e.target.dataset && e.target.dataset.code; if (c) S.codes[c] = e.target.value; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab' && e.target.classList && e.target.classList.contains('code')) {
      e.preventDefault(); const t = e.target, p = t.selectionStart;
      t.value = t.value.slice(0, p) + '  ' + t.value.slice(t.selectionEnd); t.selectionStart = t.selectionEnd = p + 2;
    }
  });
  setInterval(() => { if (S.tab === 'cham' && S.gv && $('#resBox')) $('#resBox').innerHTML = resultsHtml(); }, 3000);
  render();
})();