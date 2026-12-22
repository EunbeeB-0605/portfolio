// 작품 상세, 개별 제작 툴 페이지와 관리자 미리보기가 함께 사용하는 뷰어.
(() => {
  'use strict';

  const popup = document.createElement('dialog');
  popup.className = 'image-popup';
  popup.setAttribute('aria-label', '이미지 크게 보기');
  popup.innerHTML = '<button type="button" class="media-close" aria-label="확대 이미지 닫기" autofocus></button><div class="image-scroll"><img alt=""></div>';
  document.body.append(popup);
  const picture = popup.querySelector('img');
  const scroller = popup.querySelector('.image-scroll');
  popup.querySelector('button').onclick = () => popup.close();
  scroller.onclick = e => {
    if (e.target !== picture) { popup.close(); return; }
    const rect = picture.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    if (popup.classList.toggle('zoomed')) {
      scroller.scrollLeft = x * picture.width - scroller.clientWidth / 2;
      scroller.scrollTop = y * picture.height - scroller.clientHeight / 2;
    }
  };
  popup.onclose = () => {
    popup.classList.remove('zoomed');
    picture.removeAttribute('src');
  };

  function enableImages(root) {
    for (const img of root.querySelectorAll('img')) {
      // 목록 카드와 관리자 파일 교체 버튼은 본래 동작을 유지한다.
      if (img.closest('.card, .cover-box, .pcard-thumb, .image-popup, .zoom-image')) continue;
      const trigger = img.closest('button, a') || img;
      if (trigger.tagName === 'A') trigger.removeAttribute('href');
      if (trigger.tagName !== 'BUTTON') {
        trigger.setAttribute('role', 'button');
        trigger.tabIndex = 0;
        trigger.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger.click(); }
        });
      }
      trigger.classList.add('zoom-image');
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-label', (img.alt || '이미지') + ' 크게 보기');
      trigger.addEventListener('click', () => {
        picture.alt = img.alt;
        picture.src = img.currentSrc || img.src;
        popup.showModal();
      });
    }
  }

  // 확대할 때 iframe을 옮기거나 다시 만들면 진행 중이던 프로토타입이 초기화된다.
  let expanded = null;
  function shrink() {
    if (!expanded) return;
    const box = expanded;
    expanded = null;
    box.classList.remove('is-expanded');
    box.querySelector('.proto-expand').focus({ preventScroll: true });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && expanded) { e.preventDefault(); shrink(); }
  });
  window.addEventListener('message', e => {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.type === 'beyound-proto-escape' && expanded?.querySelector('iframe').contentWindow === e.source) {
      shrink();
    }
    const { type, w, h } = e.data;
    if (type !== 'beyound-proto-size' || !(w > 0 && h > 0)) return;
    for (const frame of document.querySelectorAll('.proto-stage iframe[data-auto]')) {
      if (frame.contentWindow === e.source) frame.closest('.block-proto').style.setProperty('--ar', w / h);
    }
  });

  function player(b, process) {
    const view = document.createElement('div');
    view.className = 'proto-view';
    view.innerHTML = `
      <div class="proto-controls">
        <button type="button" class="proto-expand">크게 보기</button>
      </div>
      <div class="block-proto">
        <div class="proto-stage">
          <iframe allow="fullscreen"></iframe>
          <button type="button" class="media-close" aria-label="프로토타입 확대 닫기"></button>
        </div>
      </div>`;
    const controls = view.querySelector('.proto-controls');
    const box = view.querySelector('.block-proto');
    const frame = view.querySelector('iframe');
    const expand = view.querySelector('.proto-expand');
    const dismiss = view.querySelector('.media-close');
    const query = new URLSearchParams({ embed: '1', src: new URL(b.src, document.baseURI).href });
    if (b.restart === 'left') query.set('restart', 'left');
    frame.title = b.alt || 'Beyound 프로토타입';
    frame.loading = 'lazy';
    if (+b.width > 0 && +b.height > 0) box.style.setProperty('--ar', b.width / b.height);
    else frame.dataset.auto = '1';
    frame.src = 'viewer/ProtoViewer.html?' + query;
    expand.onclick = () => {
      expanded = view;
      view.classList.add('is-expanded');
      dismiss.focus({ preventScroll: true });
    };
    dismiss.onclick = shrink;

    if (process) {
      const modes = document.createElement('div');
      modes.className = 'proto-modes';
      modes.innerHTML = '<button type="button" aria-pressed="true">직접 조작</button><button type="button" aria-pressed="false">제작 과정 GIF</button>';
      const [play, record] = modes.children;
      const changeMode = recording => {
        play.setAttribute('aria-pressed', String(!recording));
        record.setAttribute('aria-pressed', String(recording));
        expand.hidden = box.hidden = recording;
        process.hidden = !recording;
      };
      play.onclick = () => changeMode(false);
      record.onclick = () => changeMode(true);
      controls.prepend(modes);
      process.hidden = true;
      view.append(process);
    }
    return view;
  }

  function close() {
    if (popup.open) popup.close();
    shrink();
  }
  window.PortfolioMedia = { enableImages, player, close };
  // 개별 제작 툴 페이지는 정적인 이미지로 구성된다.
  if (document.currentScript.hasAttribute('data-standalone')) enableImages(document.querySelector('main'));
})();
