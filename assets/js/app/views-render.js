/* Kelime — render ve gezinme (assets/js/app/views-render.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  function render() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    if (ensureDaily()) saveDB();
    var html = '';
    if (state.view === 'quiz' && state.quiz) html = quizHTML();
    else if (state.view === 'result' && state.quiz) html = resultHTML();
    else if (state.view === 'cards' && state.cards) html = cardHTML();
    else if (state.view === 'list' && state.levelId) html = listHTML();
    else if (state.view === 'stats') html = statsHTML();
    else if (state.view === 'settings') html = settingsHTML();
    else if (state.view === 'speaking') html = speakingHTML();
    else if (state.view === 'cloze') html = clozeHTML();
    else if (state.view === 'grammar') html = grammarHTML();
    else html = homeHTML();
    app.innerHTML = html;
    if (state.view === 'grammar' && state.grammar.phase === 'lesson') initLessonTrack();
    if (state.view === 'settings') refreshStorageStatus();

    if (state.view === 'quiz' && state.quiz && state.quiz.exam) {
      updateTimerLabel();
      state.tick = setInterval(updateTimerLabel, 1000);
    }

    if (state.view === 'quiz' && state.quiz && !state.quiz.answered) {
      var q = currentQ();
      if (q) {
        if (core.isTypedQtype(q.qtype) && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
          var wi = document.getElementById('write-input');
          if (wi) wi.focus();
        }
        if ((q.qtype === 'listen' || q.qtype === 'dictate') && speechUnlocked) {
          speak(cleanWord(q.w), levelById(q.levelId).lang);
        }
      }
    }
  }

  function rememberHomeScroll() {
    if (state.view === 'home' || state.view === 'list' || state.view === 'stats' || state.view === 'settings') {
      state.homeScroll = window.scrollY || 0;
    }
  }

  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (e) { /* yok say */ }
  }

  function pushHistory() {
    try {
      if (!(window.history.state && window.history.state.kelime)) {
        window.history.pushState({ kelime: 1 }, '');
      }
    } catch (e) { /* yok say */ }
  }

  function showHome() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    state.navOpen = false;
    state.view = 'home';
    render();
    try { window.scrollTo(0, state.homeScroll || 0); } catch (e) { /* yok say */ }
  }

  function goHome() {
    state.navOpen = false;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (window.history.state && window.history.state.kelime) {
      // Geçmişten geri dönünce popstate ana sayfayı çizer.
      window.history.back();
    } else {
      showHome();
    }
  }

  function openSub(view) {
    state.navOpen = false;
    rememberHomeScroll();
    state.view = view;
    pushHistory();
    scrollTop();
    render();
  }

