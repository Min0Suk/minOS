(() => {
  'use strict';

  const root = document.documentElement;
  const desktop = document.getElementById('desktop');
  const windows = [...document.querySelectorAll('.window[data-window]')];
  const taskbarApps = document.getElementById('taskbarApps');
  const startButton = document.getElementById('startButton');
  const startMenu = document.getElementById('startMenu');
  const eraPreview = document.getElementById('eraPreview');
  const eraPreviewName = document.getElementById('eraPreviewName');
  const applyEraButton = document.getElementById('applyEra');
  const trayEra = document.getElementById('trayEra');
  const toast = document.getElementById('toast');
  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;

  const eraNames = {
    modern: '2022–PRESENT · WINDOWS 11 DESKTOP',
    win10: '2015–2021 · WINDOWS 10 DESKTOP',
    win7: '2009–2012 · WINDOWS 7 / OFFICE 2010 ERA'
  };
  const windowIcons = {
    'about-window': '◉', 'projects-window': '▰', 'timeline-window': '◷',
    'toolbox-window': '▦', 'contact-window': '✉', 'sync-window': '↔',
    'pet-window': '⌂', 'emoot-window': '✳', 'scratch-window': '●'
  };
  let highestZ = 40;
  let selectedEra = root.dataset.era || 'modern';
  let toastTimeout;

  const translations = {
    en: {
      topbar_context: 'Windows 11 desktop · personal workspace', system_online: 'SYSTEM ONLINE',
      desktop_eyebrow: 'A PORTFOLIO IN WINDOWS', desktop_title: 'Curiosity, <em>in progress.</em>',
      desktop_subtitle: 'A few windows into the work, experiments, and experiences that shape how I think.',
      icon_about: 'About Me', icon_projects: 'Projects', icon_timeline: 'Timeline', icon_toolbox: 'Toolbox', icon_contact: 'Contact',
      desktop_hint: 'Select an icon · Drag windows · Explore the timeline',
      about_titlebar: 'About Min — Readme', open_to_work: 'OPEN TO OPPORTUNITIES', about_greeting: "HELLO, I'M",
      about_role: 'Business, technology, and systems — connected.',
      about_copy: 'I’m a University of Toronto graduate in Digital Enterprise Management with an Economics minor. I’m interested in the space where business needs become better systems: understanding a problem, mapping how work happens, and using data and technology to make the next step clearer.',
      about_copy_2: 'My path has moved from early curiosity about programming to product and program work, and now to building practical projects with code, data, and APIs. I like learning by making — then documenting what I learn so other people can use it.',
      explore_work: 'Explore my work', view_timeline: 'View timeline', about_footer: 'CURRENT FOCUS', career_label: 'WHAT I’M WORKING TOWARD', curiosity_copy: 'I’m naturally curious about what happens between the steps — how people, information, and tools connect, and where a small improvement can make the whole experience clearer.', back_to_projects: 'All projects',
      projects_titlebar: 'Selected Work — Projects', selected_work_label: 'SELECTED WORK', projects_heading: 'Things I’ve worked on<span class="accent-period">.</span>',
      projects_intro: 'A mix of hands-on builds, product work, and the early experiments that started it all. Select a card to open its own window.',
      status_in_progress: 'IN PROGRESS', status_building: 'BUILDING', status_experience: 'EXPERIENCE', status_origin: 'THE BEGINNING',
      project_sync_short: 'A retail systems case simulation exploring how orders and inventory stay consistent across services.',
      project_sync_foot: 'SYSTEMS ANALYSIS · E-COMMERCE', project_pet_short: 'A shared space for each pet, where everyone contributes to one common timeline.',
      project_pet_foot: 'PRODUCT THINKING · NATIVE IOS', project_emoot_short: 'Supporting program development around emotional intelligence and financial confidence for young Canadians.',
      project_emoot_foot: 'PROGRAM DEVELOPMENT · USER INSIGHT', project_scratch_short: 'An early introduction to programming through Scratch — where logic became something I could play with.',
      project_scratch_foot: 'EARLY LEARNING · CREATIVE COMPUTING', projects_note: 'Project status is shown transparently: work in progress, learning experiments, and experience are labelled as such.',
      timeline_titlebar: 'Timeline — System Restore', timeline_label: 'A WORK IN PROGRESS, OVER TIME', timeline_heading: 'Every version leaves a trace<span class="accent-period">.</span>',
      timeline_intro: 'Explore a point in the timeline to preview the desktop style of that era. The work opens in its own period-inspired window.',
      apply_era: 'Preview this desktop era ↗', tl_scratch_title: 'A first spark', tl_scratch_desc: 'Elementary school · Scratch programming',
      tl_emoot_title: 'People, product, purpose', tl_emoot_desc: 'Startup experience · Emoot',
      tl_now_title: 'Connecting the systems', tl_now_desc: 'Business systems · Data · Product building',
      timeline_note: 'The operating-system visuals are creative interpretations of each period, not exact software recreations.',
      toolbox_titlebar: 'Toolbox — System Information', toolbox_label: 'TOOLS ARE A MEANS, NOT THE POINT',
      toolbox_heading: 'The way I work<span class="accent-period">.</span>',
      toolbox_intro: 'I’m building a practical toolkit around understanding business problems, working with data, and turning requirements into useful systems.',
      tool_data_title: 'Data & analysis', tool_data_desc: 'Exploring, structuring, and communicating information.',
      tool_systems_title: 'Systems & product', tool_systems_desc: 'Thinking through workflows, interfaces, and how services connect.',
      tool_collab_title: 'Delivery & collaboration', tool_collab_desc: 'Making work visible, organised, and easier to hand off.',
      principle_copy: 'I like getting close to the actual problem: who needs what, where the process breaks, and what a useful solution should make easier.',
      principle_caption: 'A PRACTICAL, BUSINESS-TO-TECH MINDSET', contact_titlebar: 'Contact — New Message', contact_label: 'LET’S CONNECT',
      contact_heading: 'Have a good problem to solve<span class="accent-period">?</span>',
      contact_intro: 'I’m interested in early-career opportunities and conversations around business systems, technology, data, and digital products.',
      contact_note: 'The most interesting work often starts with a conversation. Tell me what you’re building, improving, or trying to understand.',
      start_subtitle: 'Personal workspace', start_apps: 'PINNED', sync_lead: 'A realistic business-systems case simulation: how should an e-commerce platform keep order and inventory data consistent across connected services?',
      problem_heading: 'The problem space', sync_problem: 'Separate services can fall out of sync. A customer may place an order while stock data is stale, duplicated, or updated late. The project explores the business rules and data flow needed to reduce those gaps.',
      approach_heading: 'My approach', sync_approach: 'Map the workflow and edge cases first, define the data model and API contract, then implement and test a small working flow with SQL and Python.',
      scope_label: 'CASE SIMULATION · NOT CLIENT WORK', pet_lead: 'A pet-care app concept built around one shared space for each pet, with everyone contributing to the same timeline.',
      pet_mock_caption: 'CONCEPTUAL UI PREVIEW', pet_focus_heading: 'Product focus',
      pet_focus: 'The core product decision is a shared pet space rather than separate personal logs. It is designed around continuity: everyone involved can see and contribute to the same record.',
      pet_build_heading: 'What I’m building', pet_build: 'A native SwiftUI project. The work includes shaping the app structure, implementing screens, and learning the iOS development workflow through iteration.',
      emoot_subtitle: 'Social impact program development',
      emoot_lead: 'A program focused on emotional intelligence and financial confidence for young Canadians, including a Savings Goal experience.',
      emoot_card_1: 'Experience design', emoot_card_1_desc: 'Contributed to Figma prototype work around the user-facing experience.',
      emoot_card_2: 'User insight', emoot_card_2_desc: 'Prepared user-testing interview plans to help explore needs and feedback.',
      emoot_card_3: 'Program coordination', emoot_card_3_desc: 'Supported documentation, timelines, and progress-recognition ideas.',
      emoot_learning_heading: 'What I learned', emoot_learning: 'Product work is not only about the interface. It also depends on understanding people, coordinating moving parts, and making progress visible to a team.',
      emoot_relevance_heading: 'Why it matters', emoot_relevance: 'This experience shaped how I approach business and technology problems: start with the person and the process, then choose the tool.',
      experience_note: 'SELECTED EXPERIENCE', scratch_heading: 'Before I knew what code could do<span class="accent-period">.</span>',
      scratch_lead: 'My first experience with programming was through Scratch. It made logic feel tangible: snap blocks together, give instructions, and see something happen on screen.',
      scratch_memory_heading: 'A small beginning', scratch_memory: 'I remember the appeal of making a character respond to instructions. It was an early lesson that software is built from small, understandable steps.',
      scratch_thread_heading: 'The thread that continued', scratch_thread: 'The tools have changed, but the curiosity is similar: understand the rules, connect the pieces, test what happens, and keep iterating.',
      memory_note: 'A PERSONAL MILESTONE, NOT A FORMAL PROJECT'
    },
    ko: {
      topbar_context: 'Windows 11 데스크톱 · 개인 워크스페이스', system_online: '시스템 온라인',
      desktop_eyebrow: 'WINDOWS 안에 담은 포트폴리오', desktop_title: '호기심은, <em>계속 진행 중.</em>',
      desktop_subtitle: '생각하는 방식에 영향을 준 작업, 실험, 경험을 몇 개의 창으로 소개합니다.',
      icon_about: '소개', icon_projects: '프로젝트', icon_timeline: '타임라인', icon_toolbox: '도구상자', icon_contact: '연락하기',
      desktop_hint: '아이콘 선택 · 창 이동 · 타임라인 탐색', about_titlebar: 'Min 소개 — Readme', open_to_work: '새로운 기회에 열려 있습니다',
      about_greeting: '안녕하세요, 저는', about_role: '비즈니스와 기술, 시스템을 연결합니다.',
      about_copy: '토론토대학교에서 Digital Enterprise Management를 전공하고 Economics를 부전공했습니다. 비즈니스의 요구가 더 나은 시스템으로 이어지는 과정에 관심이 있습니다. 문제를 이해하고, 업무가 진행되는 방식을 정리하고, 데이터와 기술로 다음 단계를 더 명확하게 만드는 일을 좋아합니다.',
      about_copy_2: '프로그래밍에 대한 어린 시절의 호기심에서 출발해 제품 및 프로그램 관련 경험을 쌓았고, 현재는 코드와 데이터, API를 활용한 실용적인 프로젝트를 만들고 있습니다. 직접 만들어 배우고, 배운 내용을 다른 사람도 활용할 수 있도록 기록하는 편입니다.',
      explore_work: '프로젝트 살펴보기', view_timeline: '타임라인 보기', about_footer: '현재 집중 분야', career_label: '앞으로 집중하고 싶은 분야', curiosity_copy: '단계와 단계 사이에서 어떤 일이 일어나는지에 관심이 많습니다. 사람과 정보, 도구가 어떻게 연결되는지 살펴보고 작은 개선으로 전체 경험을 더 명확하게 만드는 일을 좋아합니다.', back_to_projects: '전체 프로젝트',
      projects_titlebar: 'Selected Work — 프로젝트', selected_work_label: '주요 작업', projects_heading: '지금까지의 작업<span class="accent-period">.</span>',
      projects_intro: '직접 만드는 프로젝트, 제품 관련 경험, 그리고 모든 것의 시작이 된 초기 실험을 담았습니다. 카드를 선택하면 별도의 창이 열립니다.',
      status_in_progress: '진행 중', status_building: '개발 중', status_experience: '경험', status_origin: '시작점',
      project_sync_short: '이커머스 서비스 간 주문 및 재고 데이터의 일관성을 다루는 리테일 시스템 케이스 시뮬레이션입니다.',
      project_sync_foot: '시스템 분석 · 이커머스', project_pet_short: '반려동물별 하나의 공유 공간에서 모든 구성원이 같은 타임라인에 기록을 남기는 앱입니다.',
      project_pet_foot: '제품 기획 · 네이티브 iOS', project_emoot_short: '청년들의 감정 지능과 금융 자신감 향상을 위한 프로그램 개발을 지원했습니다.',
      project_emoot_foot: '프로그램 개발 · 사용자 인사이트', project_scratch_short: 'Scratch를 통해 처음 프로그래밍을 접했습니다. 논리를 직접 조작하고 실험할 수 있었던 경험입니다.',
      project_scratch_foot: '초기 학습 · 창의적 컴퓨팅', projects_note: '프로젝트 상태를 구분해 표시했습니다. 진행 중인 작업, 학습 목적의 실험, 실제 경험을 각각 명시합니다.',
      timeline_titlebar: 'Timeline — 시스템 복원', timeline_label: '시간에 따라 이어지는 작업', timeline_heading: '모든 버전에는 흔적이 남습니다<span class="accent-period">.</span>',
      timeline_intro: '타임라인의 한 시점을 선택해 당시의 데스크톱 스타일을 미리 볼 수 있습니다. 각 작업은 해당 시기의 디자인에서 영감을 받은 창으로 열립니다.',
      apply_era: '이 시기의 데스크톱 미리보기 ↗', tl_scratch_title: '첫 번째 호기심', tl_scratch_desc: '초등학교 시절 · Scratch 프로그래밍',
      tl_emoot_title: '사람, 제품, 목적', tl_emoot_desc: '스타트업 경험 · Emoot', tl_now_title: '시스템을 연결하다', tl_now_desc: '비즈니스 시스템 · 데이터 · 제품 개발',
      timeline_note: '운영체제 디자인은 각 시기에서 영감을 받은 창의적 해석이며, 실제 소프트웨어를 그대로 재현한 것은 아닙니다.',
      toolbox_titlebar: 'Toolbox — 시스템 정보', toolbox_label: '도구보다 중요한 것은 문제입니다',
      toolbox_heading: '일하는 방식<span class="accent-period">.</span>',
      toolbox_intro: '비즈니스 문제를 이해하고, 데이터를 다루고, 요구사항을 유용한 시스템으로 연결하기 위한 실무 도구를 발전시키고 있습니다.',
      tool_data_title: '데이터 및 분석', tool_data_desc: '정보를 탐색하고 구조화해 이해하기 쉽게 전달합니다.',
      tool_systems_title: '시스템 및 제품', tool_systems_desc: '업무 흐름, 인터페이스, 서비스 간 연결을 고민합니다.',
      tool_collab_title: '실행 및 협업', tool_collab_desc: '작업 과정을 공유하고 체계화해 인수인계를 쉽게 만듭니다.',
      principle_copy: '실제 문제에 가까이 다가가는 것을 좋아합니다. 누가 무엇을 필요로 하는지, 프로세스가 어디서 막히는지, 어떤 해결책이 일을 더 쉽게 만드는지 살펴봅니다.',
      principle_caption: '비즈니스와 기술을 연결하는 실용적 관점', contact_titlebar: 'Contact — 새 메시지', contact_label: '연결을 시작해요',
      contact_heading: '함께 풀어볼 문제가 있나요<span class="accent-period">?</span>',
      contact_intro: '비즈니스 시스템, 기술, 데이터, 디지털 제품과 관련된 주니어 포지션 및 다양한 대화에 관심이 있습니다.',
      contact_note: '흥미로운 일은 대화에서 시작되는 경우가 많습니다. 만들고 있거나 개선하고 있거나, 더 잘 이해하고 싶은 것이 있다면 이야기해 주세요.',
      start_subtitle: '개인 워크스페이스', start_apps: '고정된 앱', sync_lead: '이커머스 플랫폼이 연결된 서비스 간 주문 및 재고 데이터를 어떻게 일관되게 유지할 수 있을지 탐구하는 비즈니스 시스템 케이스 시뮬레이션입니다.',
      problem_heading: '문제 영역', sync_problem: '서로 분리된 서비스는 데이터가 어긋날 수 있습니다. 재고 데이터가 오래되었거나 중복되거나 늦게 업데이트된 상태에서 주문이 발생할 수 있습니다. 이 프로젝트는 이러한 차이를 줄이기 위한 비즈니스 규칙과 데이터 흐름을 살펴봅니다.',
      approach_heading: '접근 방식', sync_approach: '먼저 업무 흐름과 예외 상황을 정리하고, 데이터 모델과 API 계약을 정의한 뒤 SQL과 Python으로 작은 흐름을 구현하고 테스트합니다.',
      scope_label: '케이스 시뮬레이션 · 고객 프로젝트 아님', pet_lead: '반려동물마다 하나의 공유 공간을 만들고, 모든 구성원이 같은 타임라인에 참여하는 펫케어 앱입니다.',
      pet_mock_caption: '컨셉 UI 미리보기', pet_focus_heading: '제품의 핵심',
      pet_focus: '개인별 기록을 따로 관리하기보다 반려동물별 공유 공간을 만드는 것이 핵심 결정입니다. 관련된 모든 사람이 같은 기록을 확인하고 추가할 수 있도록 연속성에 초점을 맞췄습니다.',
      pet_build_heading: '현재 개발 내용', pet_build: 'SwiftUI 기반 네이티브 프로젝트입니다. 앱 구조를 설계하고 화면을 구현하며, 반복적인 개발 과정을 통해 iOS 개발 워크플로를 익히고 있습니다.',
      emoot_subtitle: '소셜 임팩트 프로그램 개발',
      emoot_lead: '캐나다 청년들의 감정 지능과 금융 자신감을 높이는 프로그램으로, Savings Goal 경험을 포함합니다.',
      emoot_card_1: '경험 설계', emoot_card_1_desc: '사용자 경험과 관련된 Figma 프로토타입 작업에 참여했습니다.',
      emoot_card_2: '사용자 인사이트', emoot_card_2_desc: '사용자 니즈와 피드백을 탐색하기 위한 테스트 인터뷰 계획을 준비했습니다.',
      emoot_card_3: '프로그램 운영 지원', emoot_card_3_desc: '문서화, 일정 관리, 진행 상황을 인정하는 아이디어를 지원했습니다.',
      emoot_learning_heading: '배운 점', emoot_learning: '제품 업무는 인터페이스만으로 완성되지 않습니다. 사람을 이해하고, 여러 작업을 조율하며, 팀이 진행 상황을 볼 수 있도록 만드는 일도 중요합니다.',
      emoot_relevance_heading: '이 경험의 의미', emoot_relevance: '비즈니스와 기술 문제를 접근하는 방식에 영향을 주었습니다. 도구를 선택하기 전에 사람과 프로세스부터 이해하는 것입니다.',
      experience_note: '주요 경험', scratch_heading: '코드의 가능성을 알기 전<span class="accent-period">.</span>',
      scratch_lead: '처음 프로그래밍을 접한 것은 Scratch를 통해서였습니다. 블록을 연결하고 명령을 내리면 화면에서 결과가 나타났습니다. 논리를 직접 만져볼 수 있었던 경험입니다.',
      scratch_memory_heading: '작은 시작', scratch_memory: '캐릭터가 명령에 반응하도록 만드는 과정이 재미있었습니다. 소프트웨어가 이해할 수 있는 작은 단계들로 만들어진다는 것을 처음 배운 경험이었습니다.',
      scratch_thread_heading: '계속 이어진 관심', scratch_thread: '도구는 달라졌지만 호기심은 비슷합니다. 규칙을 이해하고, 조각을 연결하고, 결과를 테스트하고, 계속 개선하는 과정입니다.',
      memory_note: '개인적인 성장의 한 지점 · 공식 프로젝트 아님'
    }
  };

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2100);
  }

  function setEra(era, updatePreview = true) {
    if (!eraNames[era]) return;
    root.dataset.era = era;
    selectedEra = era;
    if (trayEra) trayEra.textContent = eraNames[era].replace(/^[^·]+·\s*/, '').toUpperCase();
    if (updatePreview) updateEraPreview(era);
  }

  function updateEraPreview(era) {
    selectedEra = era;
    if (eraPreview) eraPreview.dataset.previewEra = era;
    if (eraPreviewName) eraPreviewName.textContent = eraNames[era] || eraNames.modern;
    document.querySelectorAll('[data-era-select], [data-era-preview]').forEach((item) => {
      const itemEra = item.dataset.eraSelect || item.dataset.eraPreview;
      item.classList.toggle('is-selected', itemEra === era);
    });
  }

  function focusWindow(win) {
    if (!win) return;
    highestZ += 1;
    win.style.zIndex = String(highestZ);
    windows.forEach((item) => item.classList.toggle('is-focused', item === win));
    updateTaskbar();
  }

  function openWindow(id, options = {}) {
    const win = document.getElementById(id);
    if (!win) return;

    if (isMobile()) {
      windows.forEach((item) => {
        if (item !== win) {
          item.classList.remove('is-open', 'is-minimized', 'is-focused');
          item.hidden = true;
        }
      });
    }

    win.hidden = false;
    win.classList.remove('is-minimized');
    win.classList.add('is-open');
    if (win.dataset.era && options.applyEra !== false) setEra(win.dataset.era);
    focusWindow(win);
    closeStartMenu();
    updateMobileNav(id);
    updateTaskbar();

    if (isMobile() && options.scroll !== false) {
      window.requestAnimationFrame(() => win.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }

  function closeWindow(win) {
    if (!win) return;
    win.classList.remove('is-open', 'is-minimized', 'is-focused', 'is-maximized');
    win.hidden = true;
    win.style.zIndex = '';
    updateTaskbar();
    const next = windows.filter((item) => item.classList.contains('is-open') && !item.classList.contains('is-minimized')).sort((a, b) => Number(b.style.zIndex || 0) - Number(a.style.zIndex || 0))[0];
    if (next) focusWindow(next);
    else if (isMobile()) openWindow('about-window', { applyEra: false, scroll: false });
    updateMobileNav(next ? next.id : (isMobile() ? 'about-window' : ''));
  }

  function minimizeWindow(win) {
    if (!win) return;
    win.classList.add('is-minimized');
    win.classList.remove('is-focused');
    const next = windows.filter((item) => item !== win && item.classList.contains('is-open') && !item.classList.contains('is-minimized')).sort((a, b) => Number(b.style.zIndex || 0) - Number(a.style.zIndex || 0))[0];
    if (next) focusWindow(next);
    updateTaskbar();
  }

  function toggleMaximize(win) {
    if (!win) return;
    win.classList.toggle('is-maximized');
    focusWindow(win);
  }

  function updateTaskbar() {
    if (!taskbarApps) return;
    taskbarApps.replaceChildren();
    const open = windows.filter((win) => win.classList.contains('is-open'));
    open.forEach((win) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'taskbar-app';
      if (!win.classList.contains('is-minimized') && win.classList.contains('is-focused')) button.classList.add('is-active');
      button.classList.add('is-open');
      button.dataset.task = win.id;
      button.setAttribute('aria-label', `Switch to ${win.querySelector('.window-title')?.textContent.trim() || 'window'}`);
      const glyph = document.createElement('span');
      glyph.textContent = windowIcons[win.id] || '□';
      const indicator = document.createElement('i');
      button.append(glyph, indicator);
      taskbarApps.append(button);
    });
  }

  function updateMobileNav(activeId) {
    document.querySelectorAll('.mobile-launcher [data-open]').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.open === activeId);
    });
  }

  function closeStartMenu() {
    if (!startMenu || !startButton) return;
    startMenu.hidden = true;
    startButton.setAttribute('aria-expanded', 'false');
  }

  function toggleStartMenu() {
    if (!startMenu || !startButton || isMobile()) return;
    const shouldOpen = startMenu.hidden;
    startMenu.hidden = !shouldOpen;
    startButton.setAttribute('aria-expanded', String(shouldOpen));
  }

  function updateClock() {
    const now = new Date();
    const time = document.getElementById('clockTime');
    const date = document.getElementById('clockDate');
    if (time) time.textContent = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(now);
    if (date) date.textContent = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(now);
  }

  function applyLanguage(language) {
    const dictionary = translations[language] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.innerHTML = dictionary[key];
    });
    root.lang = language;
    const toggle = document.getElementById('languageToggle');
    if (toggle) {
      toggle.innerHTML = language === 'en' ? 'EN <span>/</span> KR' : 'KR <span>/</span> EN';
      toggle.setAttribute('aria-label', language === 'en' ? 'Switch to Korean' : 'Switch to English');
    }
    try { localStorage.setItem('minPortfolioLanguage', language); } catch (_) { /* Storage may be unavailable. */ }
  }

  // Open windows from desktop icons, app launchers, project cards, and buttons.
  document.addEventListener('click', (event) => {
    const openButton = event.target.closest('[data-open]');
    if (openButton) {
      openWindow(openButton.dataset.open);
      return;
    }

    const closeButton = event.target.closest('[data-close]');
    if (closeButton) {
      closeWindow(closeButton.closest('.window'));
      return;
    }

    const minimizeButton = event.target.closest('[data-minimize]');
    if (minimizeButton) {
      minimizeWindow(minimizeButton.closest('.window'));
      return;
    }

    const maximizeButton = event.target.closest('[data-maximize]');
    if (maximizeButton) {
      toggleMaximize(maximizeButton.closest('.window'));
      return;
    }

    const taskButton = event.target.closest('[data-task]');
    if (taskButton) {
      const win = document.getElementById(taskButton.dataset.task);
      if (win?.classList.contains('is-minimized')) openWindow(win.id, { applyEra: false });
      else if (win) focusWindow(win);
      return;
    }

    const eraPreviewButton = event.target.closest('[data-era-preview]');
    if (eraPreviewButton) {
      updateEraPreview(eraPreviewButton.dataset.eraPreview);
      return;
    }

    const eraEntry = event.target.closest('[data-era-select]');
    if (eraEntry) {
      const era = eraEntry.dataset.eraSelect;
      updateEraPreview(era);
      setEra(era, false);
      if (eraEntry.dataset.entryOpen) openWindow(eraEntry.dataset.entryOpen);
      return;
    }
  });

  const startSearch = document.getElementById('startSearch');
  if (startSearch) {
    startSearch.addEventListener('input', () => {
      const query = startSearch.value.trim().toLocaleLowerCase();
      document.querySelectorAll('.start-menu-grid [data-open]').forEach((button) => {
        button.hidden = !button.textContent.toLocaleLowerCase().includes(query);
      });
    });
  }

  if (startButton) startButton.addEventListener('click', toggleStartMenu);
  document.addEventListener('click', (event) => {
    if (!event.target.closest('#startMenu') && !event.target.closest('#startButton')) closeStartMenu();
  });

  if (applyEraButton) {
    applyEraButton.addEventListener('click', () => {
      setEra(selectedEra);
      showToast(`${eraNames[selectedEra]} applied`);
    });
  }

  const languageToggle = document.getElementById('languageToggle');
  if (languageToggle) {
    let currentLanguage = 'en';
    try {
      const saved = localStorage.getItem('minPortfolioLanguage');
      if (saved === 'ko' || saved === 'en') currentLanguage = saved;
    } catch (_) { /* Storage may be unavailable. */ }
    applyLanguage(currentLanguage);
    languageToggle.addEventListener('click', () => {
      currentLanguage = currentLanguage === 'en' ? 'ko' : 'en';
      applyLanguage(currentLanguage);
    });
  }

  // Native-feeling pointer dragging for desktop windows. Mobile uses a page layout instead.
  let dragState = null;
  document.querySelectorAll('.window-titlebar.drag-handle').forEach((bar) => {
    bar.addEventListener('pointerdown', (event) => {
      if (isMobile() || event.target.closest('.window-controls')) return;
      const win = bar.closest('.window');
      if (!win || win.classList.contains('is-maximized')) return;
      focusWindow(win);
      const rect = win.getBoundingClientRect();
      const desktopRect = desktop.getBoundingClientRect();
      dragState = {
        win, bar,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        desktopRect,
        width: rect.width,
        height: rect.height
      };
      bar.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    bar.addEventListener('pointermove', (event) => {
      if (!dragState || dragState.bar !== bar) return;
      const { win, offsetX, offsetY, desktopRect, width, height } = dragState;
      const maxLeft = Math.max(0, desktopRect.width - width);
      const maxTop = Math.max(54, desktopRect.height - 110);
      const left = Math.max(0, Math.min(maxLeft, event.clientX - desktopRect.left - offsetX));
      const top = Math.max(52, Math.min(maxTop, event.clientY - desktopRect.top - offsetY));
      win.style.left = `${left}px`;
      win.style.top = `${top}px`;
      win.style.right = 'auto';
      win.style.bottom = 'auto';
    });
    const endDrag = () => { if (dragState?.bar === bar) dragState = null; };
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
  });

  // Focus a window when its surface is selected.
  windows.forEach((win) => {
    win.addEventListener('pointerdown', () => focusWindow(win));
  });

  // Timeline selection without opening an item can be made with keyboard as well.
  document.querySelectorAll('[data-era-select]').forEach((entry) => {
    entry.addEventListener('keydown', (event) => {
      if (event.key === ' ') {
        event.preventDefault();
        entry.click();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeStartMenu();
      const focused = windows.find((win) => win.classList.contains('is-focused') && win.classList.contains('is-open'));
      if (focused) closeWindow(focused);
    }
    if ((event.ctrlKey || event.metaKey) && /^[1-5]$/.test(event.key)) {
      const ids = ['about-window', 'projects-window', 'timeline-window', 'toolbox-window', 'contact-window'];
      openWindow(ids[Number(event.key) - 1]);
    }
  });

  window.addEventListener('resize', () => {
    if (isMobile()) {
      windows.forEach((win) => {
        win.classList.remove('is-maximized');
        win.style.left = '';
        win.style.top = '';
        win.style.right = '';
        win.style.bottom = '';
      });
      const visible = windows.filter((win) => win.classList.contains('is-open') && !win.classList.contains('is-minimized'));
      visible.slice(0, -1).forEach((win) => { win.classList.remove('is-open'); win.hidden = true; });
      updateMobileNav(visible.at(-1)?.id || '');
    }
  });

  // Initial state and clock.
  setEra('modern');
  updateEraPreview('modern');
  updateTaskbar();
  updateClock();
  window.setInterval(updateClock, 30_000);
  updateMobileNav('about-window');
})();
