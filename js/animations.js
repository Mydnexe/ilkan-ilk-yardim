/* =========================================================
   İlkAn — İşlevsel Vektörel (SVG) Manevra Animasyonları (TR / EN)
   Dual Coding Kuramı: Yüksek kontrastlı siluet + canlı hareket noktası
   ========================================================= */
(function (global) {
  'use strict';

  var SVG_LABELS = {
    tr: {
      cpr_aria: 'Kalp masajı animasyonu: göğüs ortasına 110 BPM hızında 5-6 cm bası',
      cpr_depth: '5–6 cm bası',
      cpr_footer: 'Göğüs kemiği tam ortası • Dirsekler kilitli',

      heimlich_aria: 'Heimlich manevrası animasyonu: göbek üstünden içe ve yukarı J şeklinde bası',
      heimlich_badge: '5 KARIN BASISI',
      heimlich_footer: 'Göbek üstünden İÇE ve YUKARI (J hareketi)',

      backblows_aria: 'Sırt vuruşu animasyonu: öne eğilmiş kişinin kürek kemikleri arasına 5 kez vuruş',
      backblows_badge: '5 SIRT VURUŞU',
      backblows_footer: 'Kişiyi öne eğ • İki kürek kemiği arasına süpürerek vur',

      infant_aria: 'Bebek boğulması müdahale animasyonu: 5 sırt vuruşu ve sırtüstü 2 parmakla 5 göğüs basısı',
      infant_head_low: 'Baş gövdeden aşağıda',
      infant_step1_badge: '1. 5 SIRT VURUŞU',
      infant_step1_sub: 'Yüzüstü • Baş aşağıda',
      infant_step2_badge: '2. 2 PARMAK BASI',
      infant_step2_sub: 'Sırtüstü • 2 Parmakla 5 Bası',
      infant_back_aria: 'Bebek sırt vuruşu animasyonu: yüzüstü ön kol üzerinde kürek kemikleri arasına 5 vuruş',
      infant_back_badge: '5 SIRT VURUŞU',
      infant_chest_aria: 'Bebek 2 parmakla göğüs basısı animasyonu: sırtüstü göğüs kemiği alt yarısına 2 parmakla 5 bası',
      infant_chest_badge: '2 PARMAKLA 5 GÖĞÜS BASISI',
      infant_two_fingers_tag: '2 PARMAK BASI',
      infant_chest_footer: 'Göğüs ortasına 2 parmakla 5 bası (Karın basısı YASAK)',
      infant_footer: '5 sırt vuruşu ↔ 2 parmakla 5 bası (Karın basısı YASAK)',
      infant_cpr_aria: 'Bebek kalp masajı animasyonu: sert zeminde göğüs ortasına 2 parmakla 4 cm bası',
      infant_cpr_badge: '2 PARMAK • 4 cm',
      infant_cpr_depth: '4 cm',
      infant_cpr_footer: 'Sert zeminde 2 parmakla 4 cm bası • 110 BPM',
      infant_check_aria: 'Bebek bilinç kontrolü animasyonu: ayak tabanına hafifçe dokunma',
      infant_check_badge: 'AYAK TABANI KONTROLÜ',
      infant_check_footer: 'Ayak tabanına hafifçe dokun • Bebeği ASLA sarsma',
      infant_rec_aria: 'Bebek iyileşme pozisyonu animasyonu: kucakta yan ve baş hafif aşağıda destek',
      infant_rec_footer: 'Kucakta yan tut • Baş hafif aşağıda • Nefesi izle',

      recovery_aria: 'Koma pozisyonu animasyonu: hava yolunu açık tutan yan yatış pozisyonu',
      recovery_badge: 'HAVA YOLU AÇIK',
      recovery_footer: 'Yan yatır • El yanakta • Üst bacak dizden bükülü',

      bleed_aria: 'Kanama durdurma animasyonu: doğrudan baskı ve uzvu kalp seviyesinin üstüne kaldırma',
      bleed_elevate: 'KALP ÜSTÜ',
      bleed_footer: 'Kesintisiz baskı • İlk bezi kaldırma, üstüne ekle',

      burn_aria: 'Yanık soğutma animasyonu: akan serin su altında el ve yasaklı maddeler uyarısı',
      burn_dont: '⛔ SÜRME!',
      burn_items1: 'Buz • Yoğurt',
      burn_items2: 'Diş Macunu',
      burn_footer: '15–20 dakika tazyiksiz serin çeşme suyu',

      fracture_aria: 'Kırık sabitleme animasyonu: atel desteği ve havluya sarılı soğuk uygulama',
      fracture_towel: '❄️ HAVLU',
      fracture_footer: 'Olduğu gibi sabitle • Kemiği düzeltmeye ÇALIŞMA',

      check_aria: 'Bilinç ve solunum kontrolü animasyonu: omuzdan dokunma ve nefes kontrolü',
      check_shout: '“İYİ MİSİNİZ?”',
      check_footer: 'Omuzdan hafifçe dokun ve 10 sn göğüs hareketine bak',

      poison_aria: 'Zehirlenme acil animasyonu: 114 UZEM arama, ambalaj saklama ve kusturmama uyarısı',
      poison_sub: 'UZEM / 112',
      poison_pack1: '📦 AMBALAJI',
      poison_pack2: 'SAKLA',
      poison_dont1: '⛔ KUSTURMA',
      poison_dont2: 'Süt / Yoğurt verme',
      poison_footer: 'Zehir Danışma 114’ü ara, şişe/kutuyu ekibe göster',

      bodymap_aria: 'İnteraktif insan vücudu ilk yardım haritası',
      zones: { head: 'Baş', throat: 'Boğaz', chest: 'Göğüs', arm: 'Kol/El', abdomen: 'Karın', leg: 'Bacak' }
    },
    en: {
      cpr_aria: 'CPR animation: 5-6 cm chest compressions at 110 BPM on center of chest',
      cpr_depth: '5–6 cm push',
      cpr_footer: 'Center of breastbone • Elbows locked',

      heimlich_aria: 'Heimlich maneuver animation: inward and upward J-motion above navel',
      heimlich_badge: '5 THRUSTS',
      heimlich_footer: 'Above navel INWARD & UPWARD (J-motion)',

      backblows_aria: 'Back blows animation: 5 blows between shoulder blades while leaning forward',
      backblows_badge: '5 BACK BLOWS',
      backblows_footer: 'Lean forward • 5 sharp blows between shoulder blades',

      infant_aria: 'Infant choking animation: 5 back blows and 5 two-finger chest thrusts face-up',
      infant_head_low: 'Head lower than chest',
      infant_step1_badge: '1. 5 BACK BLOWS',
      infant_step1_sub: 'Face-down • Head low',
      infant_step2_badge: '2. 2-FINGER THRUST',
      infant_step2_sub: 'Face-up • 5 Two-Finger Pushes',
      infant_back_aria: 'Infant back blows animation: face-down along forearm, 5 gentle blows between shoulder blades',
      infant_back_badge: '5 BACK BLOWS',
      infant_chest_aria: 'Infant two-finger chest thrusts animation: face-up, 5 pushes with 2 fingers on lower sternum',
      infant_chest_badge: '5 TWO-FINGER CHEST THRUSTS',
      infant_two_fingers_tag: '2-FINGER PUSH',
      infant_chest_footer: '5 two-finger chest thrusts (NO abdominal thrusts)',
      infant_footer: '5 back blows ↔ 5 two-finger thrusts (NO abdominal thrusts)',
      infant_cpr_aria: 'Infant CPR animation: 4 cm chest compressions with 2 fingers at 110 BPM',
      infant_cpr_badge: '2 FINGERS • 4 cm',
      infant_cpr_depth: '4 cm',
      infant_cpr_footer: 'Firm surface • 2 fingers, 4 cm deep • 110 BPM',
      infant_check_aria: 'Infant consciousness check animation: gentle tap on the sole of the foot',
      infant_check_badge: 'FOOT SOLE CHECK',
      infant_check_footer: 'Tap foot sole gently • NEVER shake the infant',
      infant_rec_aria: 'Infant recovery position animation: cradled sideways with head slightly low',
      infant_rec_footer: 'Cradle on side • Head slightly low • Watch breathing',

      recovery_aria: 'Recovery position animation: side-lying pose keeping airway open',
      recovery_badge: 'AIRWAY OPEN',
      recovery_footer: 'Roll to side • Hand under cheek • Upper knee bent',

      bleed_aria: 'Bleeding control animation: direct firm pressure and limb elevation above heart',
      bleed_elevate: 'ABOVE HEART',
      bleed_footer: 'Steady pressure • Never lift first cloth, layer on top',

      burn_aria: 'Burn cooling animation: cool running tap water and forbidden substances warning',
      burn_dont: '⛔ NO!',
      burn_items1: 'Ice • Yogurt',
      burn_items2: 'Toothpaste',
      burn_footer: '15–20 minutes under gentle cool running tap water',

      fracture_aria: 'Fracture immobilization animation: splint support and towel-wrapped cold pack',
      fracture_towel: '❄️ TOWEL',
      fracture_footer: 'Immobilize as found • Do NOT straighten bone',

      check_aria: 'Response and breathing check animation: gentle shoulder tap and chest observation',
      check_shout: '“ARE YOU OK?”',
      check_footer: 'Tap shoulders gently & watch chest for 10s breathing',

      poison_aria: 'Poisoning emergency animation: call 114/112, keep package, never induce vomiting',
      poison_sub: 'POISON / 112',
      poison_pack1: '📦 SAVE',
      poison_pack2: 'CONTAINER',
      poison_dont1: '⛔ NO VOMIT',
      poison_dont2: 'No milk / yogurt',
      poison_footer: 'Call Poison Control 114/112, keep bottle or box',

      bodymap_aria: 'Interactive human body first-aid map',
      zones: { head: 'Head', throat: 'Throat', chest: 'Chest', arm: 'Arm', abdomen: 'Abdomen', leg: 'Leg' }
    }
  };

  function getLabels(opts) {
    var lang = (opts && opts.lang) || (global.IlkAnI18n ? global.IlkAnI18n.getLang() : 'tr');
    return SVG_LABELS[lang === 'en' ? 'en' : 'tr'];
  }

  function wrapSvg(inner, label, extraClass) {
    return (
      '<svg class="svg-maneuver ' + (extraClass || '') + '" viewBox="0 0 360 240" role="img" aria-label="' + label + '">' +
      inner +
      '</svg>'
    );
  }

  var MANEUVERS = {
    cpr: function (opts) {
      var L = getLabels(opts);
      var autoClass = opts && opts.manualBeat ? '' : 'is-auto-animating';
      return wrapSvg(
        '<defs>' +
        '<linearGradient id="cprBody" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#475569"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<rect x="20" y="182" width="320" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>' +
        '<circle cx="72" cy="144" r="24" fill="url(#cprBody)"/>' +
        '<path d="M95 148 Q155 124 238 142 L318 156 Q332 162 328 178 L95 178 Z" fill="url(#cprBody)"/>' +
        '<circle cx="176" cy="136" r="22" fill="#dc2626" opacity="0.16"/>' +
        '<circle class="cpr-target-ring" cx="176" cy="136" r="18" fill="none" stroke="#dc2626" stroke-width="3"/>' +
        '<circle cx="176" cy="136" r="6" fill="#dc2626"/>' +
        '<g id="cpr-svg-hands" class="cpr-hands-group ' + autoClass + '">' +
        '<path d="M164 42 L169 112" stroke="#0284c7" stroke-width="14" stroke-linecap="round"/>' +
        '<path d="M190 42 L183 112" stroke="#0369a1" stroke-width="14" stroke-linecap="round"/>' +
        '<rect x="155" y="108" width="42" height="18" rx="9" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>' +
        '<path d="M222 86 L222 122 M214 113 L222 123 L230 113" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</g>' +
        '<rect x="236" y="18" width="106" height="28" rx="14" fill="#dc2626"/>' +
        '<text x="289" y="36" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="monospace">110 BPM</text>' +
        '<text x="250" y="114" fill="#dc2626" font-size="13" font-weight="800">' + L.cpr_depth + '</text>' +
        '<text x="176" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.cpr_footer + '</text>',
        L.cpr_aria
      );
    },

    heimlich: function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<circle cx="165" cy="54" r="20" fill="#475569"/>' +
        '<path d="M138 82 Q165 74 192 82 L198 188 L132 188 Z" fill="#475569"/>' +
        '<circle cx="222" cy="48" r="19" fill="#0284c7" opacity="0.85"/>' +
        '<path d="M204 74 Q232 70 248 92 L248 188 L200 188 Z" fill="#0284c7" opacity="0.85"/>' +
        '<circle cx="162" cy="134" r="14" fill="#f59e0b" opacity="0.25" stroke="#d97706" stroke-width="2.5"/>' +
        '<g class="heimlich-hands">' +
        '<path d="M214 114 Q190 134 162 134" fill="none" stroke="#0369a1" stroke-width="13" stroke-linecap="round"/>' +
        '<circle cx="160" cy="134" r="11" fill="#f59e0b" stroke="#ffffff" stroke-width="2.5"/>' +
        '</g>' +
        '<path class="j-arrow-pulse" d="M142 146 Q158 148 164 114" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M156 121 L164 111 L172 122" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="18" y="20" width="126" height="28" rx="14" fill="#d97706"/>' +
        '<text x="81" y="38" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">' + L.heimlich_badge + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.heimlich_footer + '</text>',
        L.heimlich_aria
      );
    },

    'back-blows': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<circle cx="122" cy="84" r="20" fill="#475569"/>' +
        '<path d="M132 104 L182 144 L164 196 L124 196 L112 134 Z" fill="#475569"/>' +
        '<circle cx="158" cy="118" r="14" fill="#dc2626" opacity="0.2" stroke="#dc2626" stroke-width="2.5"/>' +
        '<g class="backblow-hand">' +
        '<path d="M242 74 L180 104" stroke="#0284c7" stroke-width="14" stroke-linecap="round"/>' +
        '<circle cx="176" cy="106" r="12" fill="#0284c7" stroke="#ffffff" stroke-width="2.5"/>' +
        '</g>' +
        '<path d="M108 112 L84 118" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 5"/>' +
        '<rect x="20" y="20" width="124" height="28" rx="14" fill="#0284c7"/>' +
        '<text x="82" y="38" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">' + L.backblows_badge + '</text>' +
        '<text x="180" y="218" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.backblows_footer + '</text>',
        L.backblows_aria
      );
    },

    'infant-choking': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect class="svg-panel-neutral" x="8" y="10" width="164" height="192" rx="14" stroke-width="1.5"/>' +
        '<rect x="18" y="20" width="144" height="24" rx="12" fill="#0284c7"/>' +
        '<text x="90" y="36" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">' + L.infant_step1_badge + '</text>' +
        '<path d="M32 152 L146 116" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M27 145 Q36 155 48 148" stroke="#0369a1" stroke-width="7" stroke-linecap="round" fill="none"/>' +
        '<circle cx="48" cy="133" r="11" fill="#64748b" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<path d="M58 134 Q82 114 114 112 Q132 110 144 116 L136 126 Q102 135 62 143 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<circle cx="86" cy="117" r="7" fill="#ef4444" opacity="0.24" stroke="#ef4444" stroke-width="1.8"/>' +
        '<g class="infant-tap-hand">' +
        '<path d="M114 66 L96 86" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>' +
        '<ellipse cx="92" cy="91" rx="9" ry="5.5" transform="rotate(-35 92 91)" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>' +
        '</g>' +
        '<text class="svg-panel-sub" x="90" y="188" text-anchor="middle" font-size="11" font-weight="700">' + L.infant_step1_sub + '</text>' +

        '<rect class="svg-panel-highlight" x="188" y="10" width="164" height="192" rx="14" stroke-width="1.5"/>' +
        '<rect x="198" y="20" width="144" height="24" rx="12" fill="#dc2626"/>' +
        '<text x="270" y="36" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">' + L.infant_step2_badge + '</text>' +
        '<path d="M212 152 L326 116" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M207 145 Q216 155 228 148" stroke="#0369a1" stroke-width="7" stroke-linecap="round" fill="none"/>' +
        '<circle cx="228" cy="133" r="11" fill="#64748b" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<path d="M221 123 Q224 119 227 122" fill="#64748b" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<path d="M238 134 Q262 116 294 112 Q312 110 326 116 L316 126 Q282 135 242 143 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<circle cx="266" cy="121" r="9" fill="#ef4444" opacity="0.22"/>' +
        '<circle class="infant-finger-ring" cx="266" cy="121" r="8" fill="none" stroke="#ef4444" stroke-width="2"/>' +
        '<circle cx="266" cy="121" r="3" fill="#ef4444"/>' +
        '<g class="infant-two-fingers">' +
        '<path d="M318 62 L294 74" stroke="#0369a1" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M296 70 Q284 67 276 75 Q272 80 278 86 L293 84 Q300 79 296 70 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.3"/>' +
        '<ellipse cx="287" cy="85" rx="5.5" ry="3.5" transform="rotate(-18 287 85)" fill="#0284c7" stroke="#ffffff" stroke-width="1.1"/>' +
        '<path d="M276 79 L264 111" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>' +
        '<path d="M282 83 L270 114" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>' +
        '<path d="M276 79 L264 111" stroke="#38bdf8" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path d="M282 83 L270 114" stroke="#0ea5e9" stroke-width="4.2" stroke-linecap="round"/>' +
        '<circle cx="264" cy="111" r="1.6" fill="#fef08a"/>' +
        '<circle cx="270" cy="114" r="1.6" fill="#fef08a"/>' +
        '<path d="M249 78 L249 102 M244 97 L249 103 L254 97" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</g>' +
        '<text class="svg-panel-sub--accent" x="270" y="188" text-anchor="middle" font-size="11" font-weight="800">' + L.infant_step2_sub + '</text>' +

        '<circle class="svg-cycle-badge" cx="180" cy="104" r="13" stroke-width="2"/>' +
        '<text class="svg-cycle-arrow" x="180" y="109" text-anchor="middle" font-size="14" font-weight="900">↔</text>' +
        '<text class="svg-footer-label" x="180" y="224" text-anchor="middle" font-size="11" font-weight="700">' + L.infant_footer + '</text>',
        L.infant_aria
      );
    },

    'infant-back-blows': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="14" y="12" width="144" height="26" rx="13" fill="#0284c7"/>' +
        '<text x="86" y="29" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">' + L.infant_back_badge + '</text>' +
        '<path d="M58 160 L276 116" stroke="#0284c7" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M52 151 Q62 164 78 156" stroke="#0369a1" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<circle cx="88" cy="136" r="15" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M103 137 Q138 112 186 108 Q214 106 234 113 L252 108 Q260 107 258 117 Q255 124 242 125 L206 131 Q158 142 106 149 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<circle cx="152" cy="116" r="11" fill="#ef4444" opacity="0.25" stroke="#ef4444" stroke-width="2"/>' +
        '<g class="infant-tap-hand">' +
        '<path d="M190 56 L166 86" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/>' +
        '<ellipse cx="160" cy="94" rx="12" ry="7" transform="rotate(-35 160 94)" fill="#fbbf24" stroke="#ffffff" stroke-width="1.8"/>' +
        '</g>' +
        '<path d="M238 162 L92 184" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M102 176 L90 184 L104 190" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="166" y="197" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">' + L.infant_head_low + '</text>' +
        '<text class="svg-footer-label" x="180" y="222" text-anchor="middle" font-size="11" font-weight="700">' + L.infant_footer + '</text>',
        L.infant_back_aria
      );
    },

    'infant-chest-thrusts': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="14" y="12" width="204" height="26" rx="13" fill="#dc2626"/>' +
        '<text x="116" y="29" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">' + L.infant_chest_badge + '</text>' +
        '<rect x="234" y="12" width="112" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
        '<text x="290" y="29" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">' + L.infant_two_fingers_tag + '</text>' +
        '<path d="M58 164 L276 120" stroke="#0284c7" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M52 155 Q62 168 78 160" stroke="#0369a1" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<circle cx="88" cy="138" r="15" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M80 124 Q83 119 87 123" fill="#64748b" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<path d="M103 139 Q138 118 184 114 Q210 112 228 117 L248 112 Q258 110 257 119 Q255 127 242 128 L206 134 Q158 144 106 151 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<circle cx="154" cy="121" r="13" fill="#ef4444" opacity="0.22"/>' +
        '<circle class="infant-finger-ring" cx="154" cy="121" r="11" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
        '<circle cx="154" cy="121" r="3.6" fill="#ef4444"/>' +
        '<g class="infant-two-fingers">' +
        '<path d="M234 56 L194 70" stroke="#0369a1" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M198 65 Q182 61 170 71 Q165 78 173 86 L193 83 Q203 77 198 65 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>' +
        '<ellipse cx="184" cy="84" rx="7" ry="4.5" transform="rotate(-18 184 84)" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>' +
        '<path d="M170 76 L152 110" stroke="#ffffff" stroke-width="8.5" stroke-linecap="round"/>' +
        '<path d="M178 81 L160 114" stroke="#ffffff" stroke-width="8.5" stroke-linecap="round"/>' +
        '<path d="M170 76 L152 110" stroke="#38bdf8" stroke-width="5.8" stroke-linecap="round"/>' +
        '<path d="M178 81 L160 114" stroke="#0ea5e9" stroke-width="5.8" stroke-linecap="round"/>' +
        '<circle cx="152" cy="110" r="2" fill="#fef08a"/>' +
        '<circle cx="160" cy="114" r="2" fill="#fef08a"/>' +
        '<path d="M134 76 L134 102 M128 96 L134 103 L140 96" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</g>' +
        '<path d="M238 164 L92 186" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M102 178 L90 186 L104 192" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="166" y="197" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">' + L.infant_head_low + '</text>' +
        '<text class="svg-footer-label" x="180" y="222" text-anchor="middle" font-size="11" font-weight="700">' + L.infant_chest_footer + '</text>',
        L.infant_chest_aria
      );
    },

    'infant-cpr': function (opts) {
      var L = getLabels(opts);
      var autoClass = opts && opts.manualBeat ? '' : 'is-auto-animating';
      return wrapSvg(
        '<rect x="24" y="176" width="312" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>' +
        '<rect x="14" y="12" width="144" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
        '<text x="86" y="29" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">' + L.infant_cpr_badge + '</text>' +
        '<rect x="240" y="12" width="106" height="26" rx="13" fill="#dc2626"/>' +
        '<text x="293" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="monospace">110 BPM</text>' +
        '<circle cx="82" cy="150" r="16" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M76 135 Q79 130 83 134" fill="#64748b" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<path d="M97 153 Q132 134 190 136 Q218 138 238 148 L266 144 Q276 144 275 153 Q274 162 260 163 L220 166 Q162 172 99 169 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<circle cx="166" cy="142" r="14" fill="#ef4444" opacity="0.22"/>' +
        '<circle class="cpr-target-ring" cx="166" cy="142" r="12" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
        '<circle cx="166" cy="142" r="4" fill="#ef4444"/>' +
        '<g id="cpr-svg-hands" class="cpr-hands-group ' + autoClass + '">' +
        '<path d="M242 74 L204 88" stroke="#0369a1" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M208 83 Q192 79 180 89 Q175 96 183 104 L203 101 Q213 95 208 83 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>' +
        '<ellipse cx="194" cy="102" rx="7" ry="4.5" transform="rotate(-18 194 102)" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>' +
        '<path d="M180 94 L162 133" stroke="#ffffff" stroke-width="8.5" stroke-linecap="round"/>' +
        '<path d="M188 99 L170 137" stroke="#ffffff" stroke-width="8.5" stroke-linecap="round"/>' +
        '<path d="M180 94 L162 133" stroke="#38bdf8" stroke-width="5.8" stroke-linecap="round"/>' +
        '<path d="M188 99 L170 137" stroke="#0ea5e9" stroke-width="5.8" stroke-linecap="round"/>' +
        '<circle cx="162" cy="133" r="2" fill="#fef08a"/>' +
        '<circle cx="170" cy="137" r="2" fill="#fef08a"/>' +
        '<path d="M142 94 L142 122 M136 116 L142 123 L148 116" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<text x="128" y="114" text-anchor="end" fill="#ef4444" font-size="12" font-weight="800">' + L.infant_cpr_depth + '</text>' +
        '</g>' +
        '<text class="svg-footer-label" x="180" y="218" text-anchor="middle" font-size="11.5" font-weight="700">' + L.infant_cpr_footer + '</text>',
        L.infant_cpr_aria
      );
    },

    'infant-check-response': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="14" y="12" width="164" height="26" rx="13" fill="#0284c7"/>' +
        '<text x="96" y="29" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">' + L.infant_check_badge + '</text>' +
        '<rect x="206" y="12" width="140" height="26" rx="13" fill="#0ea5e9"/>' +
        '<text x="276" y="29" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">' + L.check_shout + '</text>' +
        '<rect x="24" y="176" width="312" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>' +
        '<circle cx="84" cy="146" r="16" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M78 131 Q81 126 85 130" fill="#64748b" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<path d="M99 148 Q134 132 190 134 Q218 136 244 146 L256 140 Q264 141 262 156 Q260 164 246 164 L208 164 Q158 169 101 165 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<circle cx="256" cy="150" r="12" fill="#f59e0b" opacity="0.24" stroke="#f59e0b" stroke-width="2"/>' +
        '<g class="shoulder-tap-hand">' +
        '<path d="M294 74 L268 124" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>' +
        '<ellipse cx="264" cy="130" rx="10" ry="6.5" transform="rotate(-30 264 130)" fill="#38bdf8" stroke="#ffffff" stroke-width="1.6"/>' +
        '</g>' +
        '<path class="signal-wave" d="M56 122 Q44 134 56 146" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' +
        '<text class="svg-footer-label" x="180" y="218" text-anchor="middle" font-size="11.5" font-weight="700">' + L.infant_check_footer + '</text>',
        L.infant_check_aria
      );
    },

    'infant-recovery': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="196" y="14" width="148" height="28" rx="14" fill="#059669"/>' +
        '<text x="270" y="32" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">' + L.recovery_badge + '</text>' +
        '<path d="M62 160 L282 114" stroke="#0284c7" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M56 151 Q66 164 82 156" stroke="#0369a1" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<g class="recovery-body-roll">' +
        '<circle cx="94" cy="134" r="16" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M109 135 Q148 114 202 112 Q226 112 246 118 L240 130 Q196 138 112 146 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M196 126 L222 112 L242 132" fill="none" stroke="#10b981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
        '<path d="M62 142 Q76 146 84 138" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M238 164 L92 186" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M102 178 L90 186 L104 192" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="166" y="197" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">' + L.infant_head_low + '</text>' +
        '<text class="svg-footer-label" x="180" y="222" text-anchor="middle" font-size="11.5" font-weight="700">' + L.infant_rec_footer + '</text>',
        L.infant_rec_aria
      );
    },

    'recovery-position': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="24" y="176" width="312" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>' +
        '<g class="recovery-body-roll">' +
        '<circle cx="88" cy="140" r="22" fill="#334155"/>' +
        '<path d="M108 144 Q168 122 232 140 L292 164 L106 168 Z" fill="#475569"/>' +
        '<path d="M134 134 Q112 122 96 148" fill="none" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M214 148 L244 122 L274 166" fill="none" stroke="#059669" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
        '<path d="M52 150 Q70 154 78 146" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="196" y="22" width="144" height="28" rx="14" fill="#059669"/>' +
        '<text x="268" y="40" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">' + L.recovery_badge + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.recovery_footer + '</text>',
        L.recovery_aria
      );
    },

    'bleeding-pressure': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<path d="M62 166 Q146 142 254 106" stroke="#475569" stroke-width="32" stroke-linecap="round" fill="none"/>' +
        '<rect x="148" y="108" width="44" height="24" rx="6" transform="rotate(-18 170 120)" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>' +
        '<circle cx="170" cy="120" r="6" fill="#dc2626"/>' +
        '<g class="bleeding-press-hand">' +
        '<path d="M168 38 L168 98" stroke="#0284c7" stroke-width="16" stroke-linecap="round"/>' +
        '<rect x="146" y="90" width="46" height="18" rx="8" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>' +
        '<path d="M206 54 L206 94 M199 86 L206 95 L213 86" stroke="#dc2626" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        '<g class="elevate-arrow">' +
        '<path d="M286 148 L286 78 M276 90 L286 76 L296 90" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</g>' +
        '<text x="292" y="168" text-anchor="middle" fill="#059669" font-size="11" font-weight="800">' + L.bleed_elevate + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.bleed_footer + '</text>',
        L.bleed_aria
      );
    },

    'burn-cooling': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<path d="M72 34 H158 Q174 34 174 50 V66" fill="none" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>' +
        '<rect x="162" y="64" width="24" height="8" rx="3" fill="#475569"/>' +
        '<g stroke="#0ea5e9" stroke-width="4.5" stroke-linecap="round">' +
        '<line class="water-stream" x1="168" y1="76" x2="168" y2="152"/>' +
        '<line class="water-stream" x1="176" y1="80" x2="176" y2="156"/>' +
        '<line class="water-stream" x1="184" y1="76" x2="184" y2="152"/>' +
        '</g>' +
        '<path d="M98 158 L194 146" stroke="#475569" stroke-width="26" stroke-linecap="round"/>' +
        '<circle cx="176" cy="148" r="14" fill="#ea580c" opacity="0.45"/>' +
        '<rect x="234" y="34" width="108" height="72" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="288" y="60" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">' + L.burn_dont + '</text>' +
        '<text x="288" y="80" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700">' + L.burn_items1 + '</text>' +
        '<text x="288" y="96" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700">' + L.burn_items2 + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.burn_footer + '</text>',
        L.burn_aria
      );
    },

    'fracture-immobilize': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<path d="M68 144 L176 144 L268 124" fill="none" stroke="#475569" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M168 134 L184 154" stroke="#dc2626" stroke-width="4" stroke-dasharray="4 3"/>' +
        '<rect class="splint-glow" x="96" y="156" width="166" height="16" rx="6" fill="#0284c7" opacity="0.75"/>' +
        '<line x1="126" y1="126" x2="126" y2="174" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="226" y1="120" x2="226" y2="174" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>' +
        '<g class="splint-glow">' +
        '<rect x="146" y="92" width="60" height="24" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
        '<text x="176" y="108" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="800">' + L.fracture_towel + '</text>' +
        '</g>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.fracture_footer + '</text>',
        L.fracture_aria
      );
    },

    'check-response': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<rect x="20" y="176" width="320" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>' +
        '<circle cx="96" cy="140" r="24" fill="#334155"/>' +
        '<path d="M120 146 Q180 124 276 146 L276 174 L118 174 Z" fill="#475569"/>' +
        '<g class="shoulder-tap-hand">' +
        '<path d="M156 58 L142 118" stroke="#0284c7" stroke-width="14" stroke-linecap="round"/>' +
        '<circle cx="140" cy="122" r="11" fill="#0284c7" stroke="#ffffff" stroke-width="2.5"/>' +
        '</g>' +
        '<path class="signal-wave" d="M62 114 Q46 128 62 142" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="196" y="24" width="140" height="30" rx="14" fill="#0284c7"/>' +
        '<text x="266" y="43" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">' + L.check_shout + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.check_footer + '</text>',
        L.check_aria
      );
    },

    'poisoning-call': function (opts) {
      var L = getLabels(opts);
      return wrapSvg(
        '<circle class="signal-wave" cx="118" cy="110" r="38" fill="none" stroke="#7c3aed" stroke-width="3"/>' +
        '<circle cx="118" cy="110" r="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>' +
        '<text x="118" y="106" text-anchor="middle" fill="#5b21b6" font-size="18" font-weight="900">114</text>' +
        '<text x="118" y="124" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="800">' + L.poison_sub + '</text>' +
        '<rect x="192" y="54" width="128" height="48" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
        '<text x="256" y="75" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">' + L.poison_pack1 + '</text>' +
        '<text x="256" y="92" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">' + L.poison_pack2 + '</text>' +
        '<rect x="192" y="114" width="128" height="48" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
        '<text x="256" y="136" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">' + L.poison_dont1 + '</text>' +
        '<text x="256" y="153" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700">' + L.poison_dont2 + '</text>' +
        '<text x="180" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' + L.poison_footer + '</text>',
        L.poison_aria
      );
    }
  };

  function renderManeuver(key, options) {
    var fn = MANEUVERS[key] || MANEUVERS['check-response'];
    return fn(options || {});
  }

  function renderBodyMap(selectedZone, lang) {
    var L = getLabels({ lang: lang });
    var zones = [
      { id: 'head', cx: 140, cy: 40, label: L.zones.head },
      { id: 'throat', cx: 140, cy: 76, label: L.zones.throat },
      { id: 'chest', cx: 140, cy: 116, label: L.zones.chest },
      { id: 'arm', cx: 74, cy: 148, label: L.zones.arm },
      { id: 'abdomen', cx: 140, cy: 162, label: L.zones.abdomen },
      { id: 'leg', cx: 166, cy: 256, label: L.zones.leg }
    ];

    var hotspotsSvg = zones
      .map(function (z) {
        var selClass = z.id === selectedZone ? ' is-selected' : '';
        return (
          '<g class="body-hotspot' + selClass + '" data-zone="' + z.id + '" tabindex="0" role="button" aria-label="' + z.label + '">' +
          '<circle class="hotspot-ring" cx="' + z.cx + '" cy="' + z.cy + '" r="18"/>' +
          '<circle class="hotspot-core" cx="' + z.cx + '" cy="' + z.cy + '" r="7"/>' +
          '<rect x="' + (z.cx + 16) + '" y="' + (z.cy - 11) + '" width="64" height="22" rx="6" fill="#0f172a" opacity="0.86"/>' +
          '<text x="' + (z.cx + 48) + '" y="' + (z.cy + 4) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">' + z.label + '</text>' +
          '</g>'
        );
      })
      .join('');

    return (
      '<svg viewBox="0 0 280 360" role="img" aria-label="' + L.bodymap_aria + '">' +
      '<circle cx="140" cy="40" r="24" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="128" y="64" width="24" height="18" rx="6" fill="#cbd5e1"/>' +
      '<path d="M96 86 Q140 76 184 86 L196 168 Q196 186 176 188 L174 328 Q174 340 160 340 Q148 340 148 328 L145 204 L135 204 L132 328 Q132 340 120 340 Q106 340 106 328 L104 188 Q84 186 84 168 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M94 92 L62 178 Q58 190 70 194 Q80 196 84 184 L106 122" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M186 92 L218 178 Q222 190 210 194 Q200 196 196 184 L174 122" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      hotspotsSvg +
      '</svg>'
    );
  }

  global.IlkAnAnimations = {
    MANEUVER_KEYS: Object.keys(MANEUVERS),
    renderManeuver: renderManeuver,
    renderBodyMap: renderBodyMap
  };
})(window);
