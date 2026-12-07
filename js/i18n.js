/* =========================================================
   İlkAn — Çift Dilli (TR / EN) Sözlük & Tıbbi Çeviri Katmanı
   ========================================================= */
(function (global) {
  'use strict';

  var currentLang = 'tr';
  try {
    var saved = global.localStorage.getItem('ilkan_lang');
    if (saved === 'en' || saved === 'tr') {
      currentLang = saved;
    }
  } catch (e) {}

  var UI = {
    tr: {
      page_title: 'İlkAn — Acil Durum & İlk Yardım Rehberi (HCI Prototipi)',
      skip_link: 'Ana içeriğe atla',
      brand_sub: 'Akıllı İlk Yardım',
      tab_emergency: 'Acil Mod',
      tab_learn: 'Öğren & Simülasyon',
      tab_hci: 'HCI & Karşılaştırma',
      settings_btn: 'Ayarlar',
      settings_menu_title: 'Ayarlar & Erişilebilirlik',
      settings_lang_label: 'Dil / Language',
      contrast_label: 'Kontrast',
      btn_112: '112 ACİL',
      hero_title: 'Şu an ne oluyor?',
      home_crumb: 'Tüm Durumlar',
      hero_sub: 'Durumu seçin; gereksiz metin olmadan, canlı animasyonlu ve net adımlarla sizi yönlendirelim.',
      flow_back: 'Geri',
      flow_prev_step: 'Önceki Adım',
      flow_all_cases: 'Tüm Durumlar',
      anim_badge: 'CANLI HAREKET REHBERİ',
      speed_1x: '1x Gerçek Hız',
      speed_05x: '0.5x Yavaş',
      speed_pause: 'Duraklat',
      dont_do_title: 'BUNU YAPMA! (Hata Önleme)',
      default_next_label: 'Tamamlandı (Ana Ekran)',
      default_alt_label: 'Durum Değişti',
      default_yes: 'EVET',
      default_no: 'HAYIR',

      /* Dinamik Widget'lar */
      cpr_goal: '/ 30 bası',
      cpr_goal_hands_only: 'Kesintisiz',
      cpr_phase_ready: 'Hazır • 110 BPM Ritim',
      cpr_cycle_html: 'Döngü: <strong id="cpr-cycle-num">{cycle}</strong> • Sesli &amp; Görsel Senkron',
      cpr_start: '▶ Metronomu Başlat',
      cpr_stop: '⏹ Metronomu Durdur',
      cpr_hands_only_btn: 'Sadece Göğüs Basısı',
      cpr_phase_press: '⬇️ Göğse Bas (110 BPM)',
      cpr_phase_breath: '💨 2 Kurtarıcı Nefes Ver (veya devam et)',
      heimlich_pill_back: '1. Sırt Vuruşu:',
      heimlich_pill_thrust: '2. Heimlich:',
      heimlich_add_back: '+ Sırt Vuruşu Say',
      heimlich_add_thrust: '+ Heimlich Basısı Say',
      infant_pill_back: '1. Sırt Vuruşu:',
      infant_pill_chest: '2. 2 Parmak Bası:',
      infant_add_back: '+ Sırt Vuruşu Say',
      infant_add_chest: '+ 2 Parmak Basısı Say',
      burn_label: 'SOĞUTMA SAYACI (15 DK)',
      burn_start: '▶ Soğutma Sayacını Başlat',
      timer_resume: '▶ Devam Et',
      timer_pause: '⏸ Duraklat',
      bleed_label: 'KESİNTİSİZ BASKI SÜRESİ',
      bleed_start: '▶ Baskı Kronometresi',

      /* Öğren & Simülasyon */
      learn_pill: 'SAKİN ZAMANLAR İÇİN AKTİF ÖĞRENME',
      learn_title: 'Öğren & Vaka Simülasyonu',
      learn_sub: 'Vücut bölgelerine göre müdahaleleri inceleyin veya 10 saniyelik acil vaka simülatöründe reflekslerinizi test edin.',
      learn_crumb_bodymap: 'Vücut Haritası',
      learn_crumb_sim: '10 Sn Vaka Simülatörü',
      learn_heading_bodymap: 'İnteraktif Vücut Haritası',
      learn_heading_sim: '10 Saniye Vaka Simülatörü',
      learn_sub_bodymap: 'Vücut bölgelerine tıklayarak temel ilk yardım müdahalelerini ve en yaygın hataları inceleyin.',
      learn_sub_sim: 'Gerçekçi acil durum vakalarında 10 saniye içinde doğru ilk yardım kararını vererek reflekslerinizi test edin.',
      subtab_bodymap: '🧍 Vücut Haritası',
      subtab_sim: '⏱️ 10 Sn Vaka Simülatörü',
      bodymap_head: 'Bölge Seçin',
      bodymap_hint: 'Tıklayarak incele',
      zone_do_title: '✓ Temel Müdahale',
      zone_dont_title: '⛔ En Yaygın Hata',
      zone_launch_btn: 'Bu Senaryoyu Acil Modda Aç',
      sim_badge: 'ZAMAN BASKISI SİMÜLASYONU',
      sim_intro_title: '10 Saniyen Var, Ne Yaparsın?',
      sim_intro_sub: 'Gerçek acil durumlarda karar verme süreniz kritik önem taşır. Karşınıza 6 günlük hayat vakası çıkacak; her vaka için <strong>10 saniyeniz</strong> var.',
      sim_stat_cases: 'Gerçekçi Vaka',
      sim_stat_sec_num: '10 sn',
      sim_stat_sec: 'Vaka Başı Süre',
      sim_stat_instant_num: 'Anlık',
      sim_stat_instant: 'HCI Geri Bildirimi',
      sim_start_btn: 'Simülasyonu Başlat',
      sim_next_btn: 'Sonraki Vaka →',
      sim_done_badge: 'SİMÜLASYON TAMAMLANDI',
      sim_restart_btn: 'Tekrar Dene ↻',
      sim_progress: 'Vaka {cur} / {total}',
      sim_sec_unit: '{sec} sn',
      sim_timeout: '⏱️ Süre Doldu!',
      sim_correct_title: '✅ Doğru Karar! ({sec} sn)',
      sim_wrong_title: '❌ Hatalı Müdahale',
      sim_score_title: 'Skorunuz: {score} / {total}',
      sim_summary_high: 'Harika! Zaman baskısı altında doğru ilk yardım kararlarını hızla verdiniz.',
      sim_summary_low: 'Panik simülasyonunda birkaç kritik tuzak vardı; Acil Mod akışlarını inceleyerek refleksinizi güçlendirebilirsiniz.',

      /* HCI & Karşılaştırma */
      hci_pill: 'İNSAN-BİLGİSAYAR ETKİLEŞİMİ RAPOR VE DEMO PANELİ',
      hci_title: 'Neden İlkAn? (Eski vs. Yeni Arayüz)',
      hci_sub: 'Klasik ilk yardım web sitelerinin neden panik anında başarısız olduğunu canlı zamanlayıcı testiyle deneyimleyin.',
      ab_title: '🧪 Canlı Bilişsel Yük Deneyi',
      ab_task: 'Görev: <strong>“Bebek boğulmasında göğüs basısı nereden ve kaç kez yapılır?”</strong> bilgisini iki arayüzde de bulup tıklayın.',
      ab_old_label: 'Eski Site Süresi:',
      ab_new_label: 'İlkAn Süresi:',
      ab_measuring: 'Ölçülüyor...',
      ab_reached: '{sec} (Ulaşıldı!)',
      ab_start_old: '⏱️ Eski Sitede Bulmayı Dene',
      ab_start_new: '⚡ İlkAn\'da Direkt Test Et',
      legacy_ad: '[REKLAM] Vitamin Takviyelerinde %40 İndirim — Şimdi Tıkla!',
      legacy_nav: 'Ana Sayfa | Hakkımızda | Blog | Diyet | Güzellik | İletişim | SSS | Gizlilik',
      legacy_h3: 'İlk Yardım Nedir ve Temel Yaşam Desteği Tarihçesi Hakkında Bilinmesi Gerekenler',
      legacy_p1: 'İlk yardım, herhangi bir kaza ya da yaşamı tehlikeye düşüren bir durumda, sağlık görevlilerinin tıbbi yardımı sağlanıncaya kadar, hayatın kurtarılması ya da durumun daha kötüye gitmesini önleyebilmek amacıyla olay yerinde, tıbbi araç gereç aranmaksızın mevcut araç ve gereçlerle yapılan ilaçsız uygulamalardır. Ülkemizde ve dünyada her yıl milyonlarca ev kazası meydana gelmekte olup...',
      legacy_p2_prefix: 'Solunum yolu tıkanıklıkları tam tıkanma ve kısmi tıkanma olarak ikiye ayrılmaktadır. Kısmi tıkanmada hasta öksürebilir, nefes alabilir ve konuşabilir. Bu durumda hastaya dokunulmaz ve öksürmeye teşvik edilir. Ancak tam tıkanma durumunda kişi nefes alamaz, acı çeker, ellerini boynuna götürür, konuşamaz ve rengi morarmaya başlar. Yetişkinlerde ve 1 yaş üstü çocuklarda Heimlich manevrası uygulanırken sırt vuruşu ile karın basısı dönüşümlü yapılır. Küçük bebeklerde ise anatomik yapı farklı olduğu için karın basısı organlara zarar verebileceğinden kesinlikle uygulanmaz; bunun yerine bebek kurtarıcının koluna yüzüstü yatırılarak iki kürek kemiği arasına 5 kez hafifçe vurulur, ardından sırtüstü çevrilip ',
      legacy_answer: 'iki meme başı hizasındaki göğüs kemiğinin alt yarısına 2 parmakla 5 kez göğüs basısı',
      legacy_p2_suffix: ' uygulanır ve cisim çıkana kadar devam edilir. Ayrıca yanıklarda kesinlikle yoğurt sürülmemesi gerektiği de unutulmamalıdır...',
      modern_bar: 'İlkAn • Acil Mod Akışı',
      modern_step1: '<strong>Boğulma</strong> kartına tıkla',
      modern_step2: '<strong>Bebek (0–1 Yaş)</strong> seç',
      modern_step3: 'Canlı animasyon + <strong>“2 parmakla 5 göğüs basısı”</strong> ekranda!',
      modern_badge: 'SONUÇ: %75+ DAHA AZ BİLİŞSEL YÜK',
      modern_desc: 'Paragraf aramak yerine 2 dokunuşta görsel, sesli ve hata önlemeli adım kartına ulaşılır.',
      modern_jump: 'Canlı Örneği Aç (Bebek Boğulma) →',
      principles_title: 'Uygulanan Temel HCI Prensipleri',
      p1_tag: 'Fitts Yasası',
      p1_title: 'Titreyen Eller İçin Dev Hedefler',
      p1_desc: 'Kritik butonlar minimum 64px yüksekliğinde, yüksek aralıklı ve tek başparmakla ulaşılabilecek şekilde tasarlandı.',
      p2_tag: 'Hick Yasası',
      p2_title: 'Karar Süresini Kısaltma',
      p2_desc: 'Ana ekranda yalnızca 6 temel kategori, triyaj ekranlarında ise sadece EVET / HAYIR ikili seçimi sunulur.',
      p3_tag: 'Dual Coding Kuramı',
      p3_title: 'Görsel Hareket + Emir Cümlesi',
      p3_desc: 'Panik anında metin okuma kapasitesi düşer; 110 BPM CPR ve Heimlich J-hareketi canlı SVG animasyonuyla taklit edilir.',
      p4_tag: 'Hata Önleme (Poka-Yoke)',
      p4_title: '“BUNU YAPMA!” & Kaydırarak 112',
      p4_desc: 'Yanlışlıkla 112 aramayı önlemek için kaydırmalı arama; tehlikeli halk efsanelerine karşı kırmızı uyarı şeridi yer alır.',
      p5_tag: 'Çok Kipli Etkileşim',
      p5_title: 'Sesli Okuma + Sesli Komut + Metronom',
      p5_desc: 'Eller hastadayken Web Audio 110 BPM ritmi, SpeechSynthesis okuma ve SpeechRecognition sesli komut desteği sunar.',
      p6_tag: 'WCAG & Erişilebilirlik',
      p6_title: 'Yüksek Kontrast & Azaltılmış Hareket',
      p6_desc: 'Güneş altında veya düşük ışıkta okunabilir yüksek kontrast modu, klavye navigasyonu ve <code>prefers-reduced-motion</code> desteği.',
      guide_title: '📋 Sunum İçin Hazır A/B Kullanıcı Testi Planı',
      guide_tasks_title: 'Önerilen Test Görevleri (8–10 Katılımcı)',
      guide_t1: '<strong>Görev 1:</strong> “Bilinci kapalı ama nefes alan kişiye hangi pozisyonu verirsin?”',
      guide_t2: '<strong>Görev 2:</strong> “Kalp masajı ritmini 15 saniye boyunca doğru hızda uygula.”',
      guide_t3: '<strong>Görev 3:</strong> “Sıcak su yanığında yapılmaması gereken şeyi bul.”',
      guide_metrics_title: 'Ölçülecek Metrikler',
      guide_m1: '<strong>Görev Tamamlama Süresi (sn):</strong> Eski web sayfası vs. İlkAn',
      guide_m2: '<strong>Hata &amp; Yanlış Tıklama Sayısı:</strong> Menüde kaybolma oranı',
      guide_m3: '<strong>SUS (System Usability Scale) &amp; NASA-TLX:</strong> Algılanan bilişsel yük skoru',

      /* Mobil Alt Çubuk & 112 Modal & Footer */
      mob_emergency: '🚨 Acil',
      mob_learn: '🎓 Öğren',
      mob_hci: '📊 HCI',
      mob_112: '📞 112',
      modal_pill: 'ACİL ÇAĞRI & KONUM KARTI',
      modal_title: '112 Acil Yardım Hattı',
      modal_loc_title: '📍 Mevcut Konumunuz (112\'ye Okumak İçin)',
      gps_refresh: 'GPS Yenile',
      gps_demo: 'Demo Konum',
      gps_default: 'Konum bekleniyor veya demo için “Demo Konum” butonuna basın.',
      gps_loading: 'Konum alınıyor...',
      gps_unsupported: 'Tarayıcı konum API desteklemiyor; “Demo Konum” butonunu kullanın.',
      gps_denied: 'Konum izni alınamadı (dosya/tarayıcı kısıtı). Sunum için “Demo Konum” kullanın.',
      gps_demo_val: 'Mühendislik Fakültesi B-Blok, Kampüs Girişi (41.02850, 28.88910)',
      gps_coords: 'Enlem: {lat}, Boylam: {lng} (±{acc}m)',
      script_title: '🗣️ Telefonda 112 Operatörüne Şunu Okuyun:',
      script_active: '“Acil sağlık ekibine ihtiyacım var. Durum: {scenario} ({title}).',
      script_idle: '“Acil sağlık ekibine ihtiyacım var. Olay yerinde ilk yardım uyguluyorum.',
      script_loc_known: ' Konumum: {loc}”',
      script_loc_unknown: ' Konum bilgimi paylaşıyorum.”',
      slide_label: 'Yanlış aramayı önlemek için sağa kaydırın:',
      slide_prompt: '📞 112\'yi Aramak İçin Sona Kaydır →',
      call_ready: '✅ Arama bağlantısı hazırlandı (HCI Prototip Simülasyonu):',
      call_link: 'tel:112 Bağlantısını Aç',
      call_reset: 'Sıfırla',
      footer_disclaimer: '<strong>İlkAn HCI Prototipi</strong> — Bu arayüz bir eğitim ve araştırma prototipidir. Tıbbi adımlar genel ilk yardım standartlarını referans alır; gerçek acil durumlarda derhal <strong>112 Acil Çağrı Merkezi</strong>\'ni arayın.'
    },

    en: {
      page_title: 'İlkAn — Emergency & First Aid Guide (HCI Prototype)',
      skip_link: 'Skip to main content',
      brand_sub: 'Smart First Aid',
      tab_emergency: 'Emergency Mode',
      tab_learn: 'Learn & Simulation',
      tab_hci: 'HCI & Comparison',
      settings_btn: 'Settings',
      settings_menu_title: 'Settings & Accessibility',
      settings_lang_label: 'Language / Dil',
      contrast_label: 'Contrast',
      btn_112: '112 EMERGENCY',
      hero_title: 'What is happening right now?',
      home_crumb: 'All Emergencies',
      hero_sub: 'Select the emergency; follow step-by-step animated instructions without walls of text.',
      flow_back: 'Back',
      flow_prev_step: 'Previous Step',
      flow_all_cases: 'All Cases',
      anim_badge: 'LIVE MOTION GUIDE',
      speed_1x: '1x Real Speed',
      speed_05x: '0.5x Slow',
      speed_pause: 'Pause',
      dont_do_title: 'DON\'T DO THIS! (Error Prevention)',
      default_next_label: 'Done (Home Screen)',
      default_alt_label: 'Situation Changed',
      default_yes: 'YES',
      default_no: 'NO',

      /* Dynamic Widgets */
      cpr_goal: '/ 30 beats',
      cpr_goal_hands_only: 'Continuous',
      cpr_phase_ready: 'Ready • 110 BPM Rhythm',
      cpr_cycle_html: 'Cycle: <strong id="cpr-cycle-num">{cycle}</strong> • Audio &amp; Visual Sync',
      cpr_start: '▶ Start Metronome',
      cpr_stop: '⏹ Stop Metronome',
      cpr_hands_only_btn: 'Hands-Only CPR',
      cpr_phase_press: '⬇️ Push Chest (110 BPM)',
      cpr_phase_breath: '💨 Give 2 Rescue Breaths (or continue)',
      heimlich_pill_back: '1. Back Blows:',
      heimlich_pill_thrust: '2. Heimlich:',
      heimlich_add_back: '+ Count Back Blow',
      heimlich_add_thrust: '+ Count Thrust',
      infant_pill_back: '1. Back Blows:',
      infant_pill_chest: '2. 2-Finger Thrusts:',
      infant_add_back: '+ Count Back Blow',
      infant_add_chest: '+ Count 2-Finger Thrust',
      burn_label: 'COOLING TIMER (15 MIN)',
      burn_start: '▶ Start Cooling Timer',
      timer_resume: '▶ Resume',
      timer_pause: '⏸ Pause',
      bleed_label: 'CONTINUOUS PRESSURE TIME',
      bleed_start: '▶ Pressure Stopwatch',

      /* Learn & Simulation */
      learn_pill: 'ACTIVE LEARNING FOR CALM MOMENTS',
      learn_title: 'Learn & Case Simulation',
      learn_sub: 'Explore interventions by body region or test your reflexes in the 10-second emergency case simulator.',
      learn_crumb_bodymap: 'Body Map',
      learn_crumb_sim: '10s Case Simulator',
      learn_heading_bodymap: 'Interactive Body Map',
      learn_heading_sim: '10-Second Case Simulator',
      learn_sub_bodymap: 'Click any body region to inspect core first-aid interventions and common mistakes.',
      learn_sub_sim: 'Test your emergency reflexes by choosing the right first-aid action within 10 seconds.',
      subtab_bodymap: '🧍 Body Map',
      subtab_sim: '⏱️ 10s Case Simulator',
      bodymap_head: 'Select Area',
      bodymap_hint: 'Click to inspect',
      zone_do_title: '✓ Core Intervention',
      zone_dont_title: '⛔ Most Common Mistake',
      zone_launch_btn: 'Open This Scenario in Emergency Mode',
      sim_badge: 'TIME-PRESSURE SIMULATION',
      sim_intro_title: 'You Have 10 Seconds — What Do You Do?',
      sim_intro_sub: 'Decision speed is critical in real emergencies. You will face 6 real-life scenarios with <strong>10 seconds</strong> each.',
      sim_stat_cases: 'Realistic Cases',
      sim_stat_sec_num: '10 sec',
      sim_stat_sec: 'Time Per Case',
      sim_stat_instant_num: 'Instant',
      sim_stat_instant: 'HCI Feedback',
      sim_start_btn: 'Start Simulation',
      sim_next_btn: 'Next Case →',
      sim_done_badge: 'SIMULATION COMPLETE',
      sim_restart_btn: 'Try Again ↻',
      sim_progress: 'Case {cur} / {total}',
      sim_sec_unit: '{sec} s',
      sim_timeout: '⏱️ Time\'s Up!',
      sim_correct_title: '✅ Correct Decision! ({sec} s)',
      sim_wrong_title: '❌ Incorrect Action',
      sim_score_title: 'Your Score: {score} / {total}',
      sim_summary_high: 'Great job! You made accurate first-aid decisions rapidly under time pressure.',
      sim_summary_low: 'There were a few critical traps under panic simulation; review the Emergency Mode flows to sharpen your reflexes.',

      /* HCI & Comparison */
      hci_pill: 'HUMAN-COMPUTER INTERACTION REPORT & DEMO PANEL',
      hci_title: 'Why İlkAn? (Legacy vs. Modern UI)',
      hci_sub: 'Experience why traditional first-aid websites fail during panic through a live timed comparison.',
      ab_title: '🧪 Live Cognitive Load Experiment',
      ab_task: 'Task: Find and click <strong>“where and how many chest thrusts are given for a choking infant”</strong> in both interfaces.',
      ab_old_label: 'Legacy Site Time:',
      ab_new_label: 'İlkAn Time:',
      ab_measuring: 'Measuring...',
      ab_reached: '{sec} (Found!)',
      ab_start_old: '⏱️ Try Finding in Legacy Site',
      ab_start_new: '⚡ Test Directly in İlkAn',
      legacy_ad: '[AD] 40% Off Vitamin Supplements — Click Now!',
      legacy_nav: 'Home | About Us | Blog | Diet | Beauty | Contact | FAQ | Privacy',
      legacy_h3: 'What Is First Aid and Essential History of Basic Life Support You Need to Know',
      legacy_p1: 'First aid refers to immediate, non-pharmacological interventions performed at the scene of an accident or life-threatening emergency using available materials until professional medical help arrives, aimed at saving lives or preventing deterioration. Millions of household accidents occur every year worldwide...',
      legacy_p2_prefix: 'Airway obstructions are divided into complete and partial obstructions. In a partial obstruction, the person can cough, breathe, and speak. In this case, do not touch the person and encourage coughing. However, in complete obstruction the person cannot breathe, clutches their throat, cannot speak, and turns bluish. For adults and children over 1 year old, back blows and abdominal thrusts (Heimlich maneuver) are alternated. In infants, abdominal thrusts must never be used because they can injure internal organs; instead, lay the infant face down along your forearm, deliver 5 gentle blows between the shoulder blades, then turn face up and apply ',
      legacy_answer: '5 chest thrusts with 2 fingers on the lower half of the sternum between the nipples',
      legacy_p2_suffix: ' and repeat until the object is expelled. Also remember never to apply yogurt to burns...',
      modern_bar: 'İlkAn • Emergency Mode Flow',
      modern_step1: 'Tap the <strong>Choking</strong> card',
      modern_step2: 'Select <strong>Infant (0–1 Yr)</strong>',
      modern_step3: 'Live animation + <strong>“5 chest thrusts with 2 fingers”</strong> right on screen!',
      modern_badge: 'RESULT: 75%+ LESS COGNITIVE LOAD',
      modern_desc: 'Instead of scanning dense paragraphs, reach a visual, voice-guided, error-proofed action card in 2 taps.',
      modern_jump: 'Open Live Example (Infant Choking) →',
      principles_title: 'Core HCI Principles Applied',
      p1_tag: 'Fitts’s Law',
      p1_title: 'Large Targets for Shaking Hands',
      p1_desc: 'Critical buttons are at least 64px tall with generous spacing and thumb-zone accessibility.',
      p2_tag: 'Hick’s Law',
      p2_title: 'Reducing Decision Time',
      p2_desc: 'Only 6 primary categories on the home screen and binary YES / NO choices on triage screens.',
      p3_tag: 'Dual Coding Theory',
      p3_title: 'Visual Motion + Imperative Cues',
      p3_desc: 'Reading comprehension collapses under panic; 110 BPM CPR and Heimlich J-motion are mirrored via live SVG animations.',
      p4_tag: 'Error Prevention (Poka-Yoke)',
      p4_title: '“DON\'T DO THIS!” & Slide-to-Call 112',
      p4_desc: 'Slide-to-Call prevents accidental 112 dialing; red alert strips block dangerous folk myths.',
      p5_tag: 'Multimodal Interaction',
      p5_title: 'Voice Output + Voice Commands + Metronome',
      p5_desc: 'When hands are occupied, Web Audio 110 BPM rhythm, SpeechSynthesis narration, and SpeechRecognition commands take over.',
      p6_tag: 'WCAG & Accessibility',
      p6_title: 'High Contrast & Reduced Motion',
      p6_desc: 'High-contrast mode readable in bright sun or dark rooms, keyboard navigation, and <code>prefers-reduced-motion</code> support.',
      guide_title: '📋 Ready-to-Use A/B Usability Test Plan',
      guide_tasks_title: 'Recommended Test Tasks (8–10 Participants)',
      guide_t1: '<strong>Task 1:</strong> “Which position do you place an unconscious but breathing person in?”',
      guide_t2: '<strong>Task 2:</strong> “Perform chest compressions at the correct rhythm for 15 seconds.”',
      guide_t3: '<strong>Task 3:</strong> “Find what should never be applied to a hot-water burn.”',
      guide_metrics_title: 'Metrics to Measure',
      guide_m1: '<strong>Task Completion Time (s):</strong> Legacy website vs. İlkAn',
      guide_m2: '<strong>Error &amp; Misclick Count:</strong> Navigation disorientation rate',
      guide_m3: '<strong>SUS (System Usability Scale) &amp; NASA-TLX:</strong> Perceived cognitive workload score',

      /* Mobile Bar & 112 Modal & Footer */
      mob_emergency: '🚨 Urg',
      mob_learn: '🎓 Learn',
      mob_hci: '📊 HCI',
      mob_112: '📞 112',
      modal_pill: 'EMERGENCY CALL & LOCATION CARD',
      modal_title: '112 Emergency Helpline',
      modal_loc_title: '📍 Your Current Location (Read to 112)',
      gps_refresh: 'Refresh GPS',
      gps_demo: 'Demo Location',
      gps_default: 'Waiting for location or click “Demo Location” for classroom presentation.',
      gps_loading: 'Acquiring GPS location...',
      gps_unsupported: 'Browser Geolocation API unsupported; use “Demo Location”.',
      gps_denied: 'Location permission denied (file/browser restriction). Use “Demo Location” for demo.',
      gps_demo_val: 'Engineering Faculty Block B, Campus Gate (41.02850, 28.88910)',
      gps_coords: 'Lat: {lat}, Lng: {lng} (±{acc}m)',
      script_title: '🗣️ Read This Aloud to the 112 Operator:',
      script_active: '“I need an emergency ambulance. Situation: {scenario} ({title}).',
      script_idle: '“I need an emergency ambulance. I am giving first aid on scene.',
      script_loc_known: ' My location: {loc}”',
      script_loc_unknown: ' Sharing my current location.”',
      slide_label: 'Slide right to prevent accidental dialing:',
      slide_prompt: '📞 Slide to End to Call 112 →',
      call_ready: '✅ Call link prepared (HCI Prototype Simulation):',
      call_link: 'Open tel:112 Link',
      call_reset: 'Reset',
      footer_disclaimer: '<strong>İlkAn HCI Prototype</strong> — Educational and research prototype. Medical steps follow standard bystander guidelines; in real emergencies always call <strong>112 Emergency Services</strong> immediately.'
    }
  };

  var EN_DATA = {
    EMERGENCIES: {
      cardiac: {
        title: 'Unresponsive / Cardiac Arrest',
        subtitle: 'Fainting, no response, or not breathing (Adult & Infant)'
      },
      choking: {
        title: 'Choking (Airway Blocked)',
        subtitle: 'Cannot breathe, clutching throat (Adult & Infant)'
      },
      bleeding: {
        title: 'Severe Bleeding',
        subtitle: 'Spurting or uncontrolled active bleeding'
      },
      burn: {
        title: 'Burn Care',
        subtitle: 'Hot liquid, flame, chemical, or electrical burn'
      },
      fracture: {
        title: 'Fracture / Dislocation / Sprain',
        subtitle: 'Severe pain, deformity, inability to move limb'
      },
      poisoning: {
        title: 'Poisoning',
        subtitle: 'Medication, cleaning chemical, gas, or spoiled food'
      }
    },

    NODES: {
      cardiac_age: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'Triage 1 / 3',
        title: 'Is the unresponsive person an Adult / Child (1+ yr), or an Infant (0–1 yr)?',
        subtitle: 'Infant consciousness check (foot sole) and CPR (2 fingers, 4 cm) differ from adults.',
        caption: 'The correct consciousness check and CPR method are selected automatically by age.',
        yesLabel: 'ADULT or Child 1+ Yr',
        yesSub: 'Shoulder tap • 5–6 cm CPR',
        noLabel: 'INFANT (0–1 Year)',
        noSub: 'Foot-sole tap • 2-finger CPR',
        dontDo: 'Never use two hands at full adult force on an infant and never shake an infant!',
        speechText: 'Is the unresponsive person an adult or child over 1 year old, or an infant under 1 year? Choose now.'
      },
      cardiac_response: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'Triage 2 / 3',
        title: 'Is the scene safe first? Does the person respond when you tap their shoulders?',
        subtitle: 'Gently tap both shoulders and shout loudly: “Are you okay?”',
        caption: 'Tap shoulders gently; never shake the head or neck forcefully.',
        yesLabel: 'YES, Responsive',
        yesSub: 'Speaking or moving',
        noLabel: 'NO, Unresponsive',
        noSub: 'No response to voice or touch',
        dontDo: 'Do not splash water on an unresponsive person, slap them, or try to stand them up.',
        speechText: 'First check scene safety. Gently tap the person on the shoulders and ask loudly, Are you okay? Do they respond?'
      },
      cardiac_conscious: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'Observation',
        title: 'Keep the Person Resting in Position and Monitor Closely',
        caption: 'Help them breathe comfortably and watch their level of consciousness.',
        bullets: [
          'Loosen any tight collar, tie, or belt — eases breathing and circulation.',
          'Call 112 immediately for chest pain, shortness of breath, numbness, or slurred speech (heart attack/stroke signs).',
          'If they lose consciousness, tap the button below right away to check breathing.'
        ],
        dontDo: 'Do not force water or sugary drinks into someone who just fainted; it can cause choking.',
        speechText: 'If responsive, keep them resting where they are and loosen tight clothing. Call 112 if there is chest pain.',
        nextLabel: 'Return to Home',
        altLabel: 'Became Unresponsive! (Check Breathing)'
      },
      cardiac_breath: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'Triage 3 / 3',
        title: 'Have someone call 112! Is the person breathing NORMALLY for 10 seconds?',
        subtitle: 'Gently tilt the chin up; watch if the chest rises and falls steadily.',
        caption: 'Occasional gasping or gurgling breaths are NOT normal breathing.',
        yesLabel: 'YES, Breathing Normally',
        yesSub: 'Chest rises and falls regularly',
        noLabel: 'NO, Not Breathing / Gasping',
        noSub: 'Start Emergency CPR Now',
        dontDo: 'Do not mistake rare gasping breaths (agonal breathing) for normal breathing and delay CPR.',
        speechText: 'Have someone call 112 and fetch an AED. Look at the chest for 10 seconds. Are they breathing normally?'
      },
      cardiac_recovery: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'Intervention',
        title: 'Place in the Recovery (Side) Position',
        caption: 'Roll onto their side so the tongue cannot block the airway.',
        bullets: [
          'Place the near arm out at a right angle; tuck the back of the far hand against their near cheek (supports the head).',
          'Bend the far knee and pull from shoulder and hip to roll them onto their side (keeps the body stable).',
          'Tilt the chin slightly back with mouth angled down — keeps the tongue clear and drains fluids; check breathing every minute.'
        ],
        dontDo: 'Never leave an unconscious person flat on their back (vomit or tongue may block the airway). Avoid turning if spinal trauma is suspected unless airway is at risk.',
        speechText: 'If breathing normally, place in the recovery position. Roll them gently onto their side with hand under cheek and upper knee bent. Monitor breathing until 112 arrives.',
        nextLabel: 'Done (Home Screen)',
        altLabel: 'Stopped Breathing! Switch to CPR'
      },
      cardiac_cpr: {
        scenarioTitle: 'Consciousness & Heart',
        stepLabel: 'CPR • 110 BPM',
        title: 'Start Continuous Chest Compressions (CPR)',
        caption: 'Hands centered on chest bone, elbows locked, 100–120 compressions per minute.',
        bullets: [
          'Lay them flat on a firm surface; place one hand heel on the center of the breastbone and lock your other hand on top.',
          'Keep elbows straight and push 5–6 cm deep at 100–120 (110 BPM), allowing full recoil — full release lets the heart refill with blood.',
          'If trained, give 30 compressions + 2 breaths; otherwise do continuous compressions and turn on an AED if nearby.'
        ],
        dontDo: 'Do not lean on the chest between compressions. Do not stop until 112 paramedics take over.',
        speechText: 'Start CPR immediately. Place hands on the center of the chest, lock your elbows, and push 5 centimeters deep at 110 beats per minute. You can start the metronome now.',
        nextLabel: 'Breathing Returned → Recovery Position'
      },
      cardiac_infant_response: {
        scenarioTitle: 'Infant Consciousness & Heart',
        stepLabel: 'Triage 2 / 3',
        title: 'Is the scene safe? Does the infant respond when you tap the sole of their foot?',
        subtitle: 'Never shake an infant or tap shoulders forcefully; gently tap the foot sole and call out.',
        caption: 'Look for crying, eye opening, or arm and leg movement.',
        yesLabel: 'YES, Responsive',
        yesSub: 'Crying or moving',
        noLabel: 'NO, Unresponsive / Limp',
        noSub: 'No response to sound or touch',
        dontDo: 'Never shake an infant (Shaken Baby Syndrome), splash water on their face, or hold them upside down.',
        speechText: 'Check scene safety first. Gently tap the sole of the infant’s foot and call out. Do they respond?'
      },
      cardiac_infant_conscious: {
        scenarioTitle: 'Infant Consciousness & Heart',
        stepLabel: 'Observation',
        title: 'Comfort the Infant in Your Arms and Monitor Closely',
        caption: 'Watch the infant’s skin color, breathing, and alertness.',
        bullets: [
          'Comfort the infant in your arms and loosen tight clothes around the chest or neck — supports easier breathing.',
          'Call 112 immediately for bluish skin, labored breathing, high fever, lethargy after a fall, or limpness (oxygen or head injury risk).',
          'If the infant becomes unresponsive, tap the button below right away to check breathing.'
        ],
        dontDo: 'Do not force water, milk, or formula into an infant who just fainted or is drowsy.',
        speechText: 'If responsive, comfort the infant in your arms and loosen tight clothing. Call 112 immediately if there is bluish color or limpness.',
        nextLabel: 'Return to Home',
        altLabel: 'Became Unresponsive! (Check Breathing)'
      },
      cardiac_infant_breath: {
        scenarioTitle: 'Infant Consciousness & Heart',
        stepLabel: 'Triage 3 / 3',
        title: 'Have someone call 112! Is the infant breathing NORMALLY for 10 seconds?',
        subtitle: 'Keep the infant’s head in a NEUTRAL (flat) position; watch chest rise and fall.',
        caption: 'Occasional gasping or gurgling breaths are NOT normal breathing.',
        yesLabel: 'YES, Breathing Normally',
        yesSub: 'Chest rises and falls regularly',
        noLabel: 'NO, Not Breathing / Gasping',
        noSub: 'Start 2-Finger Infant CPR Now',
        dontDo: 'Do not tilt an infant’s head too far back like an adult (it can block the airway); keep it neutral.',
        speechText: 'Have someone call 112. Keep the infant’s head in a neutral position and watch the chest for 10 seconds. Are they breathing normally?'
      },
      cardiac_infant_recovery: {
        scenarioTitle: 'Infant Consciousness & Heart',
        stepLabel: 'Infant Position',
        title: 'Hold the Infant on Their Side in Your Arms (Recovery Cradle)',
        caption: 'Support on their side with the head slightly lower than the body.',
        bullets: [
          'Cradle the infant sideways along your forearm and keep the head neutral with your hand — keeps a narrow infant airway open.',
          'Keep the head slightly lower than the body — prevents saliva or vomit from draining into the windpipe.',
          'Continuously watch chest movement and lip/skin color until 112 arrives.'
        ],
        dontDo: 'Never leave an unconscious infant flat on their back; if breathing stops, switch to CPR immediately below.',
        speechText: 'If breathing normally, cradle the infant sideways in your arms with the head slightly lower than the body. Monitor breathing until 112 arrives.',
        nextLabel: 'Done (Home Screen)',
        altLabel: 'Stopped Breathing! Switch to Infant CPR'
      },
      cardiac_infant_cpr: {
        scenarioTitle: 'Infant Consciousness & Heart',
        stepLabel: 'Infant CPR • 110 BPM',
        title: 'Start Infant CPR with 2 Fingers',
        caption: 'On a firm flat surface, press 4 cm deep with 2 fingers on the lower half of the sternum.',
        bullets: [
          'Lay the infant on a firm flat surface; place 2 fingers (or 2 thumbs) just below the nipple line on the lower half of the breastbone.',
          'Push about 4 cm (1/3 chest depth) at 110 BPM and release completely — lets the infant heart refill with blood.',
          'If trained, seal mouth and nose after 30 pushes and give 2 gentle puffs just lifting the chest (prevents lung injury); otherwise push continuously.'
        ],
        dontDo: 'NEVER use two hands like adult CPR and never blow full adult breaths into an infant’s lungs!',
        speechText: 'Lay the infant on a firm flat surface. Place 2 fingers on the lower half of the breastbone and push 4 centimeters deep at 110 beats per minute. You can start the metronome now.',
        nextLabel: 'Breathing Returned → Infant Position'
      },

      choking_age: {
        scenarioTitle: 'Choking',
        stepLabel: 'Triage 1 / 2',
        title: 'Is the choking person an Adult / Child (1+ yr), or an Infant (0–1 yr)?',
        subtitle: 'Abdominal thrusts (Heimlich) can injure an infant’s organs, so the technique differs.',
        caption: 'The correct anatomical target is selected automatically by age.',
        yesLabel: 'ADULT or Child 1+ Yr',
        yesSub: 'Standing or sitting',
        noLabel: 'INFANT (0–1 Year)',
        noSub: 'Carried in arms',
        dontDo: 'Never perform abdominal Heimlich thrusts on infants or shake them upside down by the legs.',
        speechText: 'Is the choking person an adult or child over 1 year old, or an infant under 1 year? Choose now.'
      },
      choking_cough: {
        scenarioTitle: 'Choking',
        stepLabel: 'Triage 2 / 2',
        title: 'Can the person cough forcefully or speak?',
        subtitle: 'Distinguish between a partial and a complete airway obstruction.',
        caption: 'Clutching the throat with no sound means a COMPLETE obstruction.',
        yesLabel: 'YES, Able to Cough',
        yesSub: 'Partial blockage — air passing',
        noLabel: 'NO, Silent / Turning Blue',
        noSub: 'Complete blockage — Urgent Heimlich',
        dontDo: 'Do not hit the back while the person is still coughing strongly; it can lodge the object deeper.',
        speechText: 'Can the person cough forcefully or speak?'
      },
      choking_partial: {
        scenarioTitle: 'Choking',
        stepLabel: 'Partial Blockage',
        title: 'Do Not Touch — Encourage Strong Coughing',
        caption: 'Coughing is the most effective natural reflex to clear the airway.',
        bullets: [
          'Stay beside them without hitting their back and encourage strong coughing — coughing is the body’s strongest clearing reflex.',
          'Allow them to lean slightly forward — gravity helps expel the object.',
          'If coughing weakens, sound stops, or skin turns bluish, switch immediately to the complete blockage step below.'
        ],
        dontDo: 'Do not slap their back, give water, or blindly sweep your fingers into their throat.',
        speechText: 'In a partial obstruction, do not touch them; only encourage strong coughing. If breathing stops, switch to complete obstruction.',
        nextLabel: 'Done (Home Screen)',
        altLabel: 'Stopped Breathing! Switch to Heimlich'
      },
      choking_heimlich: {
        scenarioTitle: 'Choking',
        stepLabel: '5 Back + 5 Heimlich',
        title: 'Alternate 5 Back Blows and 5 Abdominal Thrusts (Heimlich)',
        caption: 'Deliver 5 firm blows between the shoulder blades, then 5 inward-upward thrusts above the navel.',
        bullets: [
          '5 Back Blows: Lean them forward and deliver 5 firm heel-of-hand blows between the shoulder blades — vibration and gravity help dislodge the object.',
          '5 Heimlich Thrusts: Pull your fist inward and upward (J-motion) 2 fingers above the navel — lifts the diaphragm to expel trapped lung air. (Use chest thrusts if pregnant.)',
          'Repeat the 5–5 cycle until cleared; if they become unresponsive, start CPR and call 112 immediately.'
        ],
        dontDo: 'Do not press on the tip of the breastbone or ribs; your fist must sit strictly between the navel and sternum.',
        speechText: 'Complete obstruction. Lean the person forward and give 5 back blows between the shoulder blades. Then stand behind and perform 5 inward and upward Heimlich thrusts.',
        nextLabel: 'Object Cleared (Home)',
        altLabel: 'Became Unresponsive! → Go to CPR'
      },
      choking_infant: {
        scenarioTitle: 'Infant Choking',
        stepLabel: '0–1 Yr Intervention',
        title: 'Infant: 5 Back Blows and 5 Chest Thrusts with 2 Fingers',
        caption: 'Support the infant face-down along your forearm with the head lower than the chest.',
        bullets: [
          '5 Back Blows: Support the jaw face-down on your forearm (head lower than chest) and give 5 controlled blows between the shoulder blades.',
          '5 Chest Thrusts: Support the head face-up and give 5 two-finger thrusts on the lower sternum — chest thrusts protect the infant’s liver.',
          'Never blindly sweep the mouth with a finger (it pushes objects deeper); call 112 and keep alternating until clear.'
        ],
        dontDo: 'NEVER perform abdominal Heimlich thrusts on an infant and never hold them upside down by the ankles!',
        speechText: 'For an infant, lay them face-down on your forearm and give 5 back blows. Then turn face-up and give 5 chest thrusts using 2 fingers on the lower half of the breastbone.',
        nextLabel: 'Object Cleared (Home)',
        altLabel: 'Unresponsive! → Infant CPR'
      },

      bleeding_object: {
        scenarioTitle: 'Severe Bleeding',
        stepLabel: 'Triage 1 / 1',
        title: 'Is there an embedded knife, glass, or object inside the wound?',
        subtitle: 'Quickly inspect the wound surface before applying pressure.',
        caption: 'If an object is embedded, do not remove it; stabilize around it.',
        yesLabel: 'YES, Embedded Object',
        yesSub: 'Do not press directly on object',
        noLabel: 'NO, Open Wound',
        noSub: 'Apply direct pressure with clean cloth',
        dontDo: 'Never pull out embedded glass or metal; it may be plugging a major vessel and removal worsens bleeding.',
        speechText: 'Is there an embedded object like glass or a knife inside the wound?'
      },
      bleeding_pressure: {
        scenarioTitle: 'Severe Bleeding',
        stepLabel: 'Direct Pressure',
        title: 'Apply Continuous Firm Direct Pressure with Clean Cloth',
        caption: 'Press firmly for at least 10 minutes without lifting the first cloth.',
        bullets: [
          'Place a clean cloth or gauze on the wound and press firmly without stopping — direct pressure compresses the torn vessel so clotting begins.',
          'If blood soaks through, DO NOT remove the first pad; layer a second cloth on top (lifting the first pad tears away forming clots).',
          'Call 112 immediately if bleeding persists or spurts; lay the person flat and cover them to retain body heat (reduces shock risk).'
        ],
        dontDo: 'Never lift the first cloth to check if bleeding stopped—it tears the clot. Never apply coffee, tobacco, or soil.',
        speechText: 'Press firmly and continuously on the wound with a clean cloth. If soaked, add a new cloth on top without removing the first. Call 112 immediately if bleeding continues.',
        nextLabel: 'Done (Home Screen)'
      },
      bleeding_embedded: {
        scenarioTitle: 'Severe Bleeding',
        stepLabel: 'Embedded Object',
        title: 'Do Not Remove Object — Stabilize Around It with Rolled Pads',
        caption: 'The object may be sealing a blood vessel; apply pressure to the wound edges.',
        bullets: [
          'Call 112 immediately and keep the person lying still — movement drives the sharp object deeper into tissue.',
          'Without removing the object, place rolled pads on both sides and press around the edges — the object may be plugging a cut vessel.',
          'Secure the pads around the object without pressing downward on its tip.'
        ],
        dontDo: 'Never pull the embedded object out or press directly downward onto its tip.',
        speechText: 'Do not remove the embedded object. Place rolled pads on both sides to stabilize and press around the edges while waiting for 112.',
        nextLabel: 'Done (Home Screen)'
      },

      burn_type: {
        scenarioTitle: 'Burn Care',
        stepLabel: 'Triage 1 / 1',
        title: 'Is the burn electrical/chemical, or on the face, hands, or a large area?',
        subtitle: 'For electrical burns, cut the power source before touching the person.',
        caption: 'Once safe, cool thermal burns immediately with running tap water.',
        yesLabel: 'YES, Critical / Chemical / Electrical',
        yesSub: 'Requires immediate 112 care',
        noLabel: 'NO, Thermal Burn (Water/Flame)',
        noSub: 'Start cool running water immediately',
        dontDo: 'Never touch an electrical burn victim with bare hands before power is disconnected.',
        speechText: 'Is the burn electrical or chemical, or covering the face, hands, or a large area?'
      },
      burn_cooling: {
        scenarioTitle: 'Burn Care',
        stepLabel: '15–20 Min Cooling',
        title: 'Hold Burn Under Cool Running Water for 15–20 Minutes',
        caption: 'Use gentle cool tap water, never freezing ice.',
        bullets: [
          'Remove rings, watches, and bracelets gently before swelling starts — swelling traps tight items and cuts blood flow (never peel stuck fabric).',
          'Cool under gentle running tap water for 15–20 minutes — draws trapped heat out of deep tissue to stop burn progression.',
          'After cooling, loosely cover with clean cling film or sterile non-stick gauze — protects against infection and painful air exposure.'
        ],
        dontDo: 'NEVER apply ice (worsens tissue injury), toothpaste, yogurt, or ointments (trap heat and cause infection)! Never pop blisters.',
        speechText: 'Hold the burned area under cool running tap water for 15 to 20 minutes. Remove rings or watches. Never apply ice, toothpaste, or yogurt.',
        nextLabel: 'Done (Home Screen)'
      },
      burn_critical: {
        scenarioTitle: 'Burn Care',
        stepLabel: 'Critical Burn',
        title: 'Call 112 — Remove Hazard and Flush Thoroughly',
        caption: 'Brush away dry powder chemicals first, then flush with plenty of water.',
        bullets: [
          'If electrical, shut off power at the breaker first (touching live current shocks you too), then check breathing.',
          'Brush off dry chemical powder with a dry cloth first (water heats some powders); flush liquid chemicals with running water for 20 minutes.',
          'Move to fresh air if smoke or flame was inhaled and wait for 112 — airway swelling can develop rapidly.'
        ],
        dontDo: 'Never pour vinegar or another chemical to neutralize a burn; it triggers heat and worsens tissue injury.',
        speechText: 'For a critical burn, call 112 immediately. Shut off electrical power first. Flush liquid chemicals with running water for 20 minutes and never apply home remedies.',
        nextLabel: 'Done (Home Screen)',
        altLabel: 'Check Breathing Now'
      },

      fracture_open: {
        scenarioTitle: 'Fracture / Sprain',
        stepLabel: 'Triage 1 / 1',
        title: 'Is there an open wound, protruding bone, or severe bleeding?',
        subtitle: 'If neck or spine injury is suspected, do not move the person at all.',
        caption: 'Open fractures require sterile covering before immobilization.',
        yesLabel: 'YES, Open Wound / Bleeding',
        yesSub: 'Bone visible or bleeding',
        noLabel: 'NO, Closed Swelling / Pain',
        noSub: 'Immobilize & apply wrapped cold pack',
        dontDo: 'Never pull or try to push a suspected fracture or dislocation back into place.',
        speechText: 'Is there an open wound or protruding bone at the fracture site?'
      },
      fracture_immobilize: {
        scenarioTitle: 'Fracture / Sprain',
        stepLabel: 'Immobilization',
        title: 'Immobilize Limb As Found and Apply Wrapped Cold Pack',
        caption: 'Support both the joint above and below the suspected fracture.',
        bullets: [
          'Immobilize the limb as found with pillows, folded jackets, or a splint — prevents sharp bone ends from tearing vessels or nerves.',
          'Apply a towel-wrapped ice pack for 15 minutes to reduce swelling and pain (direct ice causes skin frostbite).',
          'Call 112 immediately if fingers or toes turn cold, bluish, or numb (signs of blocked circulation).'
        ],
        dontDo: 'Do not try to straighten the bone, massage the area, or apply hot water.',
        speechText: 'Do not move the injured limb. Immobilize it as found with pillows or a splint and apply a towel-wrapped cold pack. Never attempt to straighten a fracture.',
        nextLabel: 'Done (Home Screen)'
      },
      fracture_open_action: {
        scenarioTitle: 'Fracture / Sprain',
        stepLabel: 'Open Fracture',
        title: 'Call 112 — Do Not Push Bone In, Cover Loosely with Clean Cloth',
        caption: 'Preventing infection and stabilizing around the bone are the top priorities.',
        bullets: [
          'Call 112 immediately; cover loosely with a clean damp sterile cloth without pressing on the bone tip (pushing bone back causes deep bone infection).',
          'Pad around the bone with clean cloths to control bleeding and immobilize the limb as found.',
          'Give no food or drink until 112 arrives — emergency surgery and anesthesia may be needed.'
        ],
        dontDo: 'Never push exposed bone back inside and never wash the open bone wound with tap water or alcohol.',
        speechText: 'In an open fracture, call 112 immediately. Never push exposed bone back in; cover loosely with a clean cloth and immobilize.',
        nextLabel: 'Done (Home Screen)'
      },

      poisoning_conscious: {
        scenarioTitle: 'Poisoning',
        stepLabel: 'Triage 1 / 1',
        title: 'Is the poisoned person conscious and breathing normally?',
        subtitle: 'If gas/fume poisoning, open windows or move them to fresh air if safe.',
        caption: 'If unconscious, airway and breathing check take priority.',
        yesLabel: 'YES, Conscious',
        yesSub: 'Awake and breathing normally',
        noLabel: 'NO, Unconscious / Faint',
        noSub: 'Check breathing & call 112',
        dontDo: 'NEVER induce vomiting if bleach, drain cleaner, gasoline, or detergent was swallowed!',
        speechText: 'Is the poisoned person conscious and breathing normally?'
      },
      poisoning_call: {
        scenarioTitle: 'Poisoning',
        stepLabel: '114 Poison / 112',
        title: 'Call 114 Poison Control or 112 — Save the Container',
        caption: 'Identifying the exact substance determines the life-saving antidote.',
        bullets: [
          'Call 114 (Poison Control) or 112 with age/weight, substance name, amount, and time taken — determines the exact antidote.',
          'Keep the pill box or chemical bottle — verifying active ingredients speeds up hospital treatment.',
          'If spilled on skin or eyes, flush with clean running water for at least 15 minutes — dilutes the chemical and stops tissue burns.'
        ],
        dontDo: 'Do NOT induce vomiting on your own, and do not give milk, yogurt, or salt water (caustics burn the esophagus twice).',
        speechText: 'Call 114 Poison Control or 112 immediately. Do not induce vomiting and do not give milk or yogurt. Save the container for paramedics.',
        nextLabel: 'Done (Home Screen)',
        altLabel: 'Became Unresponsive! → Check Breathing'
      }
    },

    BODY_ZONES: {
      head: {
        badge: 'Head & Consciousness',
        title: 'Unconsciousness / Fainting / Head Trauma',
        summary: 'When someone collapses, check shoulder response and normal breathing within the first 10 seconds.',
        action: 'If unresponsive but breathing normally, place in the Recovery Position; if not breathing, start 110 BPM CPR.',
        mistake: 'Splashing water on the face, slapping, or leaving them flat on their back where the airway can block.'
      },
      throat: {
        badge: 'Throat & Airway',
        title: 'Complete or Partial Airway Obstruction',
        summary: 'Seconds are critical when someone clutches their throat and cannot cough or make a sound.',
        action: 'Encourage coughing if partial. For complete blockage, alternate 5 back blows and 5 Heimlich abdominal thrusts.',
        mistake: 'Giving water or hitting the back during strong coughing; performing abdominal thrusts on infants.'
      },
      chest: {
        badge: 'Chest & Heart',
        title: 'Cardiac Arrest & Basic Life Support (CPR)',
        summary: 'Rhythmic chest compressions keep blood flowing to the brain when breathing stops.',
        action: 'Lock hands on the center of the chest, push 5–6 cm deep at 100–120 (110 BPM) continuously.',
        mistake: 'Leaning on the chest between compressions or pushing too slowly/shallowly.'
      },
      arm: {
        badge: 'Arm & Hand',
        title: 'Hand/Arm Burns and Cut Bleeding',
        summary: 'Scald burns and glass cuts in the kitchen are among the most common household emergencies.',
        action: 'Burns: 15–20 min cool running water (draws out heat). Cuts: continuous direct pressure with clean cloth (starts clotting).' ,
        mistake: 'Putting toothpaste, yogurt, or ice on burns; lifting the first soaked cloth off a bleeding wound.'
      },
      abdomen: {
        badge: 'Abdomen & Digestion',
        title: 'Heimlich Point & Poisoning Emergencies',
        summary: 'Just above the navel is the Heimlich landmark; swallowed chemicals require protecting the esophagus.',
        action: 'For poisoning, call 114/112 and keep the package; for choking, perform inward-upward J-thrusts above the navel.',
        mistake: 'Inducing vomiting or giving milk/yogurt after swallowing bleach or drain cleaner.'
      },
      leg: {
        badge: 'Leg & Joint',
        title: 'Fractures, Sprains, and Limb Bleeding',
        summary: 'Moving an injured joint improperly can cause nerve or blood vessel damage.',
        action: 'Immobilize the limb as found with pillows or a splint and apply a towel-wrapped cold pack.',
        mistake: 'Pulling a dislocated or fractured bone to straighten it, or applying heat.'
      }
    },

    SIMULATOR_CASES: {
      sim1: {
        category: 'Choking',
        scenario: 'At a restaurant, your friend suddenly grabs their throat with both hands, turns red, and makes zero sound. First action?',
        options: [
          {
            text: 'Lay them flat on their back and give water immediately',
            feedback: 'Wrong! Giving water in a complete obstruction blocks the airway further.'
          },
          {
            text: 'Lean them forward for 5 back blows, followed by 5 Heimlich abdominal thrusts',
            feedback: 'Correct! Silent complete choking requires alternating 5 back blows and 5 Heimlich thrusts.'
          },
          {
            text: 'Open their mouth and blindly sweep fingers down their throat',
            feedback: 'Dangerous! Blind finger sweeps can push the object deeper into the windpipe.'
          }
        ]
      },
      sim2: {
        category: 'Burn',
        scenario: 'Boiling water spilled onto your hand while making tea; skin is red and blistering. What do you do in the first 15 minutes?',
        options: [
          {
            text: 'Hold under gentle cool running tap water for 15–20 minutes',
            feedback: 'Correct! Cool running water draws heat out and stops the burn from deepening.'
          },
          {
            text: 'Apply toothpaste and ice immediately to stop the pain',
            feedback: 'Wrong! Toothpaste traps heat and causes infection; ice causes frostbite damage.'
          },
          {
            text: 'Pop the blisters with a clean needle',
            feedback: 'Wrong! Blisters protect the healing tissue naturally and must never be popped.'
          }
        ]
      },
      sim3: {
        category: 'Cardiac Arrest',
        scenario: 'Someone collapses in a metro station. No response on shoulder tap, and no normal breathing for 10 seconds. 112 is called. Next?',
        options: [
          {
            text: 'Raise their legs and wait for them to wake up',
            feedback: 'Wrong! Without breathing, the brain suffers oxygen loss within minutes.'
          },
          {
            text: 'Place them into the side recovery position',
            feedback: 'Wrong! Recovery position is ONLY for unconscious people who ARE breathing normally.'
          },
          {
            text: 'Start continuous chest compressions (CPR) at 100–120 BPM on center of chest',
            feedback: 'Correct! Absent normal breathing requires immediate 110 BPM CPR.'
          }
        ]
      },
      sim4: {
        category: 'Severe Bleeding',
        scenario: 'A broken glass cut a wrist deeply (no glass left inside). Your first clean cloth is soaked with blood. What do you do?',
        options: [
          {
            text: 'Throw away the first cloth, rinse the wound, and put a fresh cloth on',
            feedback: 'Wrong! Removing the first cloth rips away forming clots and restarts heavy bleeding.'
          },
          {
            text: 'Keep the first cloth in place, add a second clean cloth on top, and keep pressing',
            feedback: 'Correct! Layering pads preserves clotting while maintaining steady pressure.'
          },
          {
            text: 'Remove the cloth, rinse the wound with tap water, and leave it open to air-dry',
            feedback: 'Wrong! Stopping continuous pressure and rinsing a heavily bleeding wound washes out clots and worsens blood loss.'
          }
        ]
      },
      sim5: {
        category: 'Fracture & Sprain',
        scenario: 'During a football match, your friend’s ankle twisted sharply, looks deformed, and swells fast. What do you do?',
        options: [
          {
            text: 'Pull and snap the ankle back straight while it is still warm',
            feedback: 'Very dangerous! Jagged bone ends can sever arteries or nerves; never straighten.'
          },
          {
            text: 'Immobilize as found with support and apply a towel-wrapped cold pack',
            feedback: 'Correct! Immobilizing in place and indirect cooling is the golden rule.'
          },
          {
            text: 'Ask them to stand and walk it off',
            feedback: 'Wrong! Bearing weight shifts bone fragments and worsens tissue injury.'
          }
        ]
      },
      sim6: {
        category: 'Poisoning',
        scenario: 'At home, a young child accidentally swallowed bleach/drain cleaner and is still awake. What is your first move?',
        options: [
          {
            text: 'Immediately make them vomit and feed them yogurt',
            feedback: 'Critical error! Vomiting caustic chemicals burns the esophagus a second time.'
          },
          {
            text: 'Do NOT induce vomiting; call 114 Poison Control or 112 and keep the bottle',
            feedback: 'Correct! Never induce vomiting for caustics; call 114/112 and preserve the container.'
          },
          {
            text: 'Give lemon juice to neutralize the chemical',
            feedback: 'Wrong! Acid-base reactions generate heat and gas inside the stomach.'
          }
        ]
      }
    }
  };

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'tr';
    try {
      global.localStorage.setItem('ilkan_lang', currentLang);
    } catch (e) {}
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('lang', currentLang);
    }
    return currentLang;
  }

  function t(key, params) {
    var dict = UI[currentLang] || UI.tr;
    var val = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : UI.tr[key];
    if (typeof val !== 'string') return key;
    if (params) {
      Object.keys(params).forEach(function (k) {
        val = val.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
      });
    }
    return val;
  }

  function mergeObj(base, patch) {
    if (!patch || currentLang === 'tr') return base;
    var copy = {};
    Object.keys(base).forEach(function (k) { copy[k] = base[k]; });
    Object.keys(patch).forEach(function (k) { copy[k] = patch[k]; });
    return copy;
  }

  function getEmergency(item) {
    return mergeObj(item, EN_DATA.EMERGENCIES[item.id]);
  }

  function getNode(node) {
    return mergeObj(node, EN_DATA.NODES[node.id]);
  }

  function getBodyZone(zone) {
    return mergeObj(zone, EN_DATA.BODY_ZONES[zone.id]);
  }

  function getSimCase(simCase) {
    if (!simCase || currentLang === 'tr') return simCase;
    var patch = EN_DATA.SIMULATOR_CASES[simCase.id];
    if (!patch) return simCase;
    var mergedOptions = simCase.options.map(function (opt, idx) {
      var optPatch = patch.options && patch.options[idx];
      return optPatch
        ? { text: optPatch.text, isCorrect: opt.isCorrect, feedback: optPatch.feedback }
        : opt;
    });
    return {
      id: simCase.id,
      category: patch.category,
      scenario: patch.scenario,
      options: mergedOptions
    };
  }

  function applyStaticTranslations() {
    if (!global.document) return;
    global.document.title = t('page_title');
    global.document.documentElement.setAttribute('lang', currentLang);

    global.document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    global.document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      el.innerHTML = t(key);
    });

    var langBtn = global.document.getElementById('toggle-lang-btn');
    if (langBtn) {
      var codeEl = langBtn.querySelector('.lang-code');
      if (codeEl) codeEl.textContent = currentLang === 'tr' ? 'TR → EN' : 'EN → TR';
      langBtn.setAttribute(
        'title',
        currentLang === 'tr' ? 'Switch to English' : 'Türkçeye Geç'
      );
    }
  }

  global.IlkAnI18n = {
    UI: UI,
    EN_DATA: EN_DATA,
    getLang: getLang,
    setLang: setLang,
    t: t,
    getEmergency: getEmergency,
    getNode: getNode,
    getBodyZone: getBodyZone,
    getSimCase: getSimCase,
    applyStaticTranslations: applyStaticTranslations
  };
})(window);
