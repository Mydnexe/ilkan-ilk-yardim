/* =========================================================
   İlkAn — Tıbbi Karar Ağaçları, Vücut Haritası ve Vaka Verileri
   Kaynak Referans: Genel İlk Yardım / ERC / Kızılay Bystander Standartları
   ========================================================= */
(function (global) {
  'use strict';

  var EMERGENCIES = [
    {
      id: 'cardiac',
      title: 'Bilinç Kaybı / Kalp Durması',
      subtitle: 'Bayılma, tepkisizlik veya nefes almama (Yetişkin & Bebek)',
      accent: '#dc2626',
      soft: '#fee2e2',
      startNodeId: 'cardiac_age',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M24 40s-14-8.8-14-19a8.5 8.5 0 0 1 14-6.4A8.5 8.5 0 0 1 38 21c0 10.2-14 19-14 19z"/>' +
        '<path d="M13 22h5l3-5 4 10 3-5h7"/>' +
        '</svg>'
    },
    {
      id: 'choking',
      title: 'Boğulma (Tıkanma)',
      subtitle: 'Nefes alamama, boğazını tutma (Yetişkin & Bebek)',
      accent: '#d97706',
      soft: '#fef3c7',
      startNodeId: 'choking_age',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="24" cy="13" r="6"/>' +
        '<path d="M15 39v-9a9 9 0 0 1 18 0v9"/>' +
        '<path d="M19 25l5-4 5 4" />' +
        '</svg>'
    },
    {
      id: 'bleeding',
      title: 'Şiddetli Kanama',
      subtitle: 'Fışkıran veya durmayan aktif kanamalar',
      accent: '#b91c1c',
      soft: '#fee2e2',
      startNodeId: 'bleeding_object',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M24 7s11 13.5 11 21a11 11 0 1 1-22 0c0-7.5 11-21 11-21z"/>' +
        '<path d="M20 31a4 4 0 0 0 4 4"/>' +
        '</svg>'
    },
    {
      id: 'burn',
      title: 'Yanık Müdahalesi',
      subtitle: 'Sıcak su, alev, kimyasal veya elektrik yanığı',
      accent: '#ea580c',
      soft: '#ffedd5',
      startNodeId: 'burn_type',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M25 6c3 7 11 11 11 21a12 12 0 1 1-24 0c0-6 4-11 8-14 0 5 3 7 5 7-2-5-1-10 0-14z"/>' +
        '</svg>'
    },
    {
      id: 'fracture',
      title: 'Kırık / Çıkık / Burkulma',
      subtitle: 'Şiddetli ağrı, şekil bozukluğu, hareket edememe',
      accent: '#0284c7',
      soft: '#e0f2fe',
      startNodeId: 'fracture_open',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M12 14l10 10m4 4l10 10"/>' +
        '<path d="M19 29l10-10" stroke-dasharray="3 4"/>' +
        '<circle cx="10" cy="12" r="3"/><circle cx="38" cy="36" r="3"/>' +
        '</svg>'
    },
    {
      id: 'poisoning',
      title: 'Zehirlenme',
      subtitle: 'İlaç, temizlik ürünü, gaz veya bozuk gıda',
      accent: '#7c3aed',
      soft: '#ede9fe',
      startNodeId: 'poisoning_conscious',
      iconSvg:
        '<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M18 8h12M20 8v7l-9 17a5 5 0 0 0 4.4 7h17.2A5 5 0 0 0 37 32l-9-17V8"/>' +
        '<path d="M16 29h16"/>' +
        '</svg>'
    }
  ];

  var NODES = {
    /* ==================== 1. BİLİNÇ KAYBI & KALP DURMASI ==================== */
    cardiac_age: {
      id: 'cardiac_age',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'Triyaj 1 / 3',
      progress: 25,
      type: 'question',
      yesTone: 'neutral',
      noTone: 'neutral',
      title: 'Bilinci kapalı veya tepkisiz kişi Yetişkin / 1+ Yaş Çocuk mu, yoksa 0–1 Yaş Bebek mi?',
      subtitle: 'Bebeklerde bilinç kontrolü (ayak tabanı) ve kalp masajı (2 parmak, 4 cm) yetişkinden farklıdır.',
      animation: 'check-response',
      caption: 'Yaş grubuna göre doğru bilinç kontrolü ve CPR tekniği otomatik seçilir.',
      yesLabel: 'YETİŞKİN veya 1+ Yaş Çocuk',
      yesSub: 'Omuzdan kontrol • 5–6 cm CPR',
      yesNext: 'cardiac_response',
      noLabel: 'BEBEK (0–1 Yaş)',
      noSub: 'Ayak tabanından kontrol • 2 parmakla CPR',
      noNext: 'cardiac_infant_response',
      dontDo: 'Bebeklerde kesinlikle iki elle tam güç göğüs basısı yapmayın ve bebeği sarsmayın!',
      speechText: 'Bilinci kapalı kişi yetişkin veya 1 yaş üstü çocuk mu, yoksa 1 yaş altı bebek mi? Seçim yapın.'
    },

    cardiac_response: {
      id: 'cardiac_response',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'Triyaj 2 / 3',
      progress: 50,
      type: 'question',
      yesTone: 'safe',
      noTone: 'danger',
      title: 'Önce ortam güvenli mi? Kişi omuzlarına dokununca tepki veriyor mu?',
      subtitle: 'İki omzundan hafifçe sarsarak yüksek sesle “İyi misiniz?” diye sorun.',
      animation: 'check-response',
      caption: 'Omuzdan nazikçe dokunun; baş ve boynu sertçe sarsmayın.',
      yesLabel: 'EVET, Tepki Veriyor',
      yesSub: 'Konuşuyor veya hareket ediyor',
      yesNext: 'cardiac_conscious',
      noLabel: 'HAYIR, Tepkisiz',
      noSub: 'Ses veya harekete yanıt yok',
      noNext: 'cardiac_breath',
      dontDo: 'Tepki vermeyen kişinin yüzüne su dökmeyin, tokat atmayın veya ayağa kaldırmaya çalışmayın.',
      speechText: 'Önce kendi güvenliğinizi kontrol edin. Kişinin omuzlarına hafifçe dokunup yüksek sesle iyi misiniz diye sorun. Tepki veriyor mu?'
    },

    cardiac_conscious: {
      id: 'cardiac_conscious',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'Gözlem',
      progress: 100,
      type: 'action',
      title: 'Kişiyi Olduğu Pozisyonda Dinlendirin ve Gözlemleyin',
      animation: 'check-response',
      caption: 'Rahat nefes almasını sağlayın ve bilincini takip edin.',
      bullets: [
        'Sıkan yaka, kravat veya kemeri gevşetin — rahat nefes almayı ve dolaşımı kolaylaştırır.',
        'Göğüs ağrısı, nefes darlığı, uyuşma veya konuşma bozukluğu varsa hemen 112’yi arayın (kalp krizi/inme belirtisi).',
        'Bilinci kapanırsa alttaki butondan derhal nefes kontrolüne geçin.'
      ],
      dontDo: 'Baygınlık geçiren kişiye hemen su veya şekerli içecek içirmeye çalışmayın; boğulmaya yol açabilir.',
      speechText: 'Kişi tepki veriyorsa olduğu yerde dinlendirin, sıkan giysileri gevşetin. Göğüs ağrısı varsa 112 yi arayın.',
      nextLabel: 'Ana Ekrana Dön',
      next: null,
      altLabel: 'Bilinci Kapandı! (Nefes Kontrolü)',
      altNext: 'cardiac_breath'
    },

    cardiac_breath: {
      id: 'cardiac_breath',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'Triyaj 3 / 3',
      progress: 75,
      type: 'question',
      autoSpeak: true,
      yesTone: 'safe',
      noTone: 'danger',
      title: '112’yi aratın! Kişi 10 saniye boyunca NORMAL nefes alıyor mu?',
      subtitle: 'Çeneyi hafifçe yukarı kaldırın; göğsünün düzenli inip kalktığına bakın.',
      animation: 'check-response',
      caption: 'Ara sıra gelen hırıltılı iç çekmeler normal nefes DEĞİLDİR.',
      yesLabel: 'EVET, Normal Nefes Alıyor',
      yesSub: 'Göğsü düzenli inip kalkıyor',
      yesNext: 'cardiac_recovery',
      noLabel: 'HAYIR, Nefes Yok / Hırıltılı',
      noSub: 'Acil Kalp Masajına (CPR) Başla',
      noNext: 'cardiac_cpr',
      dontDo: 'Nadir ve hırıltılı iç çekmeleri (agonal solunum) normal nefes sanıp kalp masajını geciktirmeyin.',
      speechText: 'Çevrede biri varsa hemen 112 yi aratın ve OED cihazı isteyin. 10 saniye boyunca göğsüne bakarak normal nefes alıp almadığını kontrol edin. Normal nefes alıyor mu?'
    },

    cardiac_recovery: {
      id: 'cardiac_recovery',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'Müdahale',
      progress: 100,
      type: 'action',
      title: 'Koma (İyileşme) Pozisyonuna Getirin',
      animation: 'recovery-position',
      caption: 'Dil kökünün soluk yolunu tıkamaması için kişiyi yana çevirin.',
      bullets: [
        'Yakın kolu dik açıyla yana açın; uzak elin tersini size yakın yanağına koyun (başı destekler).',
        'Uzak bacağı dizden büküp omuz ve kalçadan kendinize doğru yana çevirin (dengeli sabitler).',
        'Çeneyi hafifçe geriye alıp ağzı yere yöneltin — dilin soluk yolunu kapatmasını önler ve sıvıların akmasını sağlar; nefesi her dakika izleyin.'
      ],
      dontDo: 'Bilinci kapalı kişiyi sırtüstü bırakmayın (kusmuk veya dil soluk yolunu tıkayabilir). Baş-boyun travması şüphesi varsa zorunlu olmadıkça çevirmeyin.',
      speechText: 'Kişi nefes alıyorsa koma pozisyonuna getirin. Yakın kolu yana açın, diğer eli yanağa koyun, uzak dizi büküp kendinize doğru yana çevirin. 112 gelene kadar nefesini kontrol edin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null,
      altLabel: 'Nefesi Durdu! CPR’a Geç',
      altNext: 'cardiac_cpr'
    },

    cardiac_cpr: {
      id: 'cardiac_cpr',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bilinç & Kalp',
      stepLabel: 'CPR • 110 BPM',
      progress: 100,
      type: 'action',
      title: 'Kesintisiz Kalp Masajına (CPR) Başlayın',
      animation: 'cpr',
      caption: 'Eller göğüs kemiğinin tam ortasında, dirsekler kilitli, dakikada 100-120 bası.',
      widget: 'cpr',
      bullets: [
        'Kişiyi sert ve düz zemine sırtüstü yatırın; el topuğunuzu göğüs kemiğinin ortasına koyup diğer eli üstüne kilitleyin.',
        'Dirsekler dik, dakikada 100–120 (110 BPM) hızında 5–6 cm bastırıp tamamen bırakın — tam geri çekilme kalbin tekrar kanla dolmasını sağlar.',
        'Eğitiminiz varsa 30 bası + 2 nefes, yoksa kesintisiz göğüs basısı yapın; yakında OED (AED) varsa hemen getirtip açın.'
      ],
      dontDo: 'Basılar arasında göğsün üstüne yaslanıp kalbin tekrar dolmasını engellemeyin. 112 ekibi devralana kadar durmayın.',
      speechText: 'Hemen kalp masajına başlayın. Bir elinizin topuğunu göğüs ortasına koyun, dirseklerinizi kırmadan ritimle dakikada 110 bası hızında 5 santimetre bastırın. Metronomu başlatabilirsiniz.',
      nextLabel: 'Nefes Geri Geldi → İyileşme Pozisyonu',
      next: 'cardiac_recovery'
    },

    cardiac_infant_response: {
      id: 'cardiac_infant_response',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bebek Bilinç & Kalp',
      stepLabel: 'Triyaj 2 / 3',
      progress: 50,
      type: 'question',
      yesTone: 'safe',
      noTone: 'danger',
      title: 'Ortam güvenli mi? Bebeğin ayak tabanına hafifçe vurunca tepki veriyor mu?',
      subtitle: 'Bebeklerde omuz sarsılmaz; ayak tabanına nazikçe dokunun ve seslenin.',
      animation: 'infant-check-response',
      caption: 'Ağlama, göz açma veya kol-bacak hareketi olup olmadığını kontrol edin.',
      yesLabel: 'EVET, Tepki Veriyor',
      yesSub: 'Ağlıyor veya hareket ediyor',
      yesNext: 'cardiac_infant_conscious',
      noLabel: 'HAYIR, Tepkisiz / Pelte Gibi',
      noSub: 'Ses veya dokunmaya yanıt yok',
      noNext: 'cardiac_infant_breath',
      dontDo: 'Bebeği asla sarsmayın (Sarsılmış Bebek Sendromu), yüzüne su dökmeyin veya baş aşağı tutmayın.',
      speechText: 'Önce ortam güvenliğini kontrol edin. Bebeğin ayak tabanına hafifçe vurup seslenin. Tepki veriyor mu?'
    },

    cardiac_infant_conscious: {
      id: 'cardiac_infant_conscious',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bebek Bilinç & Kalp',
      stepLabel: 'Gözlem',
      progress: 100,
      type: 'action',
      title: 'Bebeği Kucakta Sakinleştirin ve Yakından İzleyin',
      animation: 'infant-check-response',
      caption: 'Bebeğin rengini, nefesini ve hareketliliğini gözlemleyin.',
      bullets: [
        'Bebeği kucakta sakinleştirin ve göğüs/boyun çevresindeki sıkı giysileri gevşetin — rahat solunumu destekler.',
        'Morarma, zorlu nefes, yüksek ateş, düşme sonrası dalgınlık veya pelteleşme varsa derhal 112’yi arayın (oksijen yetersizliği veya kafa travması riski).',
        'Bebek tepkisizleşirse alttaki butondan hemen nefes kontrolüne geçin.'
      ],
      dontDo: 'Baygınlık veya uyku hali geçiren bebeğe hemen su, süt veya mama vermeye çalışmayın.',
      speechText: 'Bebek tepki veriyorsa sakinleştirin ve sıkı giysileri gevşetin. Morarma veya pelteleşme varsa hemen 112 yi arayın.',
      nextLabel: 'Ana Ekrana Dön',
      next: null,
      altLabel: 'Tepkisizleşti! (Nefes Kontrolü)',
      altNext: 'cardiac_infant_breath'
    },

    cardiac_infant_breath: {
      id: 'cardiac_infant_breath',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bebek Bilinç & Kalp',
      stepLabel: 'Triyaj 3 / 3',
      progress: 75,
      type: 'question',
      autoSpeak: true,
      yesTone: 'safe',
      noTone: 'danger',
      title: '112’yi aratın! Bebek 10 saniye boyunca NORMAL nefes alıyor mu?',
      subtitle: 'Bebeğin başını NÖTR (düz) pozisyonda tutun; göğsünün inip kalkmasını izleyin.',
      animation: 'infant-check-response',
      caption: 'Ara sıra gelen hırıltılı iç çekmeler normal nefes DEĞİLDİR.',
      yesLabel: 'EVET, Normal Nefes Alıyor',
      yesSub: 'Göğsü düzenli inip kalkıyor',
      yesNext: 'cardiac_infant_recovery',
      noLabel: 'HAYIR, Nefes Yok / Hırıltılı',
      noSub: 'Acil 2 Parmakla Bebek CPR Başlat',
      noNext: 'cardiac_infant_cpr',
      dontDo: 'Bebeğin başını yetişkindeki gibi aşırı geriye itmeyin (hava yolunu kapatır); başı nötr pozisyonda tutun.',
      speechText: 'Hemen 112 yi aratın. Bebeğin başını düz nötr pozisyonda tutup 10 saniye göğsüne bakın. Normal nefes alıyor mu?'
    },

    cardiac_infant_recovery: {
      id: 'cardiac_infant_recovery',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bebek Bilinç & Kalp',
      stepLabel: 'Bebek Pozisyonu',
      progress: 100,
      type: 'action',
      title: 'Bebeği Kucakta Yan (İyileşme) Pozisyonunda Tutun',
      animation: 'infant-recovery',
      caption: 'Başı gövdeden hafifçe aşağıda olacak şekilde kucakta yan destekleyin.',
      bullets: [
        'Bebeği ön kolunuzun üzerine yan yatırın, başını elinizle nötr hizada destekleyin — dar bebek hava yolunu açık tutar.',
        'Başı gövdeden hafifçe aşağıda tutun — salgı veya kusmuğun soluk borusuna kaçmasını önler.',
        '112 gelene kadar nefesini ve dudak/cilt rengini aralıksız izleyin.'
      ],
      dontDo: 'Bilinci kapalı bebeği sırtüstü bırakmayın; nefesi durursa vakit kaybetmeden alttaki butondan CPR’a geçin.',
      speechText: 'Bebek nefes alıyorsa kucakta yan pozisyonda, başı hafifçe aşağıda tutun ve 112 gelene kadar nefesini izleyin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null,
      altLabel: 'Nefesi Durdu! Bebek CPR’a Geç',
      altNext: 'cardiac_infant_cpr'
    },

    cardiac_infant_cpr: {
      id: 'cardiac_infant_cpr',
      scenarioId: 'cardiac',
      scenarioTitle: 'Bebek Bilinç & Kalp',
      stepLabel: 'Bebek CPR • 110 BPM',
      progress: 100,
      type: 'action',
      title: 'Bebek Kalp Masajına (2 Parmakla CPR) Başlayın',
      animation: 'infant-cpr',
      caption: 'Sert ve düz zeminde, iki meme başı hizasının hemen altına 2 parmakla 4 cm bası.',
      widget: 'cpr',
      bullets: [
        'Bebeği sert ve düz zemine yatırın; 2 parmağınızı (veya iki başparmağınızı) iki meme başı çizgisinin hemen altına, göğüs kemiğinin alt yarısına koyun.',
        'Göğsü yaklaşık 4 cm (göğüs kalınlığının 1/3’ü) derinlikte 110 BPM ritminde bastırıp tamamen bırakın — kalbin tekrar dolmasını sağlar.',
        'Eğitiminiz varsa 30 bası sonrası ağzını ve burnunu kapatıp sadece göğsü hafif kaldıracak 2 nazik nefes verin (akciğer hasarını önler); yoksa kesintisiz bası yapın.'
      ],
      dontDo: 'Bebeğe ASLA yetişkin gibi iki elle bastırmayın ve ciğerlere zarar verecek kadar güçlü üflemeyin!',
      speechText: 'Bebeği sert ve düz zemine yatırın. İki parmağınızı göğüs kemiğinin alt yarısına koyup 110 BPM ritminde 4 santimetre bastırın. Metronomu başlatabilirsiniz.',
      nextLabel: 'Nefes Geri Geldi → Bebek Pozisyonu',
      next: 'cardiac_infant_recovery'
    },

    /* ==================== 2. BOĞULMA ==================== */
    choking_age: {
      id: 'choking_age',
      scenarioId: 'choking',
      scenarioTitle: 'Boğulma',
      stepLabel: 'Triyaj 1 / 2',
      progress: 35,
      type: 'question',
      yesTone: 'neutral',
      noTone: 'neutral',
      title: 'Boğulan kişi Yetişkin / 1+ Yaş Çocuk mu, yoksa 0–1 Yaş Bebek mi?',
      subtitle: 'Bebeklerde karın basısı (Heimlich) iç organlara zarar verebileceği için teknik farklıdır.',
      animation: 'heimlich',
      caption: 'Yaş grubuna göre doğru müdahale noktası otomatik seçilir.',
      yesLabel: 'YETİŞKİN veya 1+ Yaş Çocuk',
      yesSub: 'Ayakta veya oturur durumda',
      yesNext: 'choking_cough',
      noLabel: 'BEBEK (0–1 Yaş)',
      noSub: 'Kucakta taşınan bebek',
      noNext: 'choking_infant',
      dontDo: 'Bebeklere kesinlikle karın bölgesinden Heimlich basısı uygulamayın ve baş aşağı sallamayın.',
      speechText: 'Boğulan kişi yetişkin veya 1 yaş üstü çocuk mu, yoksa 1 yaş altı bebek mi? Seçim yapın.'
    },

    choking_cough: {
      id: 'choking_cough',
      scenarioId: 'choking',
      scenarioTitle: 'Boğulma',
      stepLabel: 'Triyaj 2 / 2',
      progress: 65,
      type: 'question',
      yesTone: 'safe',
      noTone: 'danger',
      title: 'Kişi güçlü şekilde öksürebiliyor veya konuşabiliyor mu?',
      subtitle: 'Hava yolu kısmi mi yoksa tam mı tıkalı olduğunu ayırt edin.',
      animation: 'back-blows',
      caption: 'İki elini boğazına götürüp ses çıkaramıyorsa TAM tıkanmadır.',
      yesLabel: 'EVET, Öksürebiliyor',
      yesSub: 'Kısmi tıkanma — hava geçiyor',
      yesNext: 'choking_partial',
      noLabel: 'HAYIR, Ses Yok / Morarıyor',
      noSub: 'Tam tıkanma — Acil Heimlich',
      noNext: 'choking_heimlich',
      dontDo: 'Kişi hala güçlü öksürebiliyorken sırtına vurmayın; cismi daha derine itebilirsiniz.',
      speechText: 'Kişi öksürebiliyor veya konuşabiliyor mu?'
    },

    choking_partial: {
      id: 'choking_partial',
      scenarioId: 'choking',
      scenarioTitle: 'Boğulma',
      stepLabel: 'Kısmi Tıkanma',
      progress: 100,
      type: 'action',
      title: 'Dokunmayın, Güçlü Öksürmeye Teşvik Edin',
      animation: 'check-response',
      caption: 'Öksürük, yabancı cismi çıkarmada en etkili doğal reflekstir.',
      bullets: [
        'Kişiye dokunmadan yanında kalın ve güçlü öksürmeye teşvik edin — öksürük en etkili doğal temizleme refleksidir.',
        'Başını hafifçe öne eğmesine izin verin — yerçekimi cismin dışarı çıkmasını kolaylaştırır.',
        'Öksürük zayıflar, ses kesilir veya morarma başlarsa derhal alttaki tam tıkanma adımına geçin.'
      ],
      dontDo: 'Sırtına vurmayın, su içirmeyin ve elinizle boğazının içine körlemesine parmak sokmayın.',
      speechText: 'Kısmi tıkanmada kişiye dokunmayın, sadece güçlü öksürmeye teşvik edin. Nefesi kesilirse tam tıkanma adımına geçin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null,
      altLabel: 'Nefesi Kesildi! Tam Tıkanmaya Geç',
      altNext: 'choking_heimlich'
    },

    choking_heimlich: {
      id: 'choking_heimlich',
      scenarioId: 'choking',
      scenarioTitle: 'Boğulma',
      stepLabel: '5 Sırt + 5 Heimlich',
      progress: 100,
      type: 'action',
      title: 'Dönüşümlü 5 Sırt Vuruşu ve 5 Karın Basısı (Heimlich)',
      animation: 'heimlich',
      caption: '5 kez iki kürek kemiği arasına vurun, çıkmazsa 5 kez göbek üstünden içe-yukarı bastırın.',
      widget: 'heimlich-counter',
      bullets: [
        '5 Sırt Vuruşu: Kişiyi öne eğin, el topuğuyla iki kürek kemiği arasına 5 kez sertçe vurun — sarsıntı ve yerçekimi cismi gevşetir.',
        '5 Heimlich Basısı: Yumruğu göbek deliğinin 2 parmak üstüne koyup içe-yukarı (J hareketi) 5 kez çekin — diyaframı itip akciğerdeki havayla cismi fırlatır. (Hamilelerde karın yerine göğüs ortasına bası yapılır.)',
        'Cisim çıkana kadar 5–5 döngüsünü sürdürün; kişi bilincini kaybederse hemen CPR’a geçin ve 112’yi aratın.'
      ],
      dontDo: 'Göğüs kafesinin en altındaki kemik ucuna (iman tahtası) bastırmayın; yumruk göbek ile göğüs kemiği arasında olmalıdır.',
      speechText: 'Tam tıkanma. Kişiyi öne eğip kürek kemikleri arasına 5 kez vurun. Çıkmazsa arkasına geçip göbek üstünden içe ve yukarı 5 kez Heimlich basısı yapın.',
      nextLabel: 'Cisim Çıktı (Ana Ekran)',
      next: null,
      altLabel: 'Bilincini Kaybetti! → CPR’a Geç',
      altNext: 'cardiac_cpr'
    },

    choking_infant: {
      id: 'choking_infant',
      scenarioId: 'choking',
      scenarioTitle: 'Bebek Boğulması',
      stepLabel: '0–1 Yaş Müdahale',
      progress: 100,
      type: 'action',
      title: 'Bebek: 5 Sırt Vuruşu ve 2 Parmakla 5 Göğüs Basısı',
      animation: 'infant-choking',
      caption: 'Bebeğin başı gövdesinden aşağıda olacak şekilde ön kolunuza yatırın.',
      widget: 'infant-counter',
      bullets: [
        '5 Sırt Vuruşu: Çeneyi destekleyip bebeği ön kolunuza yüzüstü (başı gövdeden aşağıda) yatırın; iki kürek kemiği arasına 5 kez kontrollü vurun.',
        '5 Göğüs Basısı: Baş ve boynu destekleyerek sırtüstü çevirin; göğüs kemiğinin alt yarısına 2 parmakla 5 kez bastırın — karın yerine göğüs basısı bebeğin karaciğerini korur.',
        'Ağızda cismi net görmeden parmak sokmayın (daha derine iter); cisim çıkmazsa 112’yi aratıp döngüyü sürdürün.'
      ],
      dontDo: 'Bebeğe kesinlikle karın basısı (Heimlich) yapmayın ve bacaklarından tutup baş aşağı sallamayın!',
      speechText: 'Bebek boğulmasında bebeği yüzüstü ön kolunuza yatırıp kürek kemikleri arasına 5 kez vurun. Sonra sırtüstü çevirip göğüs kemiğinin alt yarısına 2 parmakla 5 kez göğüs basısı uygulayın.',
      nextLabel: 'Cisim Çıktı (Ana Ekran)',
      next: null,
      altLabel: 'Tepkisiz Kaldı! → Bebek CPR’a Geç',
      altNext: 'cardiac_infant_cpr'
    },

    /* ==================== 3. ŞİDDETLİ KANAMA ==================== */
    bleeding_object: {
      id: 'bleeding_object',
      scenarioId: 'bleeding',
      scenarioTitle: 'Şiddetli Kanama',
      stepLabel: 'Triyaj 1 / 1',
      progress: 45,
      type: 'question',
      yesTone: 'danger',
      noTone: 'neutral',
      title: 'Yaranın içinde saplanmış bıçak, cam veya yabancı cisim var mı?',
      subtitle: 'Basmadan önce yara yüzeyini hızlıca gözle kontrol edin.',
      animation: 'bleeding-pressure',
      caption: 'Saplanmış cisim varsa çıkarma; etrafından destekle.',
      yesLabel: 'EVET, Saplı Cisim Var',
      yesSub: 'Cismin üstüne doğrudan bastırma',
      yesNext: 'bleeding_embedded',
      noLabel: 'HAYIR, Açık Yara',
      noSub: 'Temiz bezle doğrudan baskı yap',
      noNext: 'bleeding_pressure',
      dontDo: 'Yaraya saplanmış cam veya metali kesinlikle çekip çıkarmayın; iç kanamayı şiddetlendirebilir.',
      speechText: 'Yaranın içinde saplanmış cam veya bıçak gibi bir cisim var mı?'
    },

    bleeding_pressure: {
      id: 'bleeding_pressure',
      scenarioId: 'bleeding',
      scenarioTitle: 'Şiddetli Kanama',
      stepLabel: 'Doğrudan Baskı',
      progress: 100,
      type: 'action',
      title: 'Temiz Bezle Kesintisiz Doğrudan Baskı Uygulayın',
      animation: 'bleeding-pressure',
      caption: 'İlk bezi asla kaldırmadan en az 10 dakika sıkıca bastırın.',
      widget: 'bleeding-timer',
      bullets: [
        'Temiz bez veya gazlı bezi yaranın üstüne koyup avuç içiyle kesintisiz ve güçlü bastırın — doğrudan baskı yırtılan damarı sıkıştırıp pıhtılaşmayı başlatır.',
        'İlk bez kanla dolarsa KALDIRMAYIN; üzerine yeni temiz bez ekleyip baskıyı sürdürün (ilk bezi çekmek oluşan pıhtıyı koparır).',
        'Kanama durmuyorsa veya fışkırıyorsa derhal 112’yi arayın; yaralıyı düz yatırıp üşümemesi için üstünü örtün (şok riskini azaltır).'
      ],
      dontDo: 'Kan durdu mu diye bakmak için ilk bezi kaldırıp pıhtıyı bozmayın. Yaranın üstüne kahve, tütün veya toprak basmayın.',
      speechText: 'Temiz bir bezle yaranın üzerine kesintisiz ve güçlü bastırın. İlk bez dolarsa kaldırmadan üstüne yeni bez koyun. Kanama durmuyorsa hemen 112 yi arayın.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null
    },

    bleeding_embedded: {
      id: 'bleeding_embedded',
      scenarioId: 'bleeding',
      scenarioTitle: 'Şiddetli Kanama',
      stepLabel: 'Saplı Cisim',
      progress: 100,
      type: 'action',
      title: 'Cismi Çıkarmayın — Etrafından Simit Tamponla Sabitleyin',
      animation: 'bleeding-pressure',
      caption: 'Cisim o an damarı tıkıyor olabilir; baskıyı yaranın kenarlarına verin.',
      bullets: [
        'Hemen 112’yi arayın ve yaralıyı kıpırdatmadan yatırın — hareket cismin iç dokuları daha fazla kesmesine yol açar.',
        'Cismi ÇIKARMADAN iki yanına temiz bezlerden rulo destek koyup kenarlardan baskı yapın — cisim o an kesilen damarı tıkıyor olabilir.',
        'Bezleri cismin üstüne bastırmadan etrafından sararak sabitleyin.'
      ],
      dontDo: 'Saplı cismi çekip çıkarmayın ve doğrudan cismin tepesinden aşağı bastırmayın.',
      speechText: 'Saplanmış cismi kesinlikle çıkarmayın. İki yanına temiz bezlerden destek koyarak kenarlardan baskı uygulayın ve 112 yi bekleyin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null
    },

    /* ==================== 4. YANIK ==================== */
    burn_type: {
      id: 'burn_type',
      scenarioId: 'burn',
      scenarioTitle: 'Yanık',
      stepLabel: 'Triyaj 1 / 1',
      progress: 45,
      type: 'question',
      yesTone: 'danger',
      noTone: 'neutral',
      title: 'Yanık elektrik, kimyasal madde kaynaklı mı veya yüz/el/geniş alanda mı?',
      subtitle: 'Elektrik yanıklarında önce güç kaynağını kesmeden hastaya dokunmayın.',
      animation: 'burn-cooling',
      caption: 'Güvenli alandaysanız hemen serin akan suya geçilir.',
      yesLabel: 'EVET, Kritik / Kimyasal / Elektrik',
      yesSub: '112 acil müdahale gerektirir',
      yesNext: 'burn_critical',
      noLabel: 'HAYIR, Termal Yanık (Su/Alev)',
      noSub: 'Hemen serin suyla soğutmaya başla',
      noNext: 'burn_cooling',
      dontDo: 'Elektrik akımı kesilmeden yaralıya çıplak elle dokunmayın.',
      speechText: 'Yanık elektrik veya kimyasal kaynaklı mı, ya da yüzde, ellerde veya geniş bir alanda mı?'
    },

    burn_cooling: {
      id: 'burn_cooling',
      scenarioId: 'burn',
      scenarioTitle: 'Yanık',
      stepLabel: '15–20 Dk Soğutma',
      progress: 100,
      type: 'action',
      title: 'Yanık Bölgeyi 15–20 Dakika Serin Akan Su Altında Tutun',
      animation: 'burn-cooling',
      caption: 'Buz gibi aşırı soğuk değil, ılık-serin çeşme suyu kullanın.',
      widget: 'burn-timer',
      bullets: [
        'Şişlik başlamadan yüzük, saat ve bileklikleri nazikçe çıkarın — ödem oluşunca kan akışını sıkabilir (deriye yapışmış giysiyi çekmeyin).',
        'Yanığı 15–20 dakika tazyiksiz serin akan su altında tutun — derin dokudaki ısıyı çekerek yanığın ilerlemesini durdurur.',
        'Soğutma sonrası temiz streç film veya yapışmayan steril bezle gevşekçe örtün — enfeksiyonu ve hava temasına bağlı ağrıyı önler.'
      ],
      dontDo: 'Yanığa KESİNLİKLE buz (doku hasarını artırır), diş macunu, yoğurt veya krem (ısıyı hapseder, enfeksiyon yapar) sürmeyin; su kabarcıklarını patlatmayın.',
      speechText: 'Yanık bölgeyi hemen 15 ila 20 dakika serin akan su altında tutun. Yüzük ve saatleri çıkarın. Kesinlikle buz, diş macunu veya yoğurt sürmeyin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null
    },

    burn_critical: {
      id: 'burn_critical',
      scenarioId: 'burn',
      scenarioTitle: 'Yanık',
      stepLabel: 'Kritik Yanık',
      progress: 100,
      type: 'action',
      title: '112’yi Arayın — Kaynağı Uzaklaştırın ve Yıkayın',
      animation: 'burn-cooling',
      caption: 'Kimyasal toz varsa önce fırçalayın, ardından bol suyla yıkayın.',
      bullets: [
        'Elektrik yanığında önce sigortayı kapatın (akım kesilmeden dokunmak sizi de çarpar); güvenli olunca nefesi kontrol edin.',
        'Kuru toz kimyasalı önce kuru bezle süpürün (su bazı tozları ısıtır); sıvı kimyasalı 20 dakika bol akan suyla yıkayın.',
        'Duman veya alev solunduysa temiz havaya çıkarıp 112’yi bekleyin — solunum yolu şişmesi hızla gelişebilir.'
      ],
      dontDo: 'Kimyasalı nötralize etmek için sirke veya başka bir kimyasal dökmeyin; yanmayı artırır.',
      speechText: 'Kritik yanıkta hemen 112 yi arayın. Elektrikse akımı kesin. Sıvı kimyasalsa 20 dakika bol suyla yıkayın, asla başka kimyasal veya yoğurt sürmeyin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null,
      altLabel: 'Nefes Alıyor mu Kontrol Et',
      altNext: 'cardiac_breath'
    },

    /* ==================== 5. KIRIK / ÇIKIK / BURKULMA ==================== */
    fracture_open: {
      id: 'fracture_open',
      scenarioId: 'fracture',
      scenarioTitle: 'Kırık / Burkulma',
      stepLabel: 'Triyaj 1 / 1',
      progress: 45,
      type: 'question',
      yesTone: 'danger',
      noTone: 'neutral',
      title: 'Kırık bölgesinde açık yara, dışarı çıkan kemik veya şiddetli kanama var mı?',
      subtitle: 'Boyun veya omurga yaralanması şüphesi varsa kişiyi hiç kıpırdatmayın.',
      animation: 'fracture-immobilize',
      caption: 'Açık kırık varsa önce temiz bezle steril koruma sağlanır.',
      yesLabel: 'EVET, Açık Yara / Kanama Var',
      yesSub: 'Kemik görünüyor veya kanıyor',
      yesNext: 'fracture_open_action',
      noLabel: 'HAYIR, Kapalı Şişlik / Ağrı',
      noSub: 'Sabitleme ve soğuk uygulama',
      noNext: 'fracture_immobilize',
      dontDo: 'Kırık veya çıkık şüphesi olan uzvu çekerek yerine oturtmaya veya düzeltmeye çalışmayın.',
      speechText: 'Kırık bölgesinde açık yara veya dışarı çıkan kemik var mı?'
    },

    fracture_immobilize: {
      id: 'fracture_immobilize',
      scenarioId: 'fracture',
      scenarioTitle: 'Kırık / Burkulma',
      stepLabel: 'Sabitleme',
      progress: 100,
      type: 'action',
      title: 'Uzvu Olduğu Şekilde Sabitleyin ve Soğuk Uygulayın',
      animation: 'fracture-immobilize',
      caption: 'Kırık noktanın bir üst ve bir alt eklemini kapsayacak şekilde hareketsiz tutun.',
      bullets: [
        'Uzvu kıpırdatmadan yastık, katlanmış ceket veya atel ile olduğu pozisyonda sabitleyin — keskin kemik uçlarının damar ve sinire zarar vermesini önler.',
        'Şişliği ve ağrıyı azaltmak için havluya sarılı buz torbasını 15 dakika uygulayın (doğrudan buz ciltte soğuk yanığı yapar).',
        'Parmak uçlarında soğukluk, morarma veya uyuşma varsa hemen 112’yi arayın (dolaşım bozukluğu belirtisi).'
      ],
      dontDo: 'Kırığı düzeltmeye, ovuşturmaya veya sıcak su/yakı uygulamaya çalışmayın.',
      speechText: 'Yaralı bölgeyi hareket ettirmeyin. Olduğu pozisyonda yastık veya atel ile sabitleyin ve havluya sarılı soğuk uygulama yapın. Kırığı asla düzeltmeye çalışmayın.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null
    },

    fracture_open_action: {
      id: 'fracture_open_action',
      scenarioId: 'fracture',
      scenarioTitle: 'Kırık / Burkulma',
      stepLabel: 'Açık Kırık',
      progress: 100,
      type: 'action',
      title: '112’yi Arayın — Kemiği İtmeyin, Temiz Bezle Örtün',
      animation: 'fracture-immobilize',
      caption: 'Açık kırıklarda enfeksiyon riskini önlemek için temiz örtü ve sabitleme önceliklidir.',
      bullets: [
        'Hemen 112’yi arayın; yarayı temiz ve nemli steril bezle gevşekçe örtün, kemik ucuna bastırmayın (kemiği itmek derin kemik enfeksiyonu yapar).',
        'Kemik etrafından temiz bezlerle destekleyip kanamayı kontrol edin ve uzvu bulunduğu pozisyonda sabitleyin.',
        '112 gelene kadar yiyecek veya içecek vermeyin — acil ameliyat ve anestezi gerekebilir.'
      ],
      dontDo: 'Dışarı çıkmış kemik ucunu içeri itmeye çalışmayın ve yarayı musluk suyu/alkolle yıkamayın.',
      speechText: 'Açık kırıkta hemen 112 yi arayın. Dışarı çıkan kemiği içeri itmeyin, üzerini temiz bezle gevşekçe örtüp etrafından sabitleyin.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null
    },

    /* ==================== 6. ZEHİRLENME ==================== */
    poisoning_conscious: {
      id: 'poisoning_conscious',
      scenarioId: 'poisoning',
      scenarioTitle: 'Zehirlenme',
      stepLabel: 'Triyaj 1 / 1',
      progress: 45,
      type: 'question',
      yesTone: 'safe',
      noTone: 'danger',
      title: 'Zehirlenen kişinin bilinci açık ve normal nefes alıyor mu?',
      subtitle: 'Gaz zehirlenmesiyse önce camları açın veya kişiyi açık havaya çıkarın.',
      animation: 'poisoning-call',
      caption: 'Bilinç kapalıysa öncelik hava yolu ve solunumdur.',
      yesLabel: 'EVET, Bilinci Açık',
      yesSub: 'Konuşuyor, nefes alıyor',
      yesNext: 'poisoning_call',
      noLabel: 'HAYIR, Bilinç Kapalı / Baygın',
      noSub: 'Solunum kontrolü ve 112',
      noNext: 'cardiac_breath',
      dontDo: 'Çamaşır suyu, tuz ruhu, benzin veya deterjan içen kişiyi KESİNLİKLE kusturmayın!',
      speechText: 'Zehirlenen kişinin bilinci açık ve normal nefes alıyor mu?'
    },

    poisoning_call: {
      id: 'poisoning_call',
      scenarioId: 'poisoning',
      scenarioTitle: 'Zehirlenme',
      stepLabel: '114 UZEM / 112',
      progress: 100,
      type: 'action',
      title: '114 Zehir Danışma veya 112’yi Arayın — Ambalajı Saklayın',
      animation: 'poisoning-call',
      caption: 'Zehrin türünü söylemek hayat kurtaran doğru panzehiri belirler.',
      bullets: [
        '114 (UZEM) veya 112’yi arayıp yaş/kilo, alınan madde, miktar ve zamanı bildirin — doğru panzehir buna göre belirlenir.',
        'İlaç kutusunu veya kimyasal ambalajını saklayın — etken maddeyi doğrulamak müdahaleyi hızlandırır.',
        'Cilt veya göz teması varsa temiz akan suyla en az 15 dakika yıkayın — kimyasalı seyreltip doku yanığını durdurur.'
      ],
      dontDo: 'Kendi kararınızla KUSTURMAYIN; yoğurt, süt veya tuzlu su içirmeyin (yakıcı maddeler yemek borusunu ikinci kez yakar).',
      speechText: 'Hemen 114 Zehir Danışma Merkezini veya 112 yi arayın. Zehirlenen kişiyi kesinlikle kusturmayın, yoğurt veya süt içirmeyin. Ambalajı mutlaka saklayın.',
      nextLabel: 'Tamamlandı (Ana Ekran)',
      next: null,
      altLabel: 'Bilinci Kapandı! → Nefes Kontrolü',
      altNext: 'cardiac_breath'
    }
  };

  var BODY_ZONES = {
    head: {
      id: 'head',
      badge: 'Baş & Bilinç',
      title: 'Bilinç Kaybı / Bayılma / Baş Travması',
      summary: 'Kişi yere yığıldığında ilk 10 saniyede omuzdan tepki ve normal solunum kontrol edilir.',
      animation: 'recovery-position',
      action: 'Bilinci kapalı ama normal nefes alıyorsa Koma (İyileşme) Pozisyonuna alın; nefes yoksa 110 BPM CPR başlatın.',
      mistake: 'Bayılan kişinin yüzüne su dökmek, tokatlamak veya sırtüstü bırakıp soluk yolunun kapanmasına izin vermek.',
      emergencyId: 'cardiac'
    },
    throat: {
      id: 'throat',
      badge: 'Boğaz & Hava Yolu',
      title: 'Tam veya Kısmi Hava Yolu Tıkanması',
      summary: 'İki elini boğazına götüren, öksüremeyen ve ses çıkaramayan kişide saniyeler kritiktir.',
      animation: 'heimlich',
      action: 'Kısmi tıkanmada öksürmeye teşvik edin. Tam tıkanmada dönüşümlü 5 sırt vuruşu ve 5 karın basısı (Heimlich) uygulayın.',
      mistake: 'Güçlü öksüren kişiye su içirmek veya sırtına vurmak; bebeklere karın basısı yapmak.',
      emergencyId: 'choking'
    },
    chest: {
      id: 'chest',
      badge: 'Göğüs & Kalp',
      title: 'Kalp Durması & Temel Yaşam Desteği (CPR)',
      summary: 'Solunumu duran kişide beyne kan akışını sürdürmek için ritmik göğüs basısı uygulanır.',
      animation: 'cpr',
      action: 'Göğüs kemiğinin tam ortasına iki el kilitli, 5-6 cm derinlikte ve dakikada 100-120 (110 BPM) hızında bası yapın.',
      mistake: 'Basılar arasında göğse yaslanıp kalbin geri dolmasını engellemek veya çok yavaş/yüzeysel basmak.',
      emergencyId: 'cardiac'
    },
    arm: {
      id: 'arm',
      badge: 'Kol & El',
      title: 'El/Kol Yanıkları ve Kesik Kanamaları',
      summary: 'Mutfak kazalarında sıcak su yanıkları ve cam kesikleri en sık karşılaşılan ev acilleridir.',
      animation: 'burn-cooling',
      action: 'Yanıkta 15–20 dk serin akan su (ısıyı çeker); kesikte temiz bezle kesintisiz doğrudan baskı (pıhtılaşmayı başlatır).',
      mistake: 'Yanığa diş macunu, yoğurt veya buz sürmek; kanamalı yarada ilk bezi kaldırıp pıhtıyı bozmak.',
      emergencyId: 'burn'
    },
    abdomen: {
      id: 'abdomen',
      badge: 'Karın & Sindirim',
      title: 'Heimlich Noktası ve Zehirlenme Acilleri',
      summary: 'Göbek deliğinin hemen üstü Heimlich manevra noktasıdır; kimyasal yutulmasında ise iç organ korunur.',
      animation: 'poisoning-call',
      action: 'Zehirlenmede 114 UZEM / 112 arayın ve ambalajı saklayın; tam boğulmada göbek üstünden J-hareketi yapın.',
      mistake: 'Çamaşır suyu veya deterjan içen kişiyi kusturmak ya da yoğurt/süt içirmek.',
      emergencyId: 'poisoning'
    },
    leg: {
      id: 'leg',
      badge: 'Bacak & Eklem',
      title: 'Kırık, Burkulma ve Uzuv Kanamaları',
      summary: 'Spor veya düşme yaralanmalarında yanlış hareket sinir ve damar zedelenmesine yol açabilir.',
      animation: 'fracture-immobilize',
      action: 'Uzvu olduğu pozisyonda atel/yastıkla sabitleyin ve havluya sarılı soğuk uygulayın.',
      mistake: 'Çıkık veya kırık kemiği çekerek yerine oturtmaya çalışmak ya da sıcak uygulama yapmak.',
      emergencyId: 'fracture'
    }
  };

  var SIMULATOR_CASES = [
    {
      id: 'sim1',
      category: 'Boğulma',
      scenario: 'Restoranda arkadaşın aniden iki elini boğazına götürdü, yüzü kızardı ve hiç ses çıkaramıyor. İlk ne yaparsın?',
      options: [
        {
          text: 'Hemen sırtüstü yatırıp su içiririm',
          isCorrect: false,
          feedback: 'Yanlış! Tam tıkanmada su içirmek hava yolunu daha fazla tıkar.'
        },
        {
          text: 'Öne eğip kürek kemikleri arasına 5 sırt vuruşu, çıkmazsa 5 Heimlich karın basısı yaparım',
          isCorrect: true,
          feedback: 'Doğru! Ses çıkaramayan tam tıkanmada 5 sırt vuruşu + 5 Heimlich hayat kurtarır.'
        },
        {
          text: 'Ağzını açıp körlemesine parmağımı boğazına sokarım',
          isCorrect: false,
          feedback: 'Tehlikeli! Görmeden parmak sokmak cismi soluk borusuna daha derine iter.'
        }
      ]
    },
    {
      id: 'sim2',
      category: 'Yanık',
      scenario: 'Çay demlerken eline kaynar su döküldü ve deri kızarıp su toplamaya başladı. İlk 15 dakikada ne yaparsın?',
      options: [
        {
          text: '15–20 dakika tazyiksiz serin akan çeşme suyu altında tutarım',
          isCorrect: true,
          feedback: 'Doğru! Serin akan su doku ısısını düşürerek yanığın derinleşmesini durdurur.'
        },
        {
          text: 'Acıyı alsın diye üzerine hemen diş macunu ve buz koyarım',
          isCorrect: false,
          feedback: 'Yanlış! Diş macunu ısıyı hapseder ve enfeksiyona yol açar; buz ise soğuk yanığı yapar.'
        },
        {
          text: 'Su kabarcıklarını temiz bir iğneyle patlatırım',
          isCorrect: false,
          feedback: 'Yanlış! Su kabarcıkları yanığın doğal steril korumasıdır, patlatılmaz.'
        }
      ]
    },
    {
      id: 'sim3',
      category: 'Kalp Durması',
      scenario: 'Metro istasyonunda biri yere yığıldı. Omuzdan sordun tepki yok, 10 saniye baktın normal nefes de almıyor. 112 arandı. Şimdi ne yaparsın?',
      options: [
        {
          text: 'Bacaklarını yukarı kaldırıp kendine gelmesini beklerim',
          isCorrect: false,
          feedback: 'Yanlış! Nefesi olmayan hastada beyin oksijensiz kalır; bekleme ölümcüldür.'
        },
        {
          text: 'Koma (yan yatış) pozisyonuna çeviririm',
          isCorrect: false,
          feedback: 'Yanlış! Koma pozisyonu sadece NORMAL nefes alan bilinci kapalı kişiler içindir.'
        },
        {
          text: 'Göğüs ortasına 100–120 BPM hızında kesintisiz kalp masajına (CPR) başlarım',
          isCorrect: true,
          feedback: 'Doğru! Solunum yoksa saniye kaybetmeden 110 BPM ritminde CPR başlatılmalıdır.'
        }
      ]
    },
    {
      id: 'sim4',
      category: 'Şiddetli Kanama',
      scenario: 'Kırılan cam bardağın bilekte derin bir kesik açtığını gördün (cam parçası yok). Koyduğun ilk temiz bez kanla doldu. Ne yaparsın?',
      options: [
        {
          text: 'İlk bezi atıp yenisini koyarım ve yarayı yıkarım',
          isCorrect: false,
          feedback: 'Yanlış! İlk bezi kaldırmak oluşan pıhtıyı koparır ve kanamayı yeniden başlatır.'
        },
        {
          text: 'İlk bezi KALDIRMADAN üzerine yeni temiz bez koyup baskıya devam ederim',
          isCorrect: true,
          feedback: 'Doğru! Pıhtılaşmayı bozmamak için ilk bezin üstüne katman eklenerek baskı sürdürülür.'
        },
        {
          text: 'Bezi çıkarıp yarayı musluk suyuyla yıkar, havayla kurutmaya bırakırım',
          isCorrect: false,
          feedback: 'Yanlış! Şiddetli kanamada kesintisiz baskıyı bırakmak ve yıkamak pıhtıyı dağıtıp kan kaybını artırır.'
        }
      ]
    },
    {
      id: 'sim5',
      category: 'Kırık & Çıkık',
      scenario: 'Halı sahada arkadaşının ayak bileği burkuldu ve belirgin şekilde yamulup şişti. Ne yaparsın?',
      options: [
        {
          text: 'Sıcakken çekip bileği yerine oturturum',
          isCorrect: false,
          feedback: 'Çok tehlikeli! Kırık ucu damar veya sinirleri kesebilir; asla düzeltilmez.'
        },
        {
          text: 'Olduğu pozisyonda yastık/atel ile sabitleyip havluya sarılı soğuk uygularım',
          isCorrect: true,
          feedback: 'Doğru! Hareket ettirmeden sabitlemek ve dolaylı soğuk uygulamak altın kuraldır.'
        },
        {
          text: 'Üstüne basıp yürütmeyi denerim ki açılsın',
          isCorrect: false,
          feedback: 'Yanlış! Yük bindirmek kırığı yerinden oynatıp ağırlaştırır.'
        }
      ]
    },
    {
      id: 'sim6',
      category: 'Zehirlenme',
      scenario: 'Evde küçük bir çocuğun yanlışlıkla lavabo açıcı / çamaşır suyu içtiğinden şüpheleniliyor; bilinci açık. İlk adımın ne olur?',
      options: [
        {
          text: 'Hemen parmakla kusturup yoğurt yediririm',
          isCorrect: false,
          feedback: 'Kritik hata! Yakıcı kimyasalları kusturmak yemek borusunu ikinci kez yakar.'
        },
        {
          text: 'Kusturmadan 114 UZEM veya 112’yi arar, şişeyi yanımda saklarım',
          isCorrect: true,
          feedback: 'Doğru! Yakıcı maddelerde kusturma yasaktır; 114/112 aranır ve ambalaj saklanır.'
        },
        {
          text: 'Asiti dengelesin diye limonlu su içiririm',
          isCorrect: false,
          feedback: 'Yanlış! Asit-baz tepkimesi midede ısı ve gaz açığa çıkararak hasarı artırır.'
        }
      ]
    }
  ];

  global.IlkAnData = {
    EMERGENCIES: EMERGENCIES,
    NODES: NODES,
    BODY_ZONES: BODY_ZONES,
    SIMULATOR_CASES: SIMULATOR_CASES
  };
})(window);
