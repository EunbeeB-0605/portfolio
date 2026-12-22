// 포트폴리오 화면 — data/data.js 의 window.PORTFOLIO 를 읽어 그립니다.
(() => {
  'use strict';
  const D = window.PORTFOLIO || { profile: {}, sections: [], skills: [], tabs: [], projects: [] };
  // 썸네일이 없으면 첫 이미지 · 영상을 씀
  const coverOf = p => p.cover || ((p.blocks || []).find(b => b.type === 'image' || b.type === 'video') || {}).src;
  const $ = id => document.getElementById(id);

  // 요소 만들기 (텍스트는 textContent 로만 넣음)
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null) n.append(c);
    return n;
  }

  const isVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(src || '');

  // 이미지·GIF 는 img, MP4 는 소리 없이 자동 반복 재생
  function media(src, alt, lazy) {
    if (isVideo(src)) {
      const v = el('video', { src, autoplay: true, loop: true, playsinline: true, preload: 'metadata' });
      v.muted = true;
      return v;
    }
    return el('img', { src, alt: alt || '', loading: lazy ? 'lazy' : null, decoding: 'async' });
  }

  // ── 좌측 프로필 ──
  function renderProfile() {
    const p = D.profile || {};
    const box = $('profile');
    // 모바일에서만 보이는 접기/펼치기 버튼 (데스크톱은 항상 펼침)
    const toggle = el('button', { class: 'more-toggle', 'aria-expanded': 'false', 'aria-controls': 'profileMore' });
    const setOpen = open => {
      box.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '접기' : '프로필 더보기';
    };
    toggle.addEventListener('click', () => setOpen(!box.classList.contains('open')));
    setOpen(false);
    box.replaceChildren(
      el('div', { class: 'profile-head' },
        p.image ? el('img', { class: 'avatar', src: p.image, alt: p.name || '' }) : null,
        el('div', null,
          el('h1', { class: 'name', text: p.name || '' }),
          p.role ? el('p', { class: 'role', text: p.role }) : null)),
      el('div', { class: 'profile-more', id: 'profileMore' }, ...profileBody()),
      toggle
    );
    if (p.name) document.title = p.name + ' — Portfolio';
  }
  function profileBody() {
    return [
      ...(D.sections || []).map(s =>
        el('section', { class: 'section' },
          s.title ? el('h3', { text: s.title }) : null,
          el('p', { text: s.body || '' }))),
      (D.skills || []).length ? el('section', { class: 'section' },
        el('h3', { text: D.skillsTitle || 'Skills' }),
        el('ul', { class: 'skills' }, D.skills.map(k =>
          el('li', { class: 'skill', title: k.name },
            el('img', { src: k.icon, alt: k.name, loading: 'lazy' }),
            el('span', { text: k.name }))))) : null
    ];
  }

  // ── 탭 ──
  let currentTab = (D.tabs && D.tabs[0] || {}).id;
  function renderTabs() {
    $('tabs').replaceChildren(...(D.tabs || []).map(t =>
      el('button', {
        class: 'tab', role: 'tab', 'aria-selected': String(t.id === currentTab), text: t.name,
        onclick: () => { currentTab = t.id; renderTabs(); renderGrid(); }
      })));
  }

  // ── 썸네일 그리드 ──
  function renderGrid() {
    const list = (D.projects || []).filter(p => p.tab === currentTab && !p.hidden);
    $('grid').replaceChildren(...(list.length ? list.map(p =>
      el('li', null,
        el('button', { class: 'card', onclick: e => openProject(p.id, e.currentTarget) },
          el('div', { class: 'thumb' }, media(coverOf(p), p.title, true)),
          el('div', { class: 'meta' },
            el('span', { class: 'title', text: p.title || '' }),
            el('span', { class: 'year', text: p.year || '' })))))
      : [el('li', { class: 'empty', text: '아직 올린 작업이 없습니다.' })]));
  }

  // ── 크게 보기 ──
  const viewer = $('viewer'), body = $('viewerBody');

  // Beyound 프로토: viewer/ProtoViewer.html 이 사이트 안의 .bpt 를 열어 보여 줌
  function protoUrl({ src, restart }) {
    const path = /^(\/|[a-z]+:)/i.test(src) ? src : '../' + src;
    return 'viewer/ProtoViewer.html?embed=1&src=' + encodeURIComponent(path)
      + (restart === 'left' ? '&restart=left' : '');
  }
  window.addEventListener('message', e => {
    const m = e.data;
    if (!m || m.type !== 'beyound-proto-size' || !(m.w > 0 && m.h > 0)) return;
    for (const f of document.querySelectorAll('.block-proto iframe[data-auto]'))
      if (f.contentWindow === e.source) f.parentElement.style.setProperty('--ar', m.w / m.h);
  });

  function block(b) {
    if (b.type === 'text') return el(b.section ? 'h3' : 'div', { class: b.section ? 'block-section' : 'block-text', text: b.text || '' });
    if (b.type === 'beyound') {
      // 크기를 적어 두지 않았으면 ProtoViewer 가 알려 주는 프로토 화면 크기로 비율을 맞춤
      const fixed = +b.width > 0 && +b.height > 0;
      const box = el('div', { class: 'block-proto', style: fixed ? `--ar:${b.width / b.height}` : null });
      box.append(b.src
        ? el('iframe', { src: protoUrl(b), loading: 'lazy', allow: 'fullscreen', title: b.alt || 'Beyound 프로토', 'data-auto': fixed ? null : '1' })
        : el('div', { class: 'block-proto-empty', text: 'Beyound 프로토(.bpt)가 들어갈 자리\n직접 눌러서 조작해 볼 수 있습니다' }));
      return box;
    }
    return media(b.src, b.alt || '', true);
  }

  // 관리자에서 편집하는 일반 블록을 섹션별로 묶는다. 기능 설명의 첫 줄은 소제목이다.
  function showcase(blocks, hero) {
    const story = el('div', { class: 'blocks showcase' });
    let group = story, item = story, number = 0;
    for (const b of blocks) {
      if (b.section) {
        group = el('section', { class: 'showcase-group', 'data-layout': b.layout }, block(b));
        story.append(group);
        item = group;
      } else if (b.feature && b.type === 'text') {
        const [title, ...lines] = (b.text || '').split('\n');
        item = el('div', { class: 'feature' },
          el('div', { class: 'feature-copy' },
            el('h4', null, el('span', { text: String(++number).padStart(2, '0') }), title),
            el('p', { text: lines.join('\n') })));
        group.append(item);
      } else if (b.type === 'image' && b.src) {
        const img = block(b);
        if (b.width && b.height) { img.width = b.width; img.height = b.height; }
        item.append(el('a', { class: 'feature-shot', href: b.src, target: '_blank', rel: 'noopener',
          'aria-label': (b.alt || '이미지') + ' 원본 보기 (새 창)' }, img,
          el('span', { 'aria-hidden': true, text: '↗' })));
        item = group;
      } else if (b.type === 'beyound' && b.src) {
        group.append(el('a', { class: 'demo-link', href: protoUrl(b), target: '_blank',
          rel: 'noopener', text: '새 창에서 열기 ↗' }), block(b));
        const destination = group;
        destination.tabIndex = -1;
        hero.querySelector('.tool-hero-copy').append(el('button', {
          class: 'demo-jump', text: '프로토타입 체험하기',
          onclick: () => {
            destination.focus({ preventScroll: true });
            const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
            destination.scrollIntoView({ block: 'end', behavior: reduce ? 'instant' : 'smooth' });
          }
        }));
        item = group;
      } else {
        group.append(block(b));
        item = group;
      }
    }
    return story;
  }

  let opener = null;
  function showProject(id) {
    const p = (D.projects || []).find(x => x.id === id);
    if (!p) return false;
    const blocks = p.blocks || [];
    const tool = p.heroKicker && coverOf(p);
    const intro = tool && blocks[0] && blocks[0].type === 'text' ? blocks[0].text : '';
    const headline = tool
      ? el('header', { class: 'tool-hero' },
          el('div', { class: 'tool-hero-copy' },
            el('div', { class: 'tool-hero-kicker', text: p.heroKicker }),
            el('h2', { text: p.title || '' }),
            intro ? el('p', { class: 'tool-hero-intro', text: intro }) : null,
            el('p', { class: 'tool-hero-credit', text: ['백은비', 'AI 협업 제작', p.year].filter(Boolean).join(' · ') })),
          el('div', { class: 'tool-hero-cover' }, media(coverOf(p), '', false)))
      : el('header', { class: 'viewer-head' },
          el('h2', { text: p.title || '' }),
          p.year ? el('span', { text: p.year }) : null);
    const content = intro ? blocks.slice(1) : blocks;
    const useShowcase = tool && p.layout === 'showcase';
    body.classList.toggle('has-showcase', !!useShowcase);
    body.replaceChildren(headline, useShowcase ? showcase(content, headline)
      : el('div', { class: 'blocks' }, content.map(block)));
    viewer.hidden = false;
    viewer.scrollTop = 0;
    document.body.classList.add('lock');
    $('viewerClose').focus({ preventScroll: true });
    return true;
  }
  function hideProject() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    body.replaceChildren(); // 재생 중인 영상 정리
    document.body.classList.remove('lock');
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }

  // 주소에 #프로젝트ID 를 남겨 링크로 공유하고, 뒤로 가기로 닫히게 함
  function openProject(id, trigger) {
    if (showProject(id)) {
      opener = trigger;
      history.pushState({ project: id }, '', '#' + encodeURIComponent(id));
    }
  }
  function closeProject() {
    if (history.state && history.state.project) history.back();
    else { hideProject(); history.replaceState(null, '', location.pathname + location.search + (currentTab === 'tools' ? '#tools' : '')); }
  }
  window.addEventListener('popstate', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || !showProject(id)) hideProject();
  });

  $('viewerClose').addEventListener('click', closeProject);
  viewer.addEventListener('click', e => { if (e.target === viewer) closeProject(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !viewer.hidden) closeProject(); });

  // ── 시작 ──
  renderProfile();
  renderTabs();
  renderGrid();
  const start = decodeURIComponent(location.hash.slice(1));
  if (start) {
    const p = (D.projects || []).find(x => x.id === start);
    if (start === 'tools' && (D.tabs || []).some(t => t.id === 'tools')) { currentTab = 'tools'; renderTabs(); renderGrid(); }
    else if (p) { currentTab = p.tab; renderTabs(); renderGrid(); showProject(start); }
  }
})();
