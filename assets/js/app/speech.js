/* Kelime — telaffuz (konuşma sentezi) (assets/js/app/speech.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Telaffuz ---------- */
  var voices = [];
  var speechUnlocked = false;

  function loadVoices() {
    if (!CAN_SPEAK) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }

  function speak(text, lang, fromGesture) {
    if (!CAN_SPEAK) return;
    if (fromGesture) speechUnlocked = true;
    try {
      if (!voices.length) loadVoices();
      var synth = window.speechSynthesis;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (LANGS[lang] || LANGS.en).speech;
      var rateVal = 0.92;
      for (var r = 0; r < RATES.length; r++) if (RATES[r].id === db.settings.rate) rateVal = RATES[r].value;
      u.rate = rateVal;
      var prefix = lang || 'en';
      var pick = null;
      for (var i = 0; i < voices.length; i++) {
        var vl = (voices[i].lang || '').toLowerCase();
        if (vl.indexOf(prefix) === 0) { pick = voices[i]; if (voices[i].localService) break; }
      }
      if (pick) u.voice = pick;
      synth.speak(u);
    } catch (e) { /* ses yoksa sessizce geç */ }
  }

  if (CAN_SPEAK) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

