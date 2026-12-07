/* =========================================================
   İlkAn — Ana Uygulama Denetleyicisi (TR / EN Çift Dilli)
   ========================================================= */
(function (global) {
  'use strict';

  var Data = global.IlkAnData;
  var I18n = global.IlkAnI18n;
  var Anim = global.IlkAnAnimations;
  var Audio = global.IlkAnAudio;

  var state = {
    mode: 'emergency',
    learnTab: 'bodymap',
    currentNodeId: null,
    history: [],
    animSpeed: '1',
    currentAnimKey: 'check-response',
    selectedZone: 'chest',
    cprRunning: false,
    cprHandsOnly: false,
    cprCount: 0,
    cprCycle: 1,
    activeTimerId: null,
    gpsStatus: 'default',
    gpsCoords: null,
    sim: {
      screen: 'intro',
      index: 0,
      score: 0,
      remainingMs: 10000,
      intervalId: null,
      locked: false,
      selectedIdx: null,
      results: []
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  /* -------------------- TEMİZLİK -------------------- */
  function stopActiveWidgets() {
    Audio.stopCprMetronome();
    state.cprRunning = false;
    if (state.activeTimerId) {
      global.clearInterval(state.activeTimerId);
      state.activeTimerId = null;
    }
  }

  function stopSimulatorTimer() {
    if (state.sim.intervalId) {
      global.clearInterval(state.sim.intervalId);
      state.sim.intervalId = null;
    }
  }

  /* -------------------- DİL DEĞİŞTİRME -------------------- */
  function applyLanguageAndRefresh(newLang) {
    var lang = I18n.setLang(newLang);
    I18n.applyStaticTranslations();

    renderEmergencyGrid();

    if (state.currentNodeId && !$('emergency-flow').hidden) {
      openNode(state.currentNodeId, false, true);
    }

    if (state.mode === 'learn') {
      syncLearnHeader();
      renderBodyMapView();
      if (state.learnTab === 'simulator') {
        if (state.sim.screen === 'active') {
          refreshSimTextOnly();
        } else if (state.sim.screen === 'results') {
          showSimResults();
        }
      }
    }

    refreshGpsText();
    updateOperatorScript(state.currentNodeId ? I18n.getNode(Data.NODES[state.currentNodeId]) : null);
  }

  /* -------------------- MOD DEĞİŞTİRME -------------------- */
  function getEmergencyById(id) {
    for (var i = 0; i < Data.EMERGENCIES.length; i += 1) {
      if (Data.EMERGENCIES[i].id === id) return Data.EMERGENCIES[i];
    }
    return null;
  }

  function syncLearnHeader() {
    var isSim = state.learnTab === 'simulator';
    var crumbText = I18n.t(isSim ? 'learn_crumb_sim' : 'learn_crumb_bodymap');
    var headingText = I18n.t(isSim ? 'learn_heading_sim' : 'learn_heading_bodymap');
    var subText = I18n.t(isSim ? 'learn_sub_sim' : 'learn_sub_bodymap');

    if ($('learn-active-subtab')) $('learn-active-subtab').textContent = crumbText;
    if ($('learn-heading')) $('learn-heading').textContent = headingText;
    if ($('learn-sub')) $('learn-sub').textContent = subText;

    if (state.mode === 'learn') {
      document.title = headingText + ' — İlkAn';
    }
  }

  function switchMode(mode) {
    mode = mode === 'learn' ? 'learn' : 'emergency';
    state.mode = mode;
    stopActiveWidgets();
    stopSimulatorTimer();

    var sections = {
      emergency: $('view-emergency'),
      learn: $('view-learn')
    };

    Object.keys(sections).forEach(function (key) {
      if (sections[key]) {
        sections[key].hidden = key !== mode;
        sections[key].classList.toggle('is-active', key === mode);
      }
    });

    document.querySelectorAll('.mode-tab, .mobile-bar-btn[data-mode]').forEach(function (btn) {
      var active = btn.getAttribute('data-mode') === mode;
      btn.classList.toggle('is-active', active);
      if (btn.hasAttribute('aria-selected')) {
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      }
    });

    if (mode === 'learn') {
      syncLearnHeader();
      renderBodyMapView();
    } else if (state.currentNodeId && !$('emergency-flow').hidden && Data.NODES[state.currentNodeId]) {
      var activeNode = I18n.getNode(Data.NODES[state.currentNodeId]);
      var rawEm = getEmergencyById(activeNode.scenarioId);
      var em = rawEm ? I18n.getEmergency(rawEm) : null;
      document.title = (em ? em.title : activeNode.scenarioTitle) + ' — İlkAn';
    } else {
      document.title = I18n.t('page_title');
    }
  }

  /* -------------------- ACİL MOD ANA EKRAN -------------------- */
  function renderEmergencyGrid() {
    var grid = $('emergency-grid');
    if (!grid) return;

    grid.innerHTML = Data.EMERGENCIES.map(function (rawItem) {
      var item = I18n.getEmergency(rawItem);
      return (
        '<button type="button" class="emergency-card" role="listitem" data-emergency-id="' + item.id + '" ' +
        'style="--card-accent:' + item.accent + '; --card-soft:' + item.soft + ';">' +
          '<div class="emergency-card-top">' +
            '<span class="emergency-icon-box" aria-hidden="true">' + item.iconSvg + '</span>' +
            '<span class="emergency-arrow" aria-hidden="true">→</span>' +
          '</div>' +
          '<div>' +
            '<h2>' + item.title + '</h2>' +
            '<p>' + item.subtitle + '</p>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    grid.querySelectorAll('.emergency-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var id = card.getAttribute('data-emergency-id');
        startEmergency(id);
      });
    });
  }

  function startEmergency(emergencyId) {
    var found = null;
    for (var i = 0; i < Data.EMERGENCIES.length; i += 1) {
      if (Data.EMERGENCIES[i].id === emergencyId) {
        found = Data.EMERGENCIES[i];
        break;
      }
    }
    if (!found) return;
    switchMode('emergency');
    state.history = [];
    openNode(found.startNodeId, false, false);
  }

  function showEmergencyHome() {
    stopActiveWidgets();
    state.currentNodeId = null;
    state.history = [];
    $('emergency-flow').hidden = true;
    $('emergency-home').hidden = false;
    document.title = I18n.t('page_title');
    updateOperatorScript(null);
  }

  function openNode(nodeId, pushHistory, silentRefresh) {
    var rawNode = Data.NODES[nodeId];
    if (!rawNode) {
      showEmergencyHome();
      return;
    }
    var node = I18n.getNode(rawNode);

    stopActiveWidgets();

    if (pushHistory && state.currentNodeId && state.currentNodeId !== nodeId) {
      state.history.push(state.currentNodeId);
    }
    state.currentNodeId = nodeId;

    $('emergency-home').hidden = true;
    $('emergency-flow').hidden = false;

    var rawEm = getEmergencyById(node.scenarioId);
    var em = rawEm ? I18n.getEmergency(rawEm) : null;
    var flowEl = $('emergency-flow');
    if (flowEl && rawEm) {
      flowEl.style.setProperty('--scenario-accent', rawEm.accent);
      flowEl.style.setProperty('--scenario-soft', rawEm.soft);
    }
    if ($('flow-scenario-icon')) {
      $('flow-scenario-icon').innerHTML = rawEm ? rawEm.iconSvg : '';
    }
    var headingTitle = em ? em.title : node.scenarioTitle;
    if ($('flow-scenario-heading')) {
      $('flow-scenario-heading').textContent = headingTitle;
    }
    $('flow-scenario-badge').textContent = node.scenarioTitle;
    $('flow-step-label').textContent = node.stepLabel;
    $('flow-progress-fill').style.width = (node.progress || 50) + '%';
    $('flow-back-label').textContent = state.history.length > 0 ? I18n.t('flow_prev_step') : I18n.t('flow_all_cases');
    if ($('flow-home-btn')) {
      $('flow-home-btn').hidden = state.history.length === 0;
    }
    document.title = headingTitle + ' — İlkAn';

    $('node-title').textContent = node.title;
    var subEl = $('node-subtitle');
    if (node.subtitle) {
      subEl.textContent = node.subtitle;
      subEl.hidden = false;
    } else {
      subEl.hidden = true;
    }

    renderStageAnimation(node.animation, false);
    $('anim-caption').textContent = node.caption || '';

    var qBox = $('node-question-actions');
    var bulletsEl = $('node-bullets');
    var actionFooter = $('node-action-footer');

    if (node.type === 'question') {
      qBox.hidden = false;
      bulletsEl.hidden = true;
      actionFooter.hidden = true;

      function applyTriageTone(btn, tone) {
        btn.classList.remove('triage-btn--yes', 'triage-btn--no', 'triage-btn--blue');
        var icon = btn.querySelector('.triage-icon');
        if (tone === 'danger') {
          btn.classList.add('triage-btn--no');
          if (icon) icon.textContent = '!';
        } else if (tone === 'neutral') {
          btn.classList.add('triage-btn--blue');
          if (icon) icon.textContent = '→';
        } else {
          btn.classList.add('triage-btn--yes');
          if (icon) icon.textContent = '✓';
        }
      }

      applyTriageTone($('btn-answer-yes'), node.yesTone || 'safe');
      applyTriageTone($('btn-answer-no'), node.noTone || 'danger');

      $('yes-label').textContent = node.yesLabel || I18n.t('default_yes');
      $('yes-sub').textContent = node.yesSub || '';
      $('no-label').textContent = node.noLabel || I18n.t('default_no');
      $('no-sub').textContent = node.noSub || '';
    } else {
      qBox.hidden = true;
      bulletsEl.hidden = false;
      actionFooter.hidden = false;

      bulletsEl.innerHTML = (node.bullets || [])
        .map(function (b, idx) {
          return '<li><span class="bullet-num">' + (idx + 1) + '</span><span>' + b + '</span></li>';
        })
        .join('');

      $('next-btn-label').textContent = node.nextLabel || I18n.t('default_next_label');
      var altBtn = $('btn-action-alt');
      if (node.altNext) {
        altBtn.hidden = false;
        $('alt-btn-label').textContent = node.altLabel || I18n.t('default_alt_label');
      } else {
        altBtn.hidden = true;
      }
    }

    var dontDoBox = $('node-dont-do');
    if (node.dontDo) {
      dontDoBox.hidden = false;
      $('node-dont-do-text').textContent = node.dontDo;
    } else {
      dontDoBox.hidden = true;
    }

    renderNodeWidget(node.widget);
    updateOperatorScript(node);
  }

  function renderStageAnimation(animKey, manualBeat) {
    var canvas = $('animation-canvas');
    if (!canvas) return;
    state.currentAnimKey = animKey;
    canvas.innerHTML = Anim.renderManeuver(animKey, { manualBeat: manualBeat, lang: I18n.getLang() });
    applyAnimSpeed();
  }

  function applyAnimSpeed() {
    var root = document.documentElement;
    var svg = document.querySelector('#animation-canvas .svg-maneuver');
    if (state.animSpeed === 'pause') {
      if (svg) svg.classList.add('is-paused');
    } else {
      if (svg) svg.classList.remove('is-paused');
      root.style.setProperty('--anim-multiplier', state.animSpeed === '0.5' ? '2' : '1');
    }
  }

  /* -------------------- CANLI MEDİKAL ARAÇLAR (WIDGETS) -------------------- */
  function renderNodeWidget(widgetType) {
    var slot = $('node-widget-slot');
    if (!slot) return;

    if (!widgetType) {
      slot.hidden = true;
      slot.innerHTML = '';
      return;
    }
    slot.hidden = false;

    if (widgetType === 'cpr') {
      state.cprCount = 0;
      state.cprCycle = 1;
      slot.innerHTML =
        '<div class="cpr-widget-grid">' +
          '<div class="cpr-pulse-ring" id="cpr-pulse-ring">' +
            '<strong id="cpr-count-num">0</strong>' +
            '<span id="cpr-count-goal">' + (state.cprHandsOnly ? I18n.t('cpr_goal_hands_only') : I18n.t('cpr_goal')) + '</span>' +
          '</div>' +
          '<div class="cpr-status-col">' +
            '<span class="cpr-phase-label" id="cpr-phase-label">' + I18n.t('cpr_phase_ready') + '</span>' +
            '<div style="font-size:0.86rem;color:var(--ink-muted)">' + I18n.t('cpr_cycle_html', { cycle: state.cprCycle }) + '</div>' +
            '<div class="cpr-btn-row">' +
              '<button type="button" id="cpr-toggle-btn" class="widget-btn widget-btn--primary">' + I18n.t('cpr_start') + '</button>' +
              '<button type="button" id="cpr-mode-btn" class="widget-btn' + (state.cprHandsOnly ? ' is-active' : '') + '">' + I18n.t('cpr_hands_only_btn') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      $('cpr-toggle-btn').addEventListener('click', toggleCprMetronome);
      $('cpr-mode-btn').addEventListener('click', function () {
        state.cprHandsOnly = !state.cprHandsOnly;
        this.classList.toggle('is-active', state.cprHandsOnly);
        $('cpr-count-goal').textContent = state.cprHandsOnly ? I18n.t('cpr_goal_hands_only') : I18n.t('cpr_goal');
      });
    } else if (widgetType === 'heimlich-counter') {
      var backCount = 0;
      var thrustCount = 0;
      slot.innerHTML =
        '<div class="heimlich-phase-pills">' +
          '<button type="button" class="heimlich-pill is-active" id="pill-back">' + I18n.t('heimlich_pill_back') + ' <strong id="val-back">0/5</strong></button>' +
          '<button type="button" class="heimlich-pill" id="pill-thrust">' + I18n.t('heimlich_pill_thrust') + ' <strong id="val-thrust">0/5</strong></button>' +
        '</div>' +
        '<div class="cpr-btn-row">' +
          '<button type="button" id="btn-add-back" class="widget-btn widget-btn--primary">' + I18n.t('heimlich_add_back') + '</button>' +
          '<button type="button" id="btn-add-thrust" class="widget-btn">' + I18n.t('heimlich_add_thrust') + '</button>' +
        '</div>';

      $('pill-back').addEventListener('click', function () {
        this.classList.add('is-active');
        $('pill-thrust').classList.remove('is-active');
        renderStageAnimation('back-blows', false);
      });
      $('pill-thrust').addEventListener('click', function () {
        this.classList.add('is-active');
        $('pill-back').classList.remove('is-active');
        renderStageAnimation('heimlich', false);
      });
      $('btn-add-back').addEventListener('click', function () {
        backCount = (backCount % 5) + 1;
        $('val-back').textContent = backCount + '/5';
        $('pill-back').click();
        Audio.playFeedbackTone('step');
        if (backCount === 5) {
          $('pill-thrust').classList.add('is-active');
          $('pill-back').classList.remove('is-active');
          renderStageAnimation('heimlich', false);
        }
      });
      $('btn-add-thrust').addEventListener('click', function () {
        thrustCount = (thrustCount % 5) + 1;
        $('val-thrust').textContent = thrustCount + '/5';
        $('pill-thrust').click();
        Audio.playFeedbackTone('step');
      });
    } else if (widgetType === 'infant-counter') {
      var infantBackCount = 0;
      var infantChestCount = 0;
      slot.innerHTML =
        '<div class="heimlich-phase-pills">' +
          '<button type="button" class="heimlich-pill is-active" id="pill-infant-back">' + I18n.t('infant_pill_back') + ' <strong id="val-infant-back">0/5</strong></button>' +
          '<button type="button" class="heimlich-pill" id="pill-infant-chest">' + I18n.t('infant_pill_chest') + ' <strong id="val-infant-chest">0/5</strong></button>' +
        '</div>' +
        '<div class="cpr-btn-row">' +
          '<button type="button" id="btn-add-infant-back" class="widget-btn widget-btn--primary">' + I18n.t('infant_add_back') + '</button>' +
          '<button type="button" id="btn-add-infant-chest" class="widget-btn">' + I18n.t('infant_add_chest') + '</button>' +
        '</div>';

      $('pill-infant-back').addEventListener('click', function () {
        this.classList.add('is-active');
        $('pill-infant-chest').classList.remove('is-active');
        renderStageAnimation('infant-back-blows', false);
      });
      $('pill-infant-chest').addEventListener('click', function () {
        this.classList.add('is-active');
        $('pill-infant-back').classList.remove('is-active');
        renderStageAnimation('infant-chest-thrusts', false);
      });
      $('btn-add-infant-back').addEventListener('click', function () {
        infantBackCount = (infantBackCount % 5) + 1;
        $('val-infant-back').textContent = infantBackCount + '/5';
        $('pill-infant-back').click();
        Audio.playFeedbackTone('step');
        if (infantBackCount === 5) {
          $('pill-infant-chest').classList.add('is-active');
          $('pill-infant-back').classList.remove('is-active');
          renderStageAnimation('infant-chest-thrusts', false);
        }
      });
      $('btn-add-infant-chest').addEventListener('click', function () {
        infantChestCount = (infantChestCount % 5) + 1;
        $('val-infant-chest').textContent = infantChestCount + '/5';
        $('pill-infant-chest').click();
        Audio.playFeedbackTone('step');
      });
    } else if (widgetType === 'burn-timer') {
      var secondsLeft = 15 * 60;
      slot.innerHTML =
        '<div class="cpr-widget-grid">' +
          '<div>' +
            '<div style="font-size:0.82rem;font-weight:700;color:var(--ink-muted)">' + I18n.t('burn_label') + '</div>' +
            '<div class="timer-readout" id="burn-timer-val">15:00</div>' +
          '</div>' +
          '<button type="button" id="burn-timer-btn" class="widget-btn widget-btn--primary">' + I18n.t('burn_start') + '</button>' +
        '</div>';

      $('burn-timer-btn').addEventListener('click', function () {
        if (state.activeTimerId) {
          global.clearInterval(state.activeTimerId);
          state.activeTimerId = null;
          this.textContent = I18n.t('timer_resume');
          return;
        }
        this.textContent = I18n.t('timer_pause');
        state.activeTimerId = global.setInterval(function () {
          if (secondsLeft > 0) secondsLeft -= 1;
          var m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
          var s = String(secondsLeft % 60).padStart(2, '0');
          var el = $('burn-timer-val');
          if (el) el.textContent = m + ':' + s;
        }, 1000);
      });
    } else if (widgetType === 'bleeding-timer') {
      var elapsedSec = 0;
      slot.innerHTML =
        '<div class="cpr-widget-grid">' +
          '<div>' +
            '<div style="font-size:0.82rem;font-weight:700;color:var(--ink-muted)">' + I18n.t('bleed_label') + '</div>' +
            '<div class="timer-readout" id="bleed-timer-val">00:00</div>' +
          '</div>' +
          '<button type="button" id="bleed-timer-btn" class="widget-btn widget-btn--primary">' + I18n.t('bleed_start') + '</button>' +
        '</div>';

      $('bleed-timer-btn').addEventListener('click', function () {
        if (state.activeTimerId) {
          global.clearInterval(state.activeTimerId);
          state.activeTimerId = null;
          this.textContent = I18n.t('timer_resume');
          return;
        }
        this.textContent = I18n.t('timer_pause');
        state.activeTimerId = global.setInterval(function () {
          elapsedSec += 1;
          var m = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
          var s = String(elapsedSec % 60).padStart(2, '0');
          var el = $('bleed-timer-val');
          if (el) el.textContent = m + ':' + s;
        }, 1000);
      });
    }
  }

  function toggleCprMetronome() {
    var btn = $('cpr-toggle-btn');
    if (!btn) return;
    var cprAnimKey = state.currentNodeId === 'cardiac_infant_cpr' ? 'infant-cpr' : 'cpr';

    if (state.cprRunning) {
      Audio.stopCprMetronome();
      state.cprRunning = false;
      btn.textContent = I18n.t('cpr_start');
      renderStageAnimation(cprAnimKey, false);
      return;
    }

    state.cprRunning = true;
    btn.textContent = I18n.t('cpr_stop');
    renderStageAnimation(cprAnimKey, true);

    var breathPauseBeats = 0;
    Audio.startCprMetronome(function () {
      var ring = $('cpr-pulse-ring');
      var hands = $('cpr-svg-hands');
      var phaseEl = $('cpr-phase-label');
      var countEl = $('cpr-count-num');
      var cycleEl = $('cpr-cycle-num');
      if (!ring || !countEl) return;

      if (!state.cprHandsOnly && breathPauseBeats > 0) {
        breathPauseBeats -= 1;
        if (phaseEl) phaseEl.textContent = I18n.t('cpr_phase_breath');
        if (breathPauseBeats === 0) {
          state.cprCount = 0;
          state.cprCycle += 1;
          if (cycleEl) cycleEl.textContent = String(state.cprCycle);
        }
        return;
      }

      state.cprCount += 1;
      countEl.textContent = String(state.cprCount);
      if (phaseEl) phaseEl.textContent = I18n.t('cpr_phase_press');

      ring.classList.add('beat-active');
      if (hands) hands.classList.add('beat-active');
      global.setTimeout(function () {
        ring.classList.remove('beat-active');
        if (hands) hands.classList.remove('beat-active');
      }, 150);

      if (!state.cprHandsOnly && state.cprCount >= 30) {
        breathPauseBeats = 4;
        Audio.playBreathCue();
      }
    }, 110);
  }

  /* -------------------- ÖĞREN MODU: VÜCUT HARİTASI -------------------- */
  function renderBodyMapView() {
    var container = $('bodymap-svg-container');
    if (!container) return;
    container.innerHTML = Anim.renderBodyMap(state.selectedZone, I18n.getLang());

    container.querySelectorAll('.body-hotspot').forEach(function (spot) {
      function select() {
        state.selectedZone = spot.getAttribute('data-zone');
        renderBodyMapView();
      }
      spot.addEventListener('click', select);
      spot.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    var z = I18n.getBodyZone(Data.BODY_ZONES[state.selectedZone] || Data.BODY_ZONES.chest);
    $('zone-badge').textContent = z.badge;
    $('zone-title').textContent = z.title;
    $('zone-summary').textContent = z.summary;
    $('zone-action-text').textContent = z.action;
    $('zone-mistake-text').textContent = z.mistake;
    $('zone-anim-preview').innerHTML = Anim.renderManeuver(z.animation, { lang: I18n.getLang() });
    $('zone-launch-flow-btn').setAttribute('data-target-emergency', z.emergencyId);
  }

  /* -------------------- ÖĞREN MODU: 10 SANİYE VAKA SİMÜLATÖRÜ -------------------- */
  function startSimulator() {
    stopSimulatorTimer();
    state.sim.screen = 'active';
    state.sim.index = 0;
    state.sim.score = 0;
    state.sim.results = [];

    $('sim-intro').hidden = true;
    $('sim-results').hidden = true;
    $('sim-active').hidden = false;
    loadSimQuestion();
  }

  function loadSimQuestion() {
    stopSimulatorTimer();
    var cases = Data.SIMULATOR_CASES;
    if (state.sim.index >= cases.length) {
      showSimResults();
      return;
    }

    var current = I18n.getSimCase(cases[state.sim.index]);
    state.sim.locked = false;
    state.sim.selectedIdx = null;
    state.sim.remainingMs = 10000;

    $('sim-progress-text').textContent = I18n.t('sim_progress', { cur: state.sim.index + 1, total: cases.length });
    $('sim-category-text').textContent = current.category;
    $('sim-question-text').textContent = current.scenario;
    $('sim-feedback').hidden = true;
    $('sim-countdown-fill').style.width = '100%';
    $('sim-timer-text').textContent = I18n.t('sim_sec_unit', { sec: '10.0' });

    var optsEl = $('sim-options');
    optsEl.innerHTML = current.options
      .map(function (opt, idx) {
        return '<button type="button" class="sim-option-btn" data-opt-idx="' + idx + '">' + opt.text + '</button>';
      })
      .join('');

    optsEl.querySelectorAll('.sim-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-opt-idx'), 10);
        submitSimAnswer(idx);
      });
    });

    state.sim.intervalId = global.setInterval(function () {
      state.sim.remainingMs -= 100;
      if (state.sim.remainingMs <= 0) {
        state.sim.remainingMs = 0;
        submitSimAnswer(-1);
        return;
      }
      $('sim-timer-text').textContent = I18n.t('sim_sec_unit', { sec: (state.sim.remainingMs / 1000).toFixed(1) });
      $('sim-countdown-fill').style.width = (state.sim.remainingMs / 100) + '%';
    }, 100);
  }

  function refreshSimTextOnly() {
    var cases = Data.SIMULATOR_CASES;
    if (state.sim.index >= cases.length) return;
    var current = I18n.getSimCase(cases[state.sim.index]);

    $('sim-progress-text').textContent = I18n.t('sim_progress', { cur: state.sim.index + 1, total: cases.length });
    $('sim-category-text').textContent = current.category;
    $('sim-question-text').textContent = current.scenario;
    $('sim-timer-text').textContent = I18n.t('sim_sec_unit', { sec: (state.sim.remainingMs / 1000).toFixed(1) });

    var buttons = document.querySelectorAll('#sim-options .sim-option-btn');
    buttons.forEach(function (btn, idx) {
      if (current.options[idx]) btn.textContent = current.options[idx].text;
    });

    if (state.sim.locked) {
      var sel = state.sim.selectedIdx;
      var chosen = sel >= 0 ? current.options[sel] : null;
      var isCorrect = !!(chosen && chosen.isCorrect);
      var correctOpt = current.options.filter(function (o) { return o.isCorrect; })[0];
      $('sim-feedback-title').textContent = sel === -1
        ? I18n.t('sim_timeout')
        : isCorrect
        ? I18n.t('sim_correct_title', { sec: ((10000 - state.sim.remainingMs) / 1000).toFixed(1) })
        : I18n.t('sim_wrong_title');
      $('sim-feedback-body').textContent = chosen ? chosen.feedback : (correctOpt ? correctOpt.feedback : '');
    }
  }

  function submitSimAnswer(selectedIdx) {
    if (state.sim.locked) return;
    state.sim.locked = true;
    state.sim.selectedIdx = selectedIdx;
    stopSimulatorTimer();

    var rawCase = Data.SIMULATOR_CASES[state.sim.index];
    var current = I18n.getSimCase(rawCase);
    var buttons = document.querySelectorAll('#sim-options .sim-option-btn');
    var chosen = selectedIdx >= 0 ? current.options[selectedIdx] : null;
    var isCorrect = !!(chosen && chosen.isCorrect);

    if (isCorrect) {
      state.sim.score += 1;
      Audio.playFeedbackTone('correct');
    } else {
      Audio.playFeedbackTone('wrong');
    }

    buttons.forEach(function (btn, idx) {
      btn.disabled = true;
      if (current.options[idx].isCorrect) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIdx) {
        btn.classList.add('is-wrong');
      }
    });

    var feedbackTitle = selectedIdx === -1
      ? I18n.t('sim_timeout')
      : isCorrect
      ? I18n.t('sim_correct_title', { sec: ((10000 - state.sim.remainingMs) / 1000).toFixed(1) })
      : I18n.t('sim_wrong_title');

    var correctOpt = current.options.filter(function (o) { return o.isCorrect; })[0];
    var feedbackBody = chosen ? chosen.feedback : (correctOpt ? correctOpt.feedback : '');

    $('sim-feedback-title').textContent = feedbackTitle;
    $('sim-feedback-body').textContent = feedbackBody;
    $('sim-feedback').hidden = false;

    state.sim.results.push({
      caseId: rawCase.id,
      selectedIdx: selectedIdx,
      isCorrect: isCorrect
    });
  }

  function showSimResults() {
    state.sim.screen = 'results';
    $('sim-active').hidden = true;
    $('sim-results').hidden = false;
    var total = Data.SIMULATOR_CASES.length;
    $('sim-final-score').textContent = I18n.t('sim_score_title', { score: state.sim.score, total: total });
    $('sim-final-summary').textContent = state.sim.score >= 5 ? I18n.t('sim_summary_high') : I18n.t('sim_summary_low');

    $('sim-review-list').innerHTML = state.sim.results
      .map(function (r) {
        var rawCase = Data.SIMULATOR_CASES.filter(function (c) { return c.id === r.caseId; })[0];
        var locCase = I18n.getSimCase(rawCase);
        var chosen = r.selectedIdx >= 0 ? locCase.options[r.selectedIdx] : null;
        var correctOpt = locCase.options.filter(function (o) { return o.isCorrect; })[0];
        var fb = chosen ? chosen.feedback : (correctOpt ? correctOpt.feedback : '');
        return (
          '<div class="sim-review-item">' +
            '<strong>' + (r.isCorrect ? '✅ ' : '❌ ') + locCase.category + '</strong>' +
            '<div style="font-size:0.9rem;color:var(--ink-muted)">' + fb + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  /* -------------------- 112 MODAL & KONUM -------------------- */
  function refreshGpsText() {
    var readout = $('gps-readout');
    if (!readout) return;
    if (state.gpsStatus === 'coords' && state.gpsCoords) {
      readout.textContent = I18n.t('gps_coords', state.gpsCoords);
    } else if (state.gpsStatus === 'demo') {
      readout.textContent = I18n.t('gps_demo_val');
    } else if (state.gpsStatus === 'loading') {
      readout.textContent = I18n.t('gps_loading');
    } else if (state.gpsStatus === 'unsupported') {
      readout.textContent = I18n.t('gps_unsupported');
    } else if (state.gpsStatus === 'denied') {
      readout.textContent = I18n.t('gps_denied');
    } else {
      readout.textContent = I18n.t('gps_default');
    }
  }

  function updateOperatorScript(node) {
    var scriptEl = $('operator-script');
    if (!scriptEl) return;
    var locValue = '';
    if (state.gpsStatus === 'coords' && state.gpsCoords) {
      locValue = I18n.t('gps_coords', state.gpsCoords);
    } else if (state.gpsStatus === 'demo') {
      locValue = I18n.t('gps_demo_val');
    }

    var scenarioPart = node
      ? I18n.t('script_active', { scenario: node.scenarioTitle, title: node.title })
      : I18n.t('script_idle');
    var locPart = locValue
      ? I18n.t('script_loc_known', { loc: locValue })
      : I18n.t('script_loc_unknown');
    scriptEl.textContent = scenarioPart + locPart;
  }

  function open112Modal() {
    $('modal-112').hidden = false;
    resetSlideToCall();
    var node = state.currentNodeId ? I18n.getNode(Data.NODES[state.currentNodeId]) : null;
    updateOperatorScript(node);
  }

  function close112Modal() {
    $('modal-112').hidden = true;
  }

  function resetSlideToCall() {
    var range = $('slide-call-range');
    var fill = $('slide-call-fill');
    var box = $('call-triggered-box');
    if (range) range.value = 0;
    if (fill) fill.style.width = '0%';
    if (box) box.hidden = true;
  }

  function fetchGeolocation() {
    if (!navigator.geolocation) {
      state.gpsStatus = 'unsupported';
      refreshGpsText();
      return;
    }
    state.gpsStatus = 'loading';
    refreshGpsText();
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.gpsStatus = 'coords';
        state.gpsCoords = {
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5),
          acc: Math.round(pos.coords.accuracy)
        };
        refreshGpsText();
        updateOperatorScript(state.currentNodeId ? I18n.getNode(Data.NODES[state.currentNodeId]) : null);
      },
      function () {
        state.gpsStatus = 'denied';
        refreshGpsText();
      },
      { timeout: 6000 }
    );
  }

  /* -------------------- EVENT BAĞLANTILARI -------------------- */
  function init() {
    I18n.applyStaticTranslations();
    syncLearnHeader();
    renderEmergencyGrid();
    updateOperatorScript(null);

    // Yüksek kontrast tercihi yükle
    try {
      if (global.localStorage.getItem('ilkan_theme') === 'high-contrast') {
        document.documentElement.setAttribute('data-theme', 'high-contrast');
        $('toggle-contrast-btn').setAttribute('aria-pressed', 'true');
      }
    } catch (e) {}

    // Dil değiştirme (TR / EN)
    $('toggle-lang-btn').addEventListener('click', function () {
      var nextLang = I18n.getLang() === 'tr' ? 'en' : 'tr';
      applyLanguageAndRefresh(nextLang);
    });

    // Üst & Alt mod sekmeleri
    document.querySelectorAll('.mode-tab, .mobile-bar-btn[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchMode(btn.getAttribute('data-mode'));
      });
    });

    $('brand-home-btn').addEventListener('click', function () {
      switchMode('emergency');
      showEmergencyHome();
    });

    // Kontrast
    $('toggle-contrast-btn').addEventListener('click', function () {
      var isHc = document.documentElement.getAttribute('data-theme') === 'high-contrast';
      var next = isHc ? 'light' : 'high-contrast';
      document.documentElement.setAttribute('data-theme', next);
      this.setAttribute('aria-pressed', next === 'high-contrast' ? 'true' : 'false');
      try { global.localStorage.setItem('ilkan_theme', next); } catch (e) {}
    });

    // Akış Navigasyonu
    $('flow-back-btn').addEventListener('click', function () {
      if (state.history.length > 0) {
        var prevId = state.history.pop();
        openNode(prevId, false, false);
      } else {
        showEmergencyHome();
      }
    });

    $('flow-home-btn').addEventListener('click', showEmergencyHome);

    $('btn-answer-yes').addEventListener('click', function () {
      var node = Data.NODES[state.currentNodeId];
      if (node && node.yesNext) {
        Audio.playFeedbackTone('step');
        openNode(node.yesNext, true, false);
      }
    });

    $('btn-answer-no').addEventListener('click', function () {
      var node = Data.NODES[state.currentNodeId];
      if (node && node.noNext) {
        Audio.playFeedbackTone('step');
        openNode(node.noNext, true, false);
      }
    });

    $('btn-action-next').addEventListener('click', function () {
      var node = Data.NODES[state.currentNodeId];
      if (!node || !node.next) {
        showEmergencyHome();
      } else {
        openNode(node.next, true, false);
      }
    });

    $('btn-action-alt').addEventListener('click', function () {
      var node = Data.NODES[state.currentNodeId];
      if (node && node.altNext) {
        openNode(node.altNext, true, false);
      }
    });

    // Animasyon hız kontrolleri
    document.querySelectorAll('.anim-speed-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.anim-speed-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state.animSpeed = btn.getAttribute('data-speed');
        applyAnimSpeed();
      });
    });

    // Öğren alt sekmeleri
    document.querySelectorAll('.subtab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-learntab');
        state.learnTab = target;
        stopSimulatorTimer();
        document.querySelectorAll('.subtab-btn').forEach(function (b) {
          var active = b.getAttribute('data-learntab') === target;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        $('learn-bodymap').hidden = target !== 'bodymap';
        $('learn-simulator').hidden = target !== 'simulator';
        syncLearnHeader();
      });
    });

    $('zone-launch-flow-btn').addEventListener('click', function () {
      var id = this.getAttribute('data-target-emergency');
      if (id) startEmergency(id);
    });

    // Simülatör butonları
    $('sim-start-btn').addEventListener('click', startSimulator);
    $('sim-restart-btn').addEventListener('click', startSimulator);
    $('sim-next-btn').addEventListener('click', function () {
      state.sim.index += 1;
      loadSimQuestion();
    });

    // 112 Modal & Slide-to-Call
    $('open-112-btn').addEventListener('click', open112Modal);
    $('mobile-112-btn').addEventListener('click', open112Modal);
    $('close-112-btn').addEventListener('click', close112Modal);
    $('modal-112').addEventListener('click', function (e) {
      if (e.target === this) close112Modal();
    });

    $('fetch-gps-btn').addEventListener('click', fetchGeolocation);
    $('demo-gps-btn').addEventListener('click', function () {
      state.gpsStatus = 'demo';
      refreshGpsText();
      updateOperatorScript(state.currentNodeId ? I18n.getNode(Data.NODES[state.currentNodeId]) : null);
    });

    var slideRange = $('slide-call-range');
    slideRange.addEventListener('input', function () {
      var val = parseInt(this.value, 10);
      $('slide-call-fill').style.width = val + '%';
      if (val >= 94) {
        this.value = 100;
        $('slide-call-fill').style.width = '100%';
        $('call-triggered-box').hidden = false;
        Audio.playFeedbackTone('correct');
      }
    });
    slideRange.addEventListener('change', function () {
      if (parseInt(this.value, 10) < 94) {
        resetSlideToCall();
      }
    });
    $('reset-slide-btn').addEventListener('click', resetSlideToCall);

    // Ayarlar Açılır Menüsü
    function closeSettingsMenu() {
      var dd = $('settings-dropdown');
      var btn = $('settings-menu-btn');
      if (dd) dd.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    $('settings-menu-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      var dd = $('settings-dropdown');
      var willOpen = dd.hidden;
      dd.hidden = !willOpen;
      this.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      var wrap = $('settings-menu-wrap');
      if (wrap && !wrap.contains(e.target)) {
        closeSettingsMenu();
      }
    });

    // Klavye Kısayolları
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('settings-dropdown').hidden) {
        closeSettingsMenu();
        return;
      }
      if (e.key === 'Escape' && !$('modal-112').hidden) {
        close112Modal();
        return;
      }
      if (state.mode !== 'emergency' || $('emergency-flow').hidden) return;
      if (e.key === 'ArrowLeft') $('flow-back-btn').click();
      if (e.key === 'ArrowRight' && !$('node-action-footer').hidden) $('btn-action-next').click();
      if (e.key === ' ' && $('cpr-toggle-btn')) {
        e.preventDefault();
        toggleCprMetronome();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
