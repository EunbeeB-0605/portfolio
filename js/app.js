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

  function shot(b) {
    const img = media(b.src, b.alt, true);
    if (b.width && b.height) { img.width = b.width; img.height = b.height; }
    const narrow = b.height > b.width * 1.4;
    return el('button', { type: 'button', class: narrow ? 'feature-shot portrait' : 'feature-shot' }, img,
      el('span', { 'aria-hidden': true }));
  }

  // 관리자가 프로토 바로 뒤에 연결한 제작 과정 이미지는 뷰어 안에서 전환한다.
  function* renderBlocks(blocks, showcase) {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      let node;
      if (b.type === 'text') {
        node = b.section
          ? el('h3', { class: 'block-section' }, b.kicker ? el('small', { lang: 'en', text: b.kicker }) : null, b.text || '')
          : el('div', { class: 'block-text', text: b.text || '' });
      } else if (b.type === 'beyound' || /\.bpt(?:[?#]|$)/i.test(b.src || '')) {
        const next = blocks[i + 1];
        const process = b.src && next?.type === 'image' && next.process ? shot(blocks[++i]) : null;
        node = b.src ? PortfolioMedia.player(b, process)
          : el('div', { class: 'block-proto block-proto-empty', text: 'Beyound 프로토(.bpt)가 들어갈 자리' });
      } else {
        node = showcase && b.type === 'image' ? shot(b) : media(b.src, b.alt, true);
      }
      yield { b, node };
    }
  }

  // 개별 플러그인에 보관한 기존 설명과 예시는 필요할 때만 연다.
  function featureDetails(id) {
    const project = (D.projects || []).find(p => p.id === id);
    if (!project?.blocks?.length) return null;
    const details = el('details', { class: 'feature-details' },
      el('summary', null, '제작 과정과 추가 예시'));
    details.addEventListener('toggle', () => {
      if (!details.open || details.childElementCount > 1) return;
      const content = el('div', { class: 'feature-notes' });
      for (const { node } of renderBlocks(project.blocks, true)) content.append(node);
      details.append(content);
      PortfolioMedia.enableImages(content);
    });
    return details;
  }

  // 기능 설명의 첫 줄은 소제목, 다음 블록은 해당 기능의 이미지 또는 프로토다.
  function projectContent(blocks, showcase) {
    const story = el('div', { class: showcase ? 'blocks showcase' : 'blocks' });
    let group = story, item = story, number = 0;
    for (const { b, node } of renderBlocks(blocks, showcase)) {
      if (!showcase) { story.append(node); continue; }
      if (b.section) {
        if (b.restartNumbering) number = 0;
        group = el('section', { class: 'showcase-group', 'data-layout': b.layout }, node);
        story.append(group);
        item = group;
      } else if (b.feature && b.type === 'text') {
        const [title, ...lines] = (b.text || '').split('\n');
        item = el('div', { class: 'feature' },
          el('div', { class: 'feature-copy' },
            el('h4', null, el('span', { text: String(++number).padStart(2, '0') }), title),
            el('p', { text: lines.join('\n') }),
            b.detailProject ? featureDetails(b.detailProject) : null));
        group.append(item);
      } else {
        item.append(node);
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
    const intro = p.heroKicker && blocks[0]?.type === 'text' ? blocks[0].text : '';
    const headline = p.heroKicker
      ? el('header', { class: 'tool-hero' },
          el('div', { class: 'tool-hero-kicker', text: p.heroKicker }),
          el('h2', { text: p.title || '' }),
          intro ? el('p', { class: 'tool-hero-intro', text: intro }) : null,
          el('p', { class: 'tool-hero-credit', text: ['백은비', 'AI 협업 제작', p.year].filter(Boolean).join(' · ') }))
      : el('header', { class: 'viewer-head' },
          el('h2', { text: p.title || '' }),
          p.year ? el('span', { text: p.year }) : null);
    const content = intro ? blocks.slice(1) : blocks;
    const useShowcase = p.heroKicker && p.layout === 'showcase';
    body.classList.toggle('has-showcase', !!useShowcase);
    PortfolioMedia.close();
    body.replaceChildren(headline, projectContent(content, useShowcase));
    PortfolioMedia.enableImages(body);
    viewer.hidden = false;
    viewer.scrollTop = 0;
    document.body.classList.add('lock');
    $('viewerClose').focus({ preventScroll: true });
    return true;
  }
  function hideProject() {
    if (viewer.hidden) return;
    PortfolioMedia.close();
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
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !viewer.hidden && !document.querySelector('dialog[open]')) closeProject(); });

  // ── 시작 ──
  renderProfile();
  PortfolioMedia.enableImages($('profile'));
  renderTabs();
  renderGrid();
  const start = decodeURIComponent(location.hash.slice(1));
  if (start) {
    const p = (D.projects || []).find(x => x.id === start);
    if (start === 'tools' && (D.tabs || []).some(t => t.id === 'tools')) { currentTab = 'tools'; renderTabs(); renderGrid(); }
    else if (p) { currentTab = p.tab; renderTabs(); renderGrid(); showProject(start); }
  }
})();
