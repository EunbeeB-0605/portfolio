// 포트폴리오 관리자 페이지
// data/data.js(window.PORTFOLIO)를 읽어 편집하고, 올린 파일과 함께 한 번에 저장합니다.
// 저장 위치: GitHub 저장소(실제 사이트) 또는 내 PC 폴더(크롬에서 사이트 폴더를 직접 고침)
(() => {
  'use strict';

  const DATA_PATH = 'data/data.js';
  const UPLOAD_DIR = 'assets/uploads';
  const MAX_MB = 95;   // GitHub 은 100MB 넘는 파일을 받지 않음
  const WARN_MB = 25;  // 이보다 크면 사이트가 느려질 수 있음
  const GH_KEY = 'pf-admin-github';

  let backend = null;  // { kind, label, load(), save(files, message, onStep) }
  let data = null;
  let dirty = false;
  let saving = false;
  let view = 'profile';
  let editing = null;          // 편집 중인 프로젝트 id
  let filterTab = null;        // 프로젝트 목록 탭 필터
  const pending = new Map();   // 저장 전 올린 파일: 경로 → File
  const previews = new Map();  // 경로 → 미리보기 URL (저장 뒤에도 이번 세션 동안 유지)

  // ── 공통 도우미 ──
  const $ = id => document.getElementById(id);
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'value') n.value = v;
      else if (k === 'checked') n.checked = !!v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c);
    return n;
  }
  function toast(msg, type) {
    const t = el('div', { class: 'toast' + (type ? ' ' + type : ''), text: msg });
    $('toasts').append(t);
    setTimeout(() => t.remove(), type === 'error' ? 6000 : 3200);
  }
  const resolve = src => previews.get(src) || src;
  const isVideo = src => /\.(mp4|webm)(\?|$)/i.test(src || '');
  function mediaEl(src) {
    if (!src) return null;
    if (isVideo(src)) { const v = el('video', { src: resolve(src), autoplay: true, loop: true, playsinline: true }); v.muted = true; return v; }
    return el('img', { src: resolve(src), alt: '' });
  }
  const fileName = path => (path || '').split('/').pop();
  const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  function kindOf(name) {
    if (/\.(mp4|webm)$/i.test(name)) return 'video';
    if (/\.bpt$/i.test(name)) return 'beyound';
    if (/\.(png|jpe?g|gif|webp|svg|avif)$/i.test(name)) return 'image';
    return null;
  }
  const ACCEPT = { image: 'image/*', video: 'video/mp4,video/webm', beyound: '.bpt', media: 'image/*,video/mp4,video/webm' };

  function pickFiles(accept, multiple) {
    return new Promise(res => {
      const inp = el('input', { type: 'file', accept, multiple: multiple || null });
      inp.addEventListener('change', () => res([...inp.files]));
      inp.click();
    });
  }

  // 올린 파일을 저장 대기 목록에 넣고 사이트 안 경로를 돌려줌
  function addUpload(file, folder) {
    const mb = file.size / 1048576;
    if (mb > MAX_MB) { toast(`${file.name}: ${MAX_MB}MB 보다 큰 파일은 올릴 수 없습니다 (${mb.toFixed(0)}MB)`, 'error'); return null; }
    if (mb > WARN_MB) toast(`${file.name} 은 ${mb.toFixed(0)}MB 입니다. 사이트가 느려질 수 있어요. GIF 라면 MP4 로 바꾸면 훨씬 가벼워집니다.`);
    const m = file.name.match(/^(.*?)(\.[^.]+)?$/);
    const base = (m[1] || 'file').normalize('NFC').replace(/[^\w\-가-힣]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'file';
    const ext = (m[2] || '').toLowerCase();
    const path = `${UPLOAD_DIR}/${folder}/${Date.now().toString(36)}-${base}${ext}`;
    pending.set(path, file);
    previews.set(path, URL.createObjectURL(file));
    return path;
  }

  // ── data.js 읽기 · 쓰기 ──
  function parseData(src) {
    const w = {};
    try { new Function('window', src)(w); } catch (e) { throw new Error('data.js 를 읽지 못했습니다: ' + e.message); }
    if (!w.PORTFOLIO) throw new Error('data.js 에 window.PORTFOLIO 가 없습니다.');
    const d = w.PORTFOLIO;
    d.profile = d.profile || {};
    for (const k of ['sections', 'skills', 'tabs', 'projects']) if (!Array.isArray(d[k])) d[k] = [];
    if (!d.tabs.length) d.tabs.push({ id: 'company', name: '회사' });
    for (const p of d.projects) if (!Array.isArray(p.blocks)) p.blocks = [];
    return d;
  }
  function serialize(d) {
    return '// 포트폴리오 내용 — 관리자 페이지(admin.html)가 저장하는 파일입니다.\n'
      + 'window.PORTFOLIO = ' + JSON.stringify(d, null, 2) + ';\n';
  }

  // ── 저장 위치: GitHub ──
  function githubBackend(cfg) {
    const { owner, repo, branch, token } = cfg;
    const base = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
    async function api(path, opt = {}) {
      const headers = { Authorization: 'Bearer ' + token, Accept: opt.accept || 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
      if (opt.body) headers['Content-Type'] = 'application/json';
      let r;
      try { r = await fetch(base + path, { method: opt.method || 'GET', headers, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: 'no-store' }); }
      catch (e) { throw new Error('GitHub 에 연결하지 못했습니다. 인터넷 연결을 확인하세요.'); }
      if (!r.ok) {
        let msg = ''; try { msg = (await r.json()).message || ''; } catch (e) { }
        if (r.status === 401) throw new Error('접근 키가 틀렸거나 만료되었습니다. 새 키를 만들어 다시 연결하세요.');
        if (r.status === 403) throw new Error('이 키로는 할 수 없는 작업입니다. 키의 Contents 권한이 "Read and write" 인지 확인하세요.' + (msg ? ` (${msg})` : ''));
        if (r.status === 404) throw new Error(path === '' ? '저장소를 찾을 수 없습니다. 사용자명·저장소 이름과, 키에 이 저장소가 선택되어 있는지 확인하세요.' : `찾을 수 없습니다: ${path}`);
        throw new Error(`GitHub 오류 ${r.status}: ${msg}`);
      }
      return opt.raw ? r.text() : r.json();
    }
    const blobToBase64 = blob => new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(String(fr.result).split(',')[1] || '');
      fr.onerror = () => rej(fr.error);
      fr.readAsDataURL(blob);
    });
    return {
      kind: 'github', label: `${owner}/${repo}`,
      async check() {
        const info = await api('');
        if (info.permissions && !info.permissions.push) throw new Error('이 키에는 저장(쓰기) 권한이 없습니다.');
      },
      load: () => api(`/contents/${DATA_PATH}?ref=${encodeURIComponent(branch)}`, { raw: true, accept: 'application/vnd.github.raw+json' }),
      // 파일 여러 개를 커밋 하나로 저장
      async save(files, message, onStep) {
        const ref = await api(`/git/ref/heads/${encodeURIComponent(branch)}`);
        const head = ref.object.sha;
        const commit = await api(`/git/commits/${head}`);
        const tree = [];
        for (let i = 0; i < files.length; i++) {
          onStep && onStep(i + 1, files.length);
          const f = files[i];
          const blobData = typeof f.data === 'string' ? new Blob([f.data], { type: 'text/plain' }) : f.data;
          const blob = await api('/git/blobs', { method: 'POST', body: { content: await blobToBase64(blobData), encoding: 'base64' } });
          tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
        }
        const t = await api('/git/trees', { method: 'POST', body: { base_tree: commit.tree.sha, tree } });
        const c = await api('/git/commits', { method: 'POST', body: { message, tree: t.sha, parents: [head] } });
        await api(`/git/refs/heads/${encodeURIComponent(branch)}`, { method: 'PATCH', body: { sha: c.sha } });
      },
      doneMessage: '저장했습니다. 1~2분 뒤 사이트에 반영됩니다.'
    };
  }

  // ── 저장 위치: 내 PC 폴더 (크롬 · 엣지) ──
  function folderBackend(dir) {
    async function handle(path, create) {
      const parts = path.split('/');
      let d = dir;
      for (const p of parts.slice(0, -1)) d = await d.getDirectoryHandle(p, { create });
      return d.getFileHandle(parts[parts.length - 1], { create });
    }
    return {
      kind: 'folder', label: dir.name,
      async check() {
        if ((await dir.requestPermission({ mode: 'readwrite' })) !== 'granted') throw new Error('폴더에 저장할 권한을 받지 못했습니다.');
        try { await handle(DATA_PATH, false); } catch (e) { throw new Error('이 폴더에 data/data.js 가 없습니다. index.html 이 들어 있는 사이트 폴더를 고르세요.'); }
      },
      async load() { return (await (await handle(DATA_PATH, false)).getFile()).text(); },
      async save(files, message, onStep) {
        for (let i = 0; i < files.length; i++) {
          onStep && onStep(i + 1, files.length);
          const w = await (await handle(files[i].path, true)).createWritable();
          await w.write(files[i].data);
          await w.close();
        }
      },
      doneMessage: '저장했습니다. 사이트 페이지를 새로고침하면 보입니다.'
    };
  }

  async function connect(b) {
    await b.check();
    data = parseData(await b.load());
    backend = b;
    dirty = false;
    pending.clear();
    view = 'profile'; editing = null; filterTab = null;
    render();
  }
  function disconnect() {
    if (dirty && !confirm('저장하지 않은 변경이 있습니다. 연결을 끊을까요?')) return;
    backend = null; data = null; dirty = false; pending.clear();
    render();
  }

  // ── 저장 ──
  async function save() {
    if (!dirty || saving) return;
    saving = true; updateSaveState('저장 중…');
    try {
      const json = JSON.stringify(data);
      const files = [];
      for (const [path, file] of pending) if (json.includes(JSON.stringify(path).slice(1, -1))) files.push({ path, data: file });
      files.push({ path: DATA_PATH, data: serialize(data) });
      await backend.save(files, `포트폴리오 수정 (${new Date().toLocaleString('ko-KR')})`, (i, n) => {
        if (n > 1) updateSaveState(`저장 중… ${i}/${n}`);
      });
      // 저장 요청 도중 스위치 등을 다시 바꿨다면 새 변경은 저장 대상으로 남긴다.
      for (const file of files) pending.delete(file.path);
      dirty = JSON.stringify(data) !== json;
      toast(backend.doneMessage);
    } catch (e) {
      console.error(e);
      toast('저장하지 못했습니다: ' + e.message, 'error');
    } finally {
      saving = false;
      updateSaveState();
    }
  }

  function changed(rerender) {
    dirty = true;
    updateSaveState();
    if (rerender) render();
  }
  function updateSaveState(busy) {
    const btn = $('saveBtn'), st = $('saveState');
    if (!btn) return;
    btn.disabled = !dirty || saving;
    btn.textContent = busy || '저장';
    st.textContent = busy ? '' : dirty ? '저장하지 않은 변경 있음' : '모두 저장됨';
    st.classList.toggle('dirty', dirty && !busy);
  }
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S') && backend) { e.preventDefault(); save(); }
  });

  // ── 입력 요소 (값이 바뀌면 data 에 바로 넣음) ──
  function input(obj, key, attrs) {
    return el('input', Object.assign({ class: 'input', value: obj[key] || '', oninput: e => { obj[key] = e.target.value; changed(); } }, attrs));
  }
  function textarea(obj, key, attrs) {
    return el('textarea', Object.assign({ class: 'textarea', value: obj[key] || '', oninput: e => { obj[key] = e.target.value; changed(); } }, attrs));
  }
  function field(label, control, hint) {
    return el('label', { class: 'field' }, el('span', { text: label }), control, hint ? el('small', { text: hint }) : null);
  }
  // 목록 순서 바꾸기 · 지우기 버튼
  function rowActions(arr, i, delMsg, onDel) {
    const move = d => { const j = i + d; [arr[i], arr[j]] = [arr[j], arr[i]]; changed(true); };
    return el('div', { class: 'row-actions' },
      el('button', { class: 'icon-btn', title: '위로', disabled: i === 0, onclick: () => move(-1), text: '↑' }),
      el('button', { class: 'icon-btn', title: '아래로', disabled: i === arr.length - 1, onclick: () => move(1), text: '↓' }),
      el('button', {
        class: 'icon-btn del', title: '삭제', text: '✕',
        onclick: () => {
          if (onDel) { if (onDel() === false) return; }   // onDel 이 false 를 돌려주면 취소
          else { if (delMsg && !confirm(delMsg)) return; arr.splice(i, 1); }
          changed(true);
        }
      }));
  }

  // ── 화면 ──
  function render() {
    const app = $('app');
    if (!backend || !data) { app.replaceChildren(connectView()); return; }
    const y = window.scrollY;
    app.replaceChildren(
      topbar(),
      el('div', { class: 'layout' }, nav(), el('main', { class: 'content' }, ...viewBody())));
    updateSaveState();
    window.scrollTo(0, y);
  }

  function topbar() {
    return el('header', { class: 'topbar' },
      el('div', { class: 'brand', text: '포트폴리오 관리' }),
      el('div', { class: 'conn' },
        el('span', { class: 'dot' }),
        el('span', { text: backend.kind === 'github' ? 'GitHub' : '내 PC 폴더' }),
        el('b', { text: backend.label }),
        el('button', { class: 'link', onclick: disconnect, text: '연결 끊기' })),
      el('div', { class: 'actions' },
        el('span', { class: 'save-state', id: 'saveState' }),
        el('a', { class: 'btn', href: 'index.html', target: '_blank', rel: 'noopener', text: '사이트 보기' }),
        el('button', { class: 'btn primary', id: 'saveBtn', onclick: save, title: 'Ctrl+S', text: '저장' })));
  }

  function nav() {
    const items = [['profile', '프로필'], ['sections', '소개 섹션', data.sections.length], ['skills', '스킬', data.skills.length], ['tabs', '탭', data.tabs.length], ['projects', '프로젝트', data.projects.length]];
    return el('nav', { class: 'nav' }, items.map(([id, name, n]) =>
      el('button', { class: view === id ? 'on' : null, onclick: () => { view = id; editing = null; render(); window.scrollTo(0, 0); } },
        el('span', { text: name }), n != null ? el('span', { class: 'count', text: n }) : null)));
  }

  function viewBody() {
    if (view === 'sections') return sectionsView();
    if (view === 'skills') return skillsView();
    if (view === 'tabs') return tabsView();
    if (view === 'projects') return editing ? projectEditView() : projectsView();
    return profileView();
  }

  // 프로필
  function profileView() {
    const p = data.profile;
    return [
      el('h2', { text: '프로필' }),
      el('p', { class: 'desc', text: '좌측 맨 위에 보이는 사진과 이름입니다.' }),
      el('div', { class: 'card' },
        el('div', { class: 'profile-edit' },
          el('div', { class: 'avatar-edit' },
            p.image ? el('img', { src: resolve(p.image), alt: '' }) : el('div', { class: 'avatar-empty' }),
            el('button', {
              class: 'btn small', text: '사진 바꾸기', onclick: async () => {
                const [f] = await pickFiles(ACCEPT.image); if (!f) return;
                const path = addUpload(f, 'profile'); if (path) { p.image = path; changed(true); }
              }
            })),
          el('div', { class: 'fields' },
            field('이름', input(p, 'name')),
            field('직함', input(p, 'role', { placeholder: 'Game UI Artist' }), '이름 아래 작게 보입니다.'))))
    ];
  }

  // 소개 섹션
  function sectionsView() {
    return [
      el('h2', { text: '소개 섹션' }),
      el('p', { class: 'desc', text: '좌측 프로필 아래에 위에서부터 순서대로 보입니다. 소개 · 경력 · 수상 · 연락처 등 자유롭게 만드세요.' }),
      data.sections.map((s, i) => el('div', { class: 'card' },
        el('div', { class: 'card-head' }, el('span', { class: 'idx', text: `섹션 ${i + 1}` }), rowActions(data.sections, i, `"${s.title || '제목 없음'}" 섹션을 지울까요?`)),
        field('소제목', input(s, 'title', { placeholder: '예: 경력' })),
        field('내용', textarea(s, 'body', { rows: 5 }), '줄바꿈이 그대로 보입니다.'))),
      el('div', { class: 'add-row' },
        el('button', { class: 'btn', text: '+ 섹션 추가', onclick: () => { data.sections.push({ title: '', body: '' }); changed(true); } }))
    ];
  }

  // 스킬
  function skillsView() {
    const changeIcon = async s => {
      const [f] = await pickFiles(ACCEPT.image); if (!f) return;
      const path = addUpload(f, 'skills'); if (path) { s.icon = path; changed(true); }
    };
    return [
      el('h2', { text: '스킬' }),
      el('p', { class: 'desc', text: '좌측 맨 아래에 아이콘으로 보입니다. 정사각형 PNG(96×96 이상)를 권장합니다.' }),
      el('div', { class: 'card' }, field('섹션 제목', input(data, 'skillsTitle', { placeholder: 'Skills' }), '비워 두면 "Skills" 로 보입니다.')),
      data.skills.map((s, i) => el('div', { class: 'row' },
        s.icon ? el('img', { class: 'skill-icon', src: resolve(s.icon), alt: '', title: '아이콘 바꾸기', onclick: () => changeIcon(s) })
          : el('button', { class: 'skill-icon', title: '아이콘 넣기', text: '+', onclick: () => changeIcon(s) }),
        input(s, 'name', { placeholder: '프로그램 이름' }),
        rowActions(data.skills, i, null))),
      el('div', { class: 'add-row' },
        el('button', {
          class: 'btn', text: '+ 스킬 추가 (아이콘 여러 개 선택 가능)', onclick: async () => {
            const files = await pickFiles(ACCEPT.image, true); if (!files.length) return;
            for (const f of files) {
              const path = addUpload(f, 'skills');
              if (path) data.skills.push({ name: f.name.replace(/\.[^.]+$/, ''), icon: path });
            }
            changed(true);
          }
        }))
    ];
  }

  // 탭
  function tabsView() {
    const count = id => data.projects.filter(p => p.tab === id).length;
    return [
      el('h2', { text: '탭' }),
      el('p', { class: 'desc', text: '작업 목록 위의 탭입니다. 이름을 바꾸거나 새 탭을 만들 수 있어요.' }),
      data.tabs.map((t, i) => el('div', { class: 'row' },
        input(t, 'name', { placeholder: '탭 이름' }),
        el('span', { class: 'meta', text: `프로젝트 ${count(t.id)}개` }),
        rowActions(data.tabs, i, null, () => {
          if (data.tabs.length === 1) { toast('탭은 하나 이상 있어야 합니다.', 'error'); return false; }
          const n = count(t.id);
          const to = data.tabs.find(x => x !== t);
          if (!confirm(n ? `"${t.name}" 탭을 지울까요?\n안에 있던 프로젝트 ${n}개는 "${to.name}" 탭으로 옮겨집니다.` : `"${t.name}" 탭을 지울까요?`)) return false;
          for (const p of data.projects) if (p.tab === t.id) p.tab = to.id;
          data.tabs.splice(i, 1);
        }))),
      el('div', { class: 'add-row' },
        el('button', { class: 'btn', text: '+ 탭 추가', onclick: () => { data.tabs.push({ id: 't' + Date.now().toString(36), name: '새 탭' }); changed(true); } }))
    ];
  }

  // 프로젝트 목록
  function projectsView() {
    if (!data.tabs.some(t => t.id === filterTab)) filterTab = data.tabs[0].id;
    const list = data.projects.filter(p => p.tab === filterTab);
    const coverOf = p => p.cover || (p.blocks.find(b => b.type === 'image' || b.type === 'video') || {}).src;
    return [
      el('div', { class: 'head-row' },
        el('div', null,
          el('h2', { text: '프로젝트' }),
          el('p', { class: 'desc', text: '썸네일을 누르면 편집합니다. 화살표로 순서를 바꿀 수 있어요.' })),
        el('button', {
          class: 'btn primary', text: '+ 새 프로젝트', onclick: () => {
            const p = { id: newId(), tab: filterTab, title: '', year: String(new Date().getFullYear()), cover: '', blocks: [] };
            data.projects.unshift(p); editing = p.id; changed(true); window.scrollTo(0, 0);
          }
        })),
      el('div', { class: 'filters' }, data.tabs.map(t =>
        el('button', { class: 'pill' + (t.id === filterTab ? ' on' : ''), text: `${t.name || '(이름 없음)'} ${data.projects.filter(p => p.tab === t.id).length}`, onclick: () => { filterTab = t.id; render(); } }))),
      list.length ? el('div', { class: 'pgrid' }, list.map((p, i) => {
        const open = () => { editing = p.id; render(); window.scrollTo(0, 0); };
        // 같은 탭 안에서 순서 바꾸기 (전체 목록에서 자리 교환)
        const move = d => {
          const other = list[i + d]; if (!other) return;
          const a = data.projects.indexOf(p), b = data.projects.indexOf(other);
          [data.projects[a], data.projects[b]] = [data.projects[b], data.projects[a]];
          changed(true);
        };
        const cover = coverOf(p);
        return el('div', { class: 'pcard' },
          el('div', { class: 'pcard-thumb', onclick: open },
            mediaEl(cover),
            p.hidden ? el('span', { class: 'badge', text: '숨김' }) : !p.cover ? el('span', { class: 'badge warn', text: '썸네일 없음' }) : null),
          el('div', { class: 'pcard-body' },
            el('span', { class: 't', text: p.title || '(제목 없음)', onclick: open }),
            el('span', { class: 'y', text: p.year || '' }),
            el('button', { class: 'icon-btn', title: '앞으로', disabled: i === 0, text: '←', onclick: () => move(-1) }),
            el('button', { class: 'icon-btn', title: '뒤로', disabled: i === list.length - 1, text: '→', onclick: () => move(1) })));
      })) : el('div', { class: 'empty-box', text: '이 탭에는 아직 프로젝트가 없습니다. "+ 새 프로젝트" 로 만들어 보세요.' })
    ];
  }

  function projectToolPicker(p) {
    const count = el('span', { class: 'tool-count', 'aria-live': 'polite' });
    const flags = el('div', { class: 'project-flags', hidden: true });
    const clear = el('button', { class: 'tool-clear', type: 'button', text: '모두 끄기', onclick: () => {
      switches.forEach(input => { input.checked = false; });
      update();
    } });
    const selection = ProjectTools.selected(p.usedTools);
    const switches = ProjectTools.items.map(tool => el('input', {
      type: 'checkbox', role: 'switch', value: tool.id, checked: selection.includes(tool),
      'aria-label': tool.name + ' (' + tool.ko + ')', onchange: update
    }));

    function preview(ids) {
      ProjectTools.renderFlags(flags, ids);
      count.textContent = ids.length + '개 선택';
      clear.disabled = !ids.length;
    }
    function update() {
      const ids = switches.filter(input => input.checked).map(input => input.value);
      if (ids.length) p.usedTools = ids;
      else delete p.usedTools;
      preview(ids);
      changed();
    }
    preview(selection.map(tool => tool.id));
    return el('section', { class: 'card tool-picker', 'aria-label': '사용 툴' },
      el('div', { class: 'tool-picker-head' }, el('h3', { text: '사용 툴' }), count, clear),
      el('p', { class: 'tool-hint', text: '저장하면 선택한 툴이 프로젝트 제목 위에 왼쪽 정렬로 표시됩니다.' }),
      el('div', { class: 'tool-preview', inert: true, 'aria-hidden': 'true' },
        el('span', { class: 'tool-preview-label', text: '미리보기' }),
        flags, el('span', { class: 'tool-preview-close' })),
      el('div', { class: 'tool-options' }, ProjectTools.items.map((tool, i) =>
        el('label', { class: 'tool-choice', title: tool.ko },
          ProjectTools.symbol(tool), el('span', { text: tool.name }), switches[i]))));
  }

  // 프로젝트 편집
  function projectEditView() {
    const p = data.projects.find(x => x.id === editing);
    if (!p) { editing = null; return projectsView(); }
    const back = () => { editing = null; filterTab = p.tab; render(); window.scrollTo(0, 0); };

    const addFiles = files => {
      let n = 0;
      for (const f of files) {
        const kind = kindOf(f.name);
        if (!kind) { toast(`${f.name}: 이미지 · GIF · MP4 · .bpt 만 넣을 수 있습니다.`, 'error'); continue; }
        const path = addUpload(f, p.id);
        if (path) { p.blocks.push({ type: kind, src: path }); n++; }
      }
      if (n) changed(true);
    };

    const side = el('div', { class: 'pedit-side' },
      el('div', { class: 'card' },
        el('label', { class: 'field' }, el('span', { text: '썸네일' }),
          el('div', {
            class: 'cover-box', title: '썸네일 바꾸기', onclick: async () => {
              const [f] = await pickFiles(ACCEPT.media); if (!f) return;
              const path = addUpload(f, p.id); if (path) { p.cover = path; changed(true); }
            }
          }, p.cover ? mediaEl(p.cover) : el('span', { text: '눌러서 썸네일 넣기' })),
          el('small', { text: '808 × 632 (또는 같은 비율) 권장. GIF · MP4 도 됩니다.' })),
        field('제목', input(p, 'title', { placeholder: '프로젝트 제목' })),
        field('제작 연도', input(p, 'year', { placeholder: '2026' }), '썸네일 아래 오른쪽에 보입니다. 예: 2025, 2024–2025'),
        field('탭', el('select', {
          class: 'select', onchange: e => { p.tab = e.target.value; changed(); }
        }, data.tabs.map(t => { const o = el('option', { value: t.id, text: t.name }); o.selected = t.id === p.tab; return o; }))),
        el('label', { class: 'check' },
          el('input', { type: 'checkbox', checked: p.hidden, onchange: e => { p.hidden = e.target.checked || undefined; changed(); } }),
          el('span', { text: '사이트에서 숨기기' })),
        el('p', { class: 'note', text: '숨겨도 저장소에는 파일이 남아 있어, 주소를 아는 사람은 볼 수 있습니다.' })),
      el('button', {
        class: 'btn danger', text: '이 프로젝트 삭제', onclick: () => {
          if (!confirm(`"${p.title || '제목 없음'}" 프로젝트를 지울까요?`)) return;
          data.projects.splice(data.projects.indexOf(p), 1); editing = null; changed(true);
        }
      }));

    const blockView = (b, i) => {
      const replace = async () => {
        const [f] = await pickFiles(ACCEPT[b.type] || ACCEPT.media); if (!f) return;
        const kind = kindOf(f.name); if (!kind) return;
        const path = addUpload(f, p.id);
        if (path) {
          b.type = kind;
          b.src = path;
          delete b.previewFocus;
          changed(true);
        }
      };
      const label = { image: '이미지', video: 'MP4', text: '텍스트', beyound: 'Beyound 프로토' }[b.type] || b.type;
      let body;
      if (b.type === 'text') body = el('div', { class: 'block-body text' },
        b.section && b.kicker != null ? field('작은 영문 제목', input(b, 'kicker')) : null,
        textarea(b, 'text', { rows: b.section ? 1 : 4, placeholder: '설명 글' }));
      else if (b.type === 'beyound') {
        body = el('div', { class: 'block-body proto' },
          b.src ? PortfolioMedia.player({ ...b, src: resolve(b.src) })
            : el('div', { class: 'proto-file', text: '.bpt 파일 없음' }),
          el('div', { class: 'proto-size' },
            field('화면 가로(px)', input(b, 'width', { type: 'number', min: 1, placeholder: '자동' })),
            field('화면 세로(px)', input(b, 'height', { type: 'number', min: 1, placeholder: '자동' }))),
          el('small', { class: 'proto-hint', text: '비워 두면 프로토의 시작 화면 크기에 맞춰 자동으로 비율이 정해집니다. 미리보기에서 직접 눌러 볼 수 있어요.' }));
      }
      else {
        body = el('div', { class: 'block-body' }, mediaEl(b.src));
        PortfolioMedia.enableImages(body);
        if (b.type === 'image' && p.blocks[i - 1]?.type === 'beyound') {
          body.append(el('label', { class: 'check process-choice' },
            el('input', { type: 'checkbox', checked: b.process, onchange: e => {
              b.process = e.target.checked || undefined;
              changed();
            } }),
            el('span', { text: '이 이미지를 바로 위 프로토타입의 제작 과정으로 표시' })));
        }
      }
      return el('div', { class: 'block' },
        el('div', { class: 'block-bar' },
          el('span', { class: 'kind', text: `${i + 1}. ${label}${b.src ? ' · ' + fileName(b.src) : ''}` }),
          b.type !== 'text' ? el('button', { class: 'btn small', text: '파일 바꾸기', onclick: replace }) : null,
          rowActions(p.blocks, i, '이 블록을 지울까요?')),
        body);
    };

    const drop = el('div', { class: 'dropzone' },
      el('div', { text: '파일을 여기에 끌어다 놓으면 아래에 차례로 추가됩니다 (여러 개 가능)' }),
      el('div', { class: 'add-row' },
        el('button', { class: 'btn small', text: '+ 이미지 · GIF', onclick: async () => addFiles(await pickFiles(ACCEPT.image, true)) }),
        el('button', { class: 'btn small', text: '+ MP4', onclick: async () => addFiles(await pickFiles(ACCEPT.video, true)) }),
        el('button', { class: 'btn small', text: '+ 텍스트', onclick: () => { p.blocks.push({ type: 'text', text: '' }); changed(true); } }),
        el('button', { class: 'btn small', text: '+ Beyound 프로토 (.bpt)', onclick: async () => addFiles(await pickFiles(ACCEPT.beyound, true)) })));
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); addFiles([...e.dataTransfer.files]); });

    return [
      el('button', { class: 'back', onclick: back, text: '← 프로젝트 목록' }),
      el('div', { class: 'pedit' },
        side,
        el('div', null,
          window.ProjectTools ? projectToolPicker(p) : null,
          el('div', { class: 'blocks-title' },
            el('h3', { text: '크게 보기에 들어갈 내용' }),
            el('small', { text: '위에서부터 세로로 이어집니다 · 가로 1400px 이상 권장' })),
          p.blocks.map(blockView),
          drop))
    ];
  }

  // 연결 화면
  function connectView() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(GH_KEY) || '{}'); } catch (e) { }
    // github.io 에서 열었으면 사용자명 · 저장소를 주소에서 짐작
    const host = location.hostname.match(/^([\w-]+)\.github\.io$/i);
    const seg = location.pathname.split('/').filter(Boolean)[0];
    const guess = host ? { owner: host[1], repo: seg && !/\.html$/.test(seg) ? seg : host[1] + '.github.io' } : {};
    const cfg = { owner: saved.owner || guess.owner || '', repo: saved.repo || guess.repo || '', branch: saved.branch || 'main', token: saved.token || '' };
    let remember = saved.remember !== false;
    const err = el('div', { class: 'error-box', hidden: true });
    const showErr = m => { err.textContent = m; err.hidden = !m; };

    const ghBtn = el('button', {
      class: 'btn primary', text: 'GitHub 에 연결', onclick: async () => {
        showErr('');
        for (const k of ['owner', 'repo', 'branch', 'token']) cfg[k] = (cfg[k] || '').trim();
        if (!cfg.owner || !cfg.repo || !cfg.token) { showErr('사용자명, 저장소 이름, 접근 키를 모두 입력하세요.'); return; }
        ghBtn.disabled = true; ghBtn.textContent = '연결 중…';
        try {
          await connect(githubBackend(cfg));
          if (remember) localStorage.setItem(GH_KEY, JSON.stringify({ ...cfg, remember: true }));
          else localStorage.setItem(GH_KEY, JSON.stringify({ owner: cfg.owner, repo: cfg.repo, branch: cfg.branch, remember: false }));
        } catch (e) { showErr(e.message); ghBtn.disabled = false; ghBtn.textContent = 'GitHub 에 연결'; }
      }
    });

    const canFolder = 'showDirectoryPicker' in window;
    const folderErr = el('div', { class: 'error-box', hidden: true });
    const folderBtn = el('button', {
      class: 'btn', text: '사이트 폴더 고르기', disabled: !canFolder, onclick: async () => {
        folderErr.hidden = true;
        try {
          const dir = await window.showDirectoryPicker({ id: 'portfolio-site', mode: 'readwrite' });
          await connect(folderBackend(dir));
        } catch (e) {
          if (e.name === 'AbortError') return;
          folderErr.textContent = e.message; folderErr.hidden = false;
        }
      }
    });

    return el('div', { class: 'connect' },
      el('h1', { text: '포트폴리오 관리' }),
      el('p', { text: '내용을 어디에 저장할지 골라 연결하세요.' }),
      el('div', { class: 'connect-grid' },
        el('div', { class: 'card' },
          el('h2', { text: 'GitHub 저장소 (실제 사이트)' }),
          el('p', { text: '저장하면 1~2분 뒤 github.io 사이트에 반영됩니다.' }),
          el('div', { class: 'two' },
            field('GitHub 사용자명', input(cfg, 'owner', { placeholder: 'my-id' })),
            field('저장소 이름', input(cfg, 'repo', { placeholder: 'my-id.github.io' }))),
          field('브랜치', input(cfg, 'branch', { placeholder: 'main' })),
          field('접근 키 (Fine-grained token)', input(cfg, 'token', { type: 'password', placeholder: 'github_pat_…', autocomplete: 'off' })),
          el('details', { class: 'guide' },
            el('summary', { text: '접근 키 만드는 법' }),
            el('ol', null,
              el('li', null, 'GitHub 에 로그인한 뒤 ', el('a', { href: 'https://github.com/settings/personal-access-tokens/new', target: '_blank', rel: 'noopener', text: '새 Fine-grained token 만들기' }), ' 페이지를 엽니다.'),
              el('li', { text: 'Token name 은 아무거나(예: portfolio-admin), Expiration 은 원하는 기간으로 정합니다.' }),
              el('li', null, 'Repository access 에서 ', el('code', { text: 'Only select repositories' }), ' → 포트폴리오 저장소 하나만 고릅니다.'),
              el('li', null, 'Permissions → Repository permissions → ', el('code', { text: 'Contents' }), ' 를 ', el('code', { text: 'Read and write' }), ' 로 바꿉니다.'),
              el('li', { text: 'Generate token 을 누르고, 나온 키(github_pat_…)를 복사해 위 칸에 붙여 넣습니다. 이 키는 다시 볼 수 없으니 잃어버리면 새로 만드세요.' }))),
          el('label', { class: 'check' },
            el('input', { type: 'checkbox', checked: remember, onchange: e => { remember = e.target.checked; } }),
            el('span', { text: '이 브라우저에 접근 키 기억하기' })),
          el('p', { class: 'note', text: '키는 이 브라우저에만 저장되고 다른 곳으로 보내지지 않습니다. 공용 PC 에서는 끄세요.' }),
          el('div', { style: 'margin-top:16px' }, ghBtn),
          err),
        el('div', { class: 'card' },
          el('h2', { text: '내 PC 폴더' }),
          el('p', { text: 'index.html 이 들어 있는 사이트 폴더를 고르면 그 폴더의 파일을 바로 고칩니다. GitHub 에 올리기 전 시안을 다듬을 때 쓰세요.' }),
          folderBtn,
          canFolder ? null : el('p', { class: 'note', text: '이 브라우저에서는 쓸 수 없습니다. 크롬이나 엣지에서 열어 주세요.' }),
          folderErr)));
  }

  // 점검용 (테스트에서 저장 위치를 바꿔 끼울 때 사용)
  window.__admin = { connect, state: () => ({ data, dirty, pending: [...pending.keys()], view, editing }), serialize };

  render();
  // 기억한 키가 있으면 바로 연결 시도
  try {
    const s = JSON.parse(localStorage.getItem(GH_KEY) || '{}');
    if (s.token && s.owner && s.repo) connect(githubBackend({ branch: 'main', ...s })).catch(e => toast(e.message, 'error'));
  } catch (e) { }
})();
