// 프로젝트별 사용 툴. 프로필의 스킬 목록이 바뀌어도 프로젝트의 선택은 유지한다.
(() => {
  'use strict';

  const letters = text => '<text x="16" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" letter-spacing="-1">' + text + '</text>';
  const items = [
    ['photoshop', 'Photoshop', '포토샵', '#09294b', '#51bcff', letters('Ps')],
    ['illustrator', 'Illustrator', '일러스트레이터', '#421d09', '#ffae37', letters('Ai')],
    ['figma', 'Figma', '피그마', '#26252f', '#bb9aff',
      '<path fill="#ff5533" d="M16 2h-4.6a4.7 4.7 0 0 0 0 9.4H16z"/><path fill="#ff9286" d="M16 2h4.6a4.7 4.7 0 0 1 0 9.4H16z"/><path fill="#a76bff" d="M16 11.3h-4.6a4.7 4.7 0 0 0 0 9.4H16z"/><circle fill="#18b8fa" cx="20.7" cy="16" r="4.7"/><path fill="#1cd9a0" d="M16 20.6h-4.6a4.7 4.7 0 1 0 4.6 4.7z"/>'],
    ['unreal', 'Unreal Engine', '언리얼 엔진', '#20222a', '#f0f1fa',
      '<circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 16Q8 9 15 7q-2 2-2 6v7l3 2 2-1V11l6-4q-2 3-2 6v6l2 1-5 4-2-1-2 2-7-4 1-1v-6q-2 0-3 2"/>'],
    ['unity', 'Unity', '유니티', '#30313c', '#fbfbff',
      '<path d="M14.7 2 4 8l4.4 2.6L14.7 7zM17.3 2v5l6.3 3.6L28 8zM16 15l-4.7-2.7L16 9.6l4.7 2.7zM3 10l4.4 2.6V20l6 3.5v5L3 22.6zM29 10l-4.4 2.6V20l-6 3.5v5L29 22.6zM10 14l4.8 2.8v5L10 19zM22 14l-4.8 2.8v5L22 19z"/>'],
    ['godot', 'Godot Engine', '고도 엔진', '#173c5b', '#88d6ff',
      '<path d="M3 15 1 10l5-4 3 3 3-2 1-4h6l1 4 3 2 3-3 5 4-2 5v9q-13 10-26 0z"/><g fill="#13334a" stroke="white" stroke-width="1.7"><circle cx="10" cy="16" r="3.3"/><circle cx="22" cy="16" r="3.3"/></g><path fill="none" stroke="#13334a" stroke-width="2" d="M16 16v4M4 22l6-1 1 3h10l1-3 6 1"/>'],
    ['claude', 'Claude', '클로드', '#48251c', '#ff986b',
      '<path d="M16 2v28M2 16h28M9 4l14 24M4 9l24 14M23 4 9 28M28 9 4 23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'],
    ['codex', 'Codex', '코덱스', '#133358', '#8ed6ff',
      '<path d="M16 2 28 9v14l-12 7-12-7V9z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m10 12 4 4-4 4m7 0h5" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.5"/>'],
    ['gemini', 'Gemini', '제미나이', '#22294e', '#91b1ff',
      '<defs><linearGradient id="__gradient__" x1="0%" y1="90%" x2="90%" y2="10%"><stop stop-color="#77e3ff"/><stop offset=".5" stop-color="#739aff"/><stop offset="1" stop-color="#ff99c6"/></linearGradient></defs><path fill="url(#__gradient__)" d="M16 0C18 11 21 14 32 16 21 18 18 21 16 32 14 21 11 18 0 16 11 14 14 11 16 0"/>'],
    ['beyound', 'Beyound', '비욘드', '#302e60', '#b8baff',
      '<path fill-rule="evenodd" d="M6 4h11a7 7 0 0 1 5 12 6.7 6.7 0 0 1-4 12H6zm6 5v5h5a2.5 2.5 0 0 0 0-5zm0 10v4h6a2 2 0 0 0 0-4z"/><path fill="white" d="m26 1 1.5 4.5L32 7l-4.5 1.5L26 13l-1.5-4.5L20 7l4.5-1.5z"/>'],
    ['artdesk', 'ArtDesk', '아트데스크', '#222529', '#6edba3',
      '<path d="M12.4 5.5C13.9 2.6 18.1 2.6 19.6 5.5L30.8 26.7Q31.6 28.3 29.9 28.3H24Q22.8 28.3 22.2 27.1L16 15.1 11 15Z"/>' +
      '<path fill="#96edba" d="M12.4 5.5 16 15.1 9.8 27.1Q9.2 28.3 8 28.3H2.1Q.4 28.3 1.2 26.7Z"/>' +
      '<circle fill="#ff792e" cx="16" cy="25.5" r="3.15"/>']
  ].map(([id, name, ko, background, color, glyph]) => ({ id, name, ko, background, color, glyph }));

  let nextGlyph = 0;
  function symbol(tool) {
    const mark = document.createElement('span');
    mark.className = 'tool-symbol';
    mark.setAttribute('aria-hidden', 'true');
    mark.style.setProperty('--tool-bg', tool.background);
    mark.style.setProperty('--tool-color', tool.color);
    // 도형은 위의 고정 목록에서만 가져온다.
    const glyph = tool.glyph.replaceAll('__gradient__', 'tool-gradient-' + nextGlyph++);
    mark.innerHTML = '<svg viewBox="0 0 32 32" fill="currentColor" focusable="false">' + glyph + '</svg>';
    return mark;
  }

  function selected(ids) {
    return Array.isArray(ids) ? items.filter(tool => ids.includes(tool.id)) : [];
  }

  function renderFlags(host, ids) {
    host.replaceChildren(...selected(ids).map(tool => {
      const flag = document.createElement('span');
      flag.className = 'tool-flag';
      flag.setAttribute('role', 'img');
      flag.setAttribute('aria-label', tool.name);
      flag.tabIndex = 0;
      flag.append(symbol(tool));
      return flag;
    }));
    host.hidden = !host.childElementCount;
  }

  window.ProjectTools = { items, selected, symbol, renderFlags };

  // 독립 HTML로 열리는 기존 제작 툴도 같은 프로젝트 설정을 사용한다.
  const id = document.currentScript.dataset.projectId;
  if (id) {
    const data = document.createElement('script');
    data.src = '../../data/data.js?v=' + Date.now();
    data.onload = () => {
      const project = window.PORTFOLIO?.projects?.find(p => p.id === id);
      const close = document.querySelector('.tool-close');
      if (!close || !project?.usedTools?.length) return;
      const flags = document.createElement('div');
      flags.className = 'project-flags';
      flags.setAttribute('role', 'group');
      flags.setAttribute('aria-label', '사용 툴');
      renderFlags(flags, project.usedTools);
      close.before(flags);
    };
    document.head.append(data);
  }
})();
