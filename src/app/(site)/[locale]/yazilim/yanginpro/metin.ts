import type { Locale } from '@/lib/locales';

// YangınPro ürün sayfası metinleri (TR/EN).
// Dil kuralı: BYY-2026 "hazır"; 1/1/2028 yürürlüğüne kadar analizi "ön değerlendirme" niteliğindedir. Sayısal iddia (kural/madde sayısı) yazılmaz.

const tr = {
  meta: {
    baslik: 'YangınPro: BYKHY-2007 ve Yeni Bina Yangın Yönetmeliği (BYY-2026) Uygunluk Analizi',
    aciklama:
      'Binaları yangın yönetmeliğine göre bina, kat ve mekân düzeyinde madde madde analiz eden yazılım. Yetkili idareler, mühendis-mimar müellifler ve danışman şirketler için; SaaS ya da kendi sunucunuzda.',
    anahtar: [
      'yangın yönetmeliği uygunluk analizi',
      'BYKHY 2007',
      'Bina Yangın Yönetmeliği 2026',
      'BYY-2026',
      'yangın güvenliği yazılımı',
      'itfaiye uygunluk denetimi',
      'kaçış mesafesi hesabı',
      'yangın raporu yazılımı',
    ],
  },
  anaSayfa: 'Ana Sayfa',
  yazilim: 'Yazılım',
  demoTalep: 'Demo Talep Et',
  senaryo: 'Örnek kullanım',
  ekranNotu: 'Görüntüler YangınPro’nun gerçek arayüzünden, demo verisiyle alınmıştır; bina adları kurgusaldır.',
  kitleNav: 'Kimler için',
  hero: {
    durum: 'BYKHY-2007 · BYY-2026 hazır',
    ust: 'Yangın güvenliği uygunluk yazılımı',
    baslik: 'Binanın yangın yönetmeliğine uygunluğunu madde madde görün',
    giris:
      'YangınPro binayı bina, kat ve mekân düzeyinde değerlendirir; eksikleri dayandığı yönetmelik maddesiyle birlikte listeler ve raporlar. Yürürlükteki BYKHY-2007’ye göre çalışır; yeni Bina Yangın Yönetmeliği (BYY-2026) kural seti de hazırdır.',
    ikincil: 'Nasıl çalıştığını görün',
    cipler: ['Yetkili idareler', 'Mühendis & mimar müellifler', 'Danışman şirketler', 'SaaS ya da kendi sunucunuz'],
  },
  olgular: [
    { ad: 'İki yönetmelik', metin: 'BYKHY-2007 ve BYY-2026 kural setleri ayrı ayrı yönetilir' },
    { ad: 'Bina · kat · mekân', metin: 'Her düzeyde ayrı bulgu ve öneri' },
    { ad: 'Madde atıflı rapor', metin: 'Her bulgu dayandığı maddeyi gösterir; PDF ve Excel' },
    { ad: 'Bulut ya da yerinde', metin: 'SaaS veya kurumunuzun kendi sunucusunda kurulum' },
  ],
  akis: {
    ust: 'Nasıl çalışır',
    baslik: 'Veriden rapora üç adım',
    giris: 'Bina bilgisini bir kez girin; kural motoru yönetmeliğin ilgili maddelerini tek tek dener ve sonucu gerekçesiyle raporlar.',
    dugumler: {
      bina: 'Bina modeli',
      binaAlt: 'Kullanım sınıfı, katlar, mekânlar, yangın sistemleri ve kat krokisi',
      motor: 'Kural motoru',
      motorAlt: 'Seçilen yönetmeliğin kurallarını bina, kat ve mekân düzeyinde uygular',
      rapor: 'Gerekçeli rapor',
      raporAlt: 'Uygunluk oranı, kritik bulgular, madde atıfları ve öneriler',
    },
    adimlar: [
      { baslik: 'Binayı tanımlayın', metin: 'Adım adım ilerleyen form; zorunlu alanlar ve eksik bölümler anında görünür.' },
      { baslik: 'Krokiyi çizin', metin: 'Kat krokisi üzerinde kaçış mesafesi yürüme yoluna göre ölçülür.' },
      { baslik: 'Analiz edin', metin: 'Kural motoru binayı yönetmelik maddeleriyle karşılaştırır.' },
      { baslik: 'Raporlayın, takip edin', metin: 'PDF/Excel rapor; eksik giderildikçe yeniden analiz ve karşılaştırma.' },
    ],
  },
  yonetmelik: {
    kisa: 'Yönetmelikler',
    ust: 'Eski ve yeni yönetmelik',
    baslik: 'Bugünün yönetmeliğine uygun, yarınınkine hazır',
    giris:
      'Bina Yangın Yönetmeliği (BYY-2026) 27/11/2026 tarihli ve 33443 sayılı Resmî Gazete’de yayımlandı; 1/1/2028’de yürürlüğe girecek. O güne kadar binalar BYKHY-2007’ye göre değerlendirilir. YangınPro iki yönetmeliğin kural setlerini ayrı tutar; aynı binayı her birine göre ayrı analiz edecek şekilde tasarlanmıştır.',
    karsilastirma: {
      basliklar: ['Kaçış yolları', 'Algılama ve uyarı', 'Söndürme sistemleri', 'Yapı elemanları'],
      solDurum: 'Yürürlükte · analiz açık',
      solAlt: 'Binaların Yangından Korunması Hakkında Yönetmelik',
      dayanak: 'Rapordaki değerlendirme dayanağı:',
      temsili: 'Oranlar temsilidir; örnek bir binanın görünümünü canlandırır.',
      sagDurum: 'Hazır · ön değerlendirme',
      sagAlt: 'Bina Yangın Yönetmeliği · RG 27/11/2026, sayı 33443',
      sagNot:
        'Kural seti ve madde metinleri sistemde hazır. Yönetmelik 1/1/2028’de yürürlüğe girene kadar BYY-2026 analizi “ön değerlendirme” niteliğindedir.',
    },
    zaman: [
      { tarih: '2007', baslik: 'BYKHY-2007', metin: 'Bugün yürürlükteki yönetmelik. YangınPro analizlerinin tabanı.' },
      { tarih: '27/11/2026', baslik: 'BYY-2026 yayımlandı', metin: 'Resmî Gazete, sayı 33443. Kural seti YangınPro’da hazır.' },
      { tarih: 'Bugün', baslik: 'İki yönetmelik hazır', metin: 'BYKHY-2007 analizi ve BYY-2026 ön değerlendirmesi için kural setleri hazır.' },
      { tarih: '1/1/2028', baslik: 'BYY-2026 yürürlükte', metin: 'O tarihe kadar BYY analizi yalnızca ön değerlendirme niteliğindedir.' },
    ],
    raporBaslik: 'Rapor hangi yönetmeliğe göre olduğunu söyler',
    raporMaddeler: [
      'Her analiz sonucu, değerlendirme dayanağı olan yönetmeliği ve kural seti sürümünü üstte açıkça gösterir.',
      'Kural seti sonradan güncellenirse eski sonuç işaretlenir; yeniden analiz önerilir.',
      'Yönetmelik maddeleri uygulama içinden aranabilir; BYKHY-2007 ve BYY-2026 ayrı ayrı süzülür.',
    ],
    dipnot:
      'BYY-2026 ön değerlendirmesi yürürlük tarihinden önce yalnızca bilgilendirme amaçlıdır; resmî uygunluk değerlendirmesinin yerine geçmez.',
  },
  kitleler: [
    {
      id: 'yetkili-idareler',
      kisa: 'Yetkili idareler',
      ust: 'Belediyeler · itfaiye · denetim birimleri',
      baslik: 'Yüzlerce binayı aynı ölçüyle denetleyin',
      sorun:
        'Uygunluk başvuruları ve periyodik denetimler arttıkça, değerlendirmenin kişiden kişiye değişmemesi ve eksiklerin kapanana kadar izlenmesi zorlaşır.',
      faydalar: [
        'Her bina aynı kural setiyle değerlendirilir; sonuç denetçiye göre değişmez.',
        'Risk dağılımı, en sık eksikler ve kritik binalar tek panelde.',
        'İl, ilçe ve mahalle düzeyinde yetkilendirme; herkes yalnızca kendi bölgesini görür.',
        'Değişiklik kayıtları ve iki aşamalı doğrulama ile izlenebilir süreç.',
        'Veriyi kurum dışına çıkarmadan kendi sunucunuzda çalıştırma seçeneği.',
      ],
      senaryo: [
        'Uygunluk başvurusu gelir; bina bilgisi ve kroki sisteme girilir.',
        'Analiz kritik eksikleri madde atıflarıyla listeler.',
        'Yerinde kontrolde liste üzerinden doğrulama yapılır.',
        'Eksik giderilince yeniden analiz; dosya kanıtıyla kapanır.',
      ],
      cta: 'İdareler için demo isteyin',
      ekran: 'risk-uyum',
      ekranAlt: 'YangınPro ana panelinde bina uygunluk dağılımı, iyileşme trendi, risk dağılımı ve yaklaşan görevler',
    },
    {
      id: 'muellifler',
      kisa: 'Mühendis & mimar müellifler',
      ust: 'Proje müellifleri',
      baslik: 'Projeyi ruhsat masasına gitmeden kontrol edin',
      sorun:
        'Kaçış mesafesi, kapasite ya da yangın dolabı kapsaması gibi bir eksik proje onaya gittikten sonra fark edilirse revizyon zaman ve itibar kaybettirir.',
      faydalar: [
        'Kat krokisi üzerinde kaçış mesafesi yürüme yoluna göre ölçülür; sınır aşımları anında görünür.',
        'Bulgular madde numarasıyla gelir; düzeltmeyi neye göre yapacağınız bellidir.',
        'Alternatif çözümleri yeniden analizle dener, sonuçları yan yana karşılaştırırsınız.',
        '2028 sonrasına kalacak projeleri BYY-2026 ön değerlendirmesiyle bugünden yeni yönetmeliğe göre de sınayın.',
      ],
      senaryo: [
        'Avan proje aşamasında kullanım sınıfı ve katlar girilir.',
        'Kat krokileri çizilir; kaçış mesafeleri hesaplanır.',
        'Analizdeki eksikler projede giderilir.',
        'Madde atıflı rapor proje dosyasına eklenir.',
      ],
      cta: 'Müellifler için demo isteyin',
      ekran: 'kat-krokisi',
      ekranAlt: 'YangınPro kat krokisi düzenleyicisi: harita üzerinde kat planı, en elverişsiz nokta ve izin verilen kaçış mesafesi',
    },
    {
      id: 'danismanlar',
      kisa: 'Danışman şirketler',
      ust: 'Yangın güvenliği danışmanları',
      baslik: 'Müşteri portföyünüzü tek yerden yönetin',
      sorun:
        'Farklı müşterilerin onlarca binası, farklı formatta raporlar ve “ne kadar iyileştik?” sorusu… Danışmanlıkta zaman analizden çok derlemeye gider.',
      faydalar: [
        'Tüm binalar, analiz geçmişi ve rapor arşivi tek hesapta.',
        'Analiz karşılaştırmasıyla müşteriye iyileşmeyi sayıyla gösterirsiniz.',
        'Tahmini iyileştirme maliyeti ve öncelikli işler aynı ekranda.',
        'Rapor paylaşım bağlantısıyla müşteriniz hesap açmadan sonucu görür.',
        'Ekip üyelerine rol bazlı yetki: kim neyi görür, kim neyi değiştirir.',
      ],
      senaryo: [
        'Müşterinin binaları sisteme eklenir.',
        'İlk analizle mevcut durum ve öncelikler çıkarılır.',
        'İyileştirme sonrası yeniden analiz yapılır.',
        'Karşılaştırmalı rapor müşteriyle paylaşılır.',
      ],
      cta: 'Danışmanlar için demo isteyin',
      ekran: 'performans',
      ekranAlt: 'YangınPro performans ekranı: kıyaslama analizi, iyileşme trendi tahmini ve risk altındaki binalar',
    },
  ],
  kontrol: {
    ust: 'Sahada',
    baslik: 'Yerinde kontrol, listeyle',
    giris:
      'Analizin ürettiği eksiklik listesi sahada kontrol listesine dönüşür. Her madde neyin, hangi yönetmelik maddesine göre kontrol edileceğini söyler.',
    maddeler: [
      'Bina, kat ve mekân düzeyinde ayrı eksik listeleri',
      'Kritiklik sırası: önce acil müdahale gerekenler',
      'Kabul edilen, karşılanan ve açık eksiklerin takibi',
    ],
    listeBaslik: 'Kontrol listesi · örnek',
    liste: [
      { ad: 'Kaçış mesafesi sınır içinde', madde: 'Ek-5/B' },
      { ad: 'Kullanıcı yükü ve çıkış kapasitesi', madde: 'Md. 33/1' },
      { ad: 'Kaçış kapısı genişliği', madde: 'Md. 33/5-b' },
      { ad: 'Yangın dolabı aralıkları', madde: 'Md. 94' },
      { ad: 'Söndürücüye erişim mesafesi', madde: 'Md. 99/4' },
      { ad: 'Dedektör yerleşimi', madde: 'Md. 75/5' },
    ],
  },
  galeri: {
    ust: 'Ekranlar',
    baslik: 'Gerçek arayüz, demo verisi',
    ogeler: [
      { ad: 'eksiklik-listesi', baslik: 'Eksiklik ve öneriler', metin: 'Bina ve kat düzeyinde bulgular, kritiklik ve detay', alt: 'YangınPro analiz sonucunda bina seviyesi eksiklikler ve öneriler tablosu' },
      { ad: 'bina-formu', baslik: 'Bina formu', metin: 'Bölüm bölüm ilerleme ve zorunlu alan takibi', alt: 'YangınPro bina düzenleme formu: bölümler, doluluk oranları ve kullanım sınıfı seçimi' },
      { ad: 'madde-arama', baslik: 'Yönetmelik maddesi arama', metin: 'BYKHY-2007 ve BYY-2026 maddeleri ayrı ayrı', alt: 'YangınPro yönetmelik madde arama ekranında BYY-2026 süzgeci seçili, madde 1 ve 2 görünüyor' },
    ],
  },
  ozellik: {
    ust: 'Özellikler',
    baslik: 'Uygunluk analizinin ihtiyaç duyduğu her şey',
    ogeler: [
      { ikon: 'shield-check', baslik: 'Kural motoru', metin: 'Yönetmelik koşulları bina, kat ve mekân düzeyinde uygulanır; kuruma özel kurallar eklenebilir.' },
      { ikon: 'ruler', baslik: 'Kat krokisi ve kaçış', metin: 'Harita ve uydu altlığında kroki; yürüme yoluna göre en elverişsiz nokta ve izin verilen sınır.' },
      { ikon: 'document', baslik: 'PDF ve Excel rapor', metin: 'Madde atıflı, dayanak yönetmeliği belirtilmiş raporlar ve rapor arşivi.' },
      { ikon: 'gauge', baslik: 'Hızlı hesaplama', metin: 'Bina oluşturmadan kapasite ve kaçış gereksinimlerini hızlıca hesaplayın.' },
      { ikon: 'refresh', baslik: 'Analiz geçmişi ve karşılaştırma', metin: 'Her analiz saklanır; iki analiz arasındaki fark yan yana görülür.' },
      { ikon: 'building', baslik: '3B bina görünümü', metin: 'Girilen kat ve mekânları üç boyutlu önizleyerek veri hatalarını erken yakalayın.' },
    ],
  },
  guven: {
    ust: 'Güvenlik ve KVKK',
    baslik: 'Kamu kurumlarının beklediği güvence',
    giris: 'Bina ve malik bilgisi hassas veridir. YangınPro bu veriyi kimin gördüğünü ve neyin değiştiğini kayıt altında tutar.',
    ogeler: [
      { baslik: 'Kendi sunucunuzda kurulum', metin: 'Veri kurumunuzun altyapısından çıkmadan çalışan lisanslı kurulum seçeneği.' },
      { baslik: 'Rol ve bölge bazlı yetki', metin: 'Sistem, kurum ve kullanıcı rolleri; il, ilçe ve mahalle düzeyinde erişim.' },
      { baslik: 'İki aşamalı doğrulama', metin: 'Doğrulayıcı uygulama ve kurtarma kodlarıyla hesap güvenliği.' },
      { baslik: 'Değişiklik kayıtları', metin: 'Kim, neyi, ne zaman değiştirdi: denetim izi her kayıtta.' },
    ],
  },
  sss: {
    ust: 'Sık sorulanlar',
    baslik: 'Merak edilenler',
    maddeler: [
      {
        soru: 'YangınPro hangi yönetmeliğe göre analiz yapıyor?',
        cevap:
          'Bugün yürürlükte olan Binaların Yangından Korunması Hakkında Yönetmelik’e (BYKHY-2007) göre. Her rapor, değerlendirme dayanağı olan yönetmeliği açıkça gösterir.',
      },
      {
        soru: 'Yeni Bina Yangın Yönetmeliği (BYY-2026) destekleniyor mu?',
        cevap:
          'Evet. BYY-2026 kural seti ve madde metinleri YangınPro’da hazır. Yönetmelik 1/1/2028’de yürürlüğe girene kadar BYY’ye göre yapılan analiz ön değerlendirme niteliğindedir.',
      },
      {
        soru: 'Aynı binayı iki yönetmeliğe göre ayrı ayrı analiz edebilir miyim?',
        cevap:
          'Evet. Kural setleri ayrı tutulur ve her analiz hangi yönetmeliğe göre yapıldığını saklar; aynı bina için iki ayrı rapor alınır.',
      },
      {
        soru: 'Bulutta mı çalışıyor, kendi sunucumuza kurulabilir mi?',
        cevap:
          'İkisi de mümkün. SaaS olarak hemen kullanabilir ya da veriyi kurum dışına çıkarmamak için lisanslı olarak kendi sunucunuza kurdurabilirsiniz.',
      },
      {
        soru: 'Rapor resmî uygunluk belgesi yerine geçer mi?',
        cevap:
          'Hayır. YangınPro değerlendirmeyi hızlandıran ve tutarlı kılan bir karar destek aracıdır; resmî kararı yetkili idare ve müellif verir.',
      },
      {
        soru: 'Demo nasıl alırım?',
        cevap: 'Demo talep formunu doldurun; ekibimiz kurumunuzun ihtiyacına göre bir tanıtım planlamak için sizinle iletişime geçer.',
      },
    ],
  },
  kapanis: {
    baslik: 'Binalarınızı bugünün yönetmeliğine göre değerlendirin, yarınınkine hazırlanın',
    metin: 'Kurumunuza özel bir tanıtımda YangınPro’yu kendi örnek binanız üzerinde görün.',
  },
  ekranlar: {
    panel: 'YangınPro ana paneli: toplam bina, detaylı analiz ve ortalama uygunluk göstergeleri, aylık analiz trendi ve en sık karşılaşılan eksiklikler',
    analiz: 'YangınPro analiz sonucu: değerlendirme dayanağı BYKHY-2007 etiketi, toplam öneri, uyum oranı, kritik öneri ve yönetmelik hesaplama sonuçları',
  },
};

type Metin = typeof tr;

const en: Metin = {
  meta: {
    baslik: 'YangınPro: Fire Regulation Compliance Analysis for BYKHY-2007 and the New BYY-2026',
    aciklama:
      'Software that checks buildings against Turkish fire regulations article by article at building, floor and room level. For authorities, design engineers and architects, and consultancies; SaaS or on your own servers.',
    anahtar: ['fire regulation compliance software', 'BYKHY 2007', 'Turkish fire regulation 2026', 'fire safety software', 'escape distance calculation'],
  },
  anaSayfa: 'Home',
  yazilim: 'Software',
  demoTalep: 'Request a Demo',
  senaryo: 'Example workflow',
  ekranNotu: 'Screens are taken from the real YangınPro interface with demo data; building names are fictional.',
  kitleNav: 'Who it is for',
  hero: {
    durum: 'BYKHY-2007 · BYY-2026 ready',
    ust: 'Fire-safety compliance software',
    baslik: 'See a building’s fire-regulation compliance, article by article',
    giris:
      'YangınPro evaluates a building at building, floor and room level, listing every deficiency with the regulation article it is based on. It works with the current BYKHY-2007, and the rule set for the new Building Fire Regulation (BYY-2026) is ready too.',
    ikincil: 'See how it works',
    cipler: ['Authorities', 'Engineers & architects', 'Consultancies', 'SaaS or self-hosted'],
  },
  olgular: [
    { ad: 'Two regulations', metin: 'BYKHY-2007 and BYY-2026 rule sets are managed separately' },
    { ad: 'Building · floor · room', metin: 'Findings and recommendations at every level' },
    { ad: 'Article-referenced reports', metin: 'Every finding cites its article; PDF and Excel' },
    { ad: 'Cloud or on-premise', metin: 'SaaS or installed on your own servers' },
  ],
  akis: {
    ust: 'How it works',
    baslik: 'From data to report in three steps',
    giris: 'Enter the building once; the rule engine tests the relevant articles one by one and reports the result with its reasoning.',
    dugumler: {
      bina: 'Building model',
      binaAlt: 'Occupancy class, floors, rooms, fire systems and floor plan',
      motor: 'Rule engine',
      motorAlt: 'Applies the selected regulation at building, floor and room level',
      rapor: 'Reasoned report',
      raporAlt: 'Compliance rate, critical findings, article references and recommendations',
    },
    adimlar: [
      { baslik: 'Describe the building', metin: 'A step-by-step form that highlights required fields and missing sections.' },
      { baslik: 'Draw the floor plan', metin: 'Escape distances are measured along the actual walking path.' },
      { baslik: 'Analyse', metin: 'The rule engine compares the building with the regulation articles.' },
      { baslik: 'Report and track', metin: 'PDF/Excel reports; re-analyse and compare as deficiencies are fixed.' },
    ],
  },
  yonetmelik: {
    kisa: 'Regulations',
    ust: 'Current and new regulation',
    baslik: 'Compliant with today’s regulation, ready for tomorrow’s',
    giris:
      'The Building Fire Regulation (BYY-2026) was published in the Official Gazette no. 33443 on 27/11/2026 and enters into force on 1/1/2028. Until then buildings are assessed under BYKHY-2007. YangınPro keeps the two rule sets separate and is designed to analyse the same building under each one independently.',
    karsilastirma: {
      basliklar: ['Escape routes', 'Detection & alarm', 'Suppression systems', 'Structural elements'],
      solDurum: 'In force · analysis available',
      solAlt: 'Regulation on Fire Protection of Buildings',
      dayanak: 'Assessment basis shown in the report:',
      temsili: 'Figures are illustrative, showing how a sample building looks.',
      sagDurum: 'Ready · preliminary assessment',
      sagAlt: 'Building Fire Regulation · Official Gazette 27/11/2026, no. 33443',
      sagNot:
        'The rule set and article texts are ready in the system. Until the regulation enters into force on 1/1/2028, a BYY-2026 analysis is a “preliminary assessment”.',
    },
    zaman: [
      { tarih: '2007', baslik: 'BYKHY-2007', metin: 'The regulation in force today and the basis of YangınPro analyses.' },
      { tarih: '27/11/2026', baslik: 'BYY-2026 published', metin: 'Official Gazette no. 33443. Rule set ready in YangınPro.' },
      { tarih: 'Today', baslik: 'Both regulations ready', metin: 'Rule sets ready for BYKHY-2007 analysis and BYY-2026 preliminary assessment.' },
      { tarih: '1/1/2028', baslik: 'BYY-2026 in force', metin: 'Until then a BYY analysis is a preliminary assessment only.' },
    ],
    raporBaslik: 'Every report states which regulation it uses',
    raporMaddeler: [
      'Each result shows its assessment basis — the regulation and rule-set version — at the top.',
      'If the rule set changes later, older results are flagged and a re-analysis is suggested.',
      'Regulation articles are searchable in the app, filtered separately for BYKHY-2007 and BYY-2026.',
    ],
    dipnot:
      'Before its entry into force, a BYY-2026 preliminary assessment is informational only and does not replace an official compliance assessment.',
  },
  kitleler: [
    {
      id: 'yetkili-idareler',
      kisa: 'Authorities',
      ust: 'Municipalities · fire departments · inspection units',
      baslik: 'Inspect hundreds of buildings by the same standard',
      sorun: 'As applications and periodic inspections grow, keeping assessments consistent across inspectors and tracking deficiencies until closure gets hard.',
      faydalar: [
        'Every building is assessed with the same rule set, regardless of inspector.',
        'Risk distribution, most common deficiencies and critical buildings on one dashboard.',
        'Province, district and neighbourhood level permissions.',
        'Change logs and two-factor authentication for a traceable process.',
        'Option to run on your own servers without data leaving the institution.',
      ],
      senaryo: [
        'An application arrives; building data and floor plan are entered.',
        'The analysis lists critical deficiencies with article references.',
        'On-site inspection is done against the list.',
        'Once fixed, a re-analysis closes the file with evidence.',
      ],
      cta: 'Demo for authorities',
      ekran: 'risk-uyum',
      ekranAlt: 'YangınPro dashboard with compliance distribution, improvement trend, risk distribution and upcoming tasks',
    },
    {
      id: 'muellifler',
      kisa: 'Engineers & architects',
      ust: 'Design professionals',
      baslik: 'Check the design before it reaches the permit desk',
      sorun: 'A missed escape distance, capacity or hose-reel coverage found after submission means revisions, lost time and reputation.',
      faydalar: [
        'Escape distance is measured on the floor plan along the walking path; violations show instantly.',
        'Findings come with article numbers, so you know what to fix and why.',
        'Try alternatives with re-analysis and compare results side by side.',
        'Test projects that will outlive 2028 against the new regulation today with the BYY-2026 preliminary assessment.',
      ],
      senaryo: ['Occupancy class and floors are entered at concept stage.', 'Floor plans are drawn; escape distances calculated.', 'Deficiencies are resolved in the design.', 'The article-referenced report goes into the project file.'],
      cta: 'Demo for designers',
      ekran: 'kat-krokisi',
      ekranAlt: 'YangınPro floor-plan editor on a map showing the worst-case point and the permitted escape distance',
    },
    {
      id: 'danismanlar',
      kisa: 'Consultancies',
      ust: 'Fire-safety consultants',
      baslik: 'Manage your client portfolio in one place',
      sorun: 'Dozens of buildings across clients, reports in different formats and the question “how much have we improved?” — time goes into compiling, not analysing.',
      faydalar: [
        'All buildings, analysis history and the report archive in one account.',
        'Show clients measurable improvement with analysis comparison.',
        'Estimated remediation cost and priorities on the same screen.',
        'Share links let clients view results without an account.',
        'Role-based permissions for your team.',
      ],
      senaryo: ['Client buildings are added.', 'A first analysis sets the baseline and priorities.', 'Re-analysis after remediation.', 'A comparative report is shared with the client.'],
      cta: 'Demo for consultancies',
      ekran: 'performans',
      ekranAlt: 'YangınPro performance view: benchmark analysis, improvement forecast and at-risk buildings',
    },
  ],
  kontrol: {
    ust: 'On site',
    baslik: 'On-site inspection, by checklist',
    giris: 'The deficiency list from the analysis becomes an on-site checklist. Each item says what to check and under which article.',
    maddeler: ['Separate lists at building, floor and room level', 'Ordered by criticality: urgent items first', 'Track accepted, resolved and open deficiencies'],
    listeBaslik: 'Checklist · example',
    liste: [
      { ad: 'Escape distance within limit', madde: 'Annex 5/B' },
      { ad: 'Occupant load and exit capacity', madde: 'Art. 33/1' },
      { ad: 'Exit door width', madde: 'Art. 33/5-b' },
      { ad: 'Hose-reel spacing', madde: 'Art. 94' },
      { ad: 'Extinguisher travel distance', madde: 'Art. 99/4' },
      { ad: 'Detector placement', madde: 'Art. 75/5' },
    ],
  },
  galeri: {
    ust: 'Screens',
    baslik: 'Real interface, demo data',
    ogeler: [
      { ad: 'eksiklik-listesi', baslik: 'Deficiencies & recommendations', metin: 'Building and floor findings with criticality', alt: 'YangınPro building-level deficiencies and recommendations table' },
      { ad: 'bina-formu', baslik: 'Building form', metin: 'Section-by-section progress and required fields', alt: 'YangınPro building form with sections, completion and occupancy class' },
      { ad: 'madde-arama', baslik: 'Regulation article search', metin: 'BYKHY-2007 and BYY-2026 articles separately', alt: 'YangınPro article search with the BYY-2026 filter selected' },
    ],
  },
  ozellik: {
    ust: 'Features',
    baslik: 'Everything a compliance analysis needs',
    ogeler: [
      { ikon: 'shield-check', baslik: 'Rule engine', metin: 'Regulation conditions applied at building, floor and room level; institution-specific rules supported.' },
      { ikon: 'ruler', baslik: 'Floor plans & escape', metin: 'Plans over map and satellite; worst-case point and permitted limit along the walking path.' },
      { ikon: 'document', baslik: 'PDF & Excel reports', metin: 'Article-referenced reports stating the regulation used, plus a report archive.' },
      { ikon: 'gauge', baslik: 'Quick calculator', metin: 'Calculate capacity and escape requirements without creating a building.' },
      { ikon: 'refresh', baslik: 'History & comparison', metin: 'Every analysis is kept; compare two analyses side by side.' },
      { ikon: 'building', baslik: '3D building view', metin: 'Preview floors and rooms in 3D to catch data errors early.' },
    ],
  },
  guven: {
    ust: 'Security & privacy',
    baslik: 'The assurance public institutions expect',
    giris: 'Building and owner data is sensitive. YangınPro records who sees it and what changes.',
    ogeler: [
      { baslik: 'Self-hosted option', metin: 'A licensed installation that runs inside your own infrastructure.' },
      { baslik: 'Role & region permissions', metin: 'System, institution and user roles; province, district and neighbourhood access.' },
      { baslik: 'Two-factor authentication', metin: 'Authenticator apps and recovery codes.' },
      { baslik: 'Audit trail', metin: 'Who changed what and when, on every record.' },
    ],
  },
  sss: {
    ust: 'FAQ',
    baslik: 'Frequently asked questions',
    maddeler: [
      { soru: 'Which regulation does YangınPro analyse against?', cevap: 'The Regulation on Fire Protection of Buildings in force today (BYKHY-2007). Every report clearly states the regulation used as its basis.' },
      { soru: 'Is the new Building Fire Regulation (BYY-2026) supported?', cevap: 'Yes. The BYY-2026 rule set and article texts are ready in YangınPro. Until the regulation enters into force on 1/1/2028, an analysis under BYY is a preliminary assessment.' },
      { soru: 'Can I analyse the same building under both regulations?', cevap: 'Yes. Rule sets are separate and each analysis stores which regulation it used; you get two separate reports for the same building.' },
      { soru: 'Cloud or on our own servers?', cevap: 'Both. Use it as SaaS right away, or have a licensed installation on your own servers so data never leaves your institution.' },
      { soru: 'Does the report replace an official compliance certificate?', cevap: 'No. YangınPro is a decision-support tool that makes assessments faster and consistent; the official decision rests with the authority and the designer.' },
      { soru: 'How do I get a demo?', cevap: 'Fill in the demo request form; our team will contact you to plan a walkthrough for your needs.' },
    ],
  },
  kapanis: {
    baslik: 'Assess your buildings against today’s regulation and prepare for tomorrow’s',
    metin: 'See YangınPro on your own sample building in a tailored walkthrough.',
  },
  ekranlar: {
    panel: 'YangınPro dashboard: total buildings, detailed analyses, average compliance, monthly trend and most common deficiencies',
    analiz: 'YangınPro analysis result with the BYKHY-2007 assessment basis tag, total recommendations, compliance rate and calculation results',
  },
};

export const METIN: Record<Locale, Metin> = { tr, en };
