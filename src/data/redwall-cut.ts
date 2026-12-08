// Redwall Cut — ürün kartı ve tanıtım sayfasının içeriği (TR/EN).
// Asıl içerik CMS'tedir: /admin → Ürünler → Redwall Cut → "Tanıtım (landing) sayfası".
// Bu dosya (1) migration ve seed ile CMS'e yazılır, (2) CMS boşsa yedek olarak gösterilir.
// Kaynak: bağımsız tanıtım sayfası (redwall-cut-landing, 2026-11-28, müşteri dili). Her cümle programın
// bugün yaptığı bir şeyi anlatır; ölçüm ölçüldüğü koşulla yazılır. Fiyat, müşteri yorumu ve referans yoktur.

import type { Locale } from '@/lib/locales';

export const REDWALL_CUT_SLUG = 'redwall-cut';
export const REDWALL_CUT_LOGO = '/images/redwall-cut/logo.svg';

type L = Record<Locale, string>;
const l = (tr: string, en: string): L => ({ tr, en });

/** Liste kartı + CMS kaydı. */
export const REDWALL_CUT_KART = {
  slug: REDWALL_CUT_SLUG,
  ad: 'Redwall Cut',
  sira: 3,
  slogan: l('Çekimden teslime, müziğe kurgulu klip', 'From shoot to hand-over: a clip cut to music'),
  aciklama: l(
    'Otel ve su sporları fotoğrafçıları için: çekimden çıkan videoların en güzel anlarını bulur, müziğe göre klip yapar ve en iyi fotoğrafları ayırır. Her şey bilgisayarınızda yapılır; siz yalnızca bakıp onaylarsınız.',
    'For hotel and water-sports photographers: it finds the best moments in the footage, cuts a clip to music and picks out the best photos. Everything happens on your computer; you just look and approve.',
  ),
};

// ── Landing: CMS'teki `product.landing` alanıyla aynı biçim ───────────────────

export type BolumTuru =
  | 'olcum' | 'karsilastirma' | 'adimlar' | 'ozellikler' | 'teslim' | 'kartlar'
  | 'paketler' | 'platformlar' | 'gizlilik' | 'sorular' | 'kapanis' | 'sure';

/** T = L: CMS'ten `locale: 'all'` ile gelen/yazılan biçim. T = string: tek dile indirgenmiş biçim. */
export interface Landing<T = L> {
  durum?: T | null;
  baslik?: T | null;
  giris?: T | null;
  cta?: T | null;
  sureHedef?: number | null;
  sureEnAz?: number | null;
  sureEnCok?: number | null;
  bolumler?: Array<{
    id?: string | null;
    tur: BolumTuru;
    baslik?: T | null;
    giris?: T | null;
    not?: T | null;
    maddeler?: Array<{ id?: string | null; ad?: T | null; etiket?: T | null; metin?: T | null }> | null;
  }> | null;
  paketSatirlari?: Array<{
    id?: string | null;
    ozellik?: T | null;
    deneme?: T | null;
    starter?: T | null;
    studio?: T | null;
  }> | null;
}

/**
 * { tr, en } yapraklarını tek dile indirir; seçilen dil boşsa Türkçeye düşer.
 * Hem sayfa (CMS verisini göstermek) hem migration (dil dil yazmak) bunu kullanır.
 */
export function yerellestir<T>(deger: T, locale: Locale): unknown {
  if (Array.isArray(deger)) return deger.map((d) => yerellestir(d, locale));
  if (deger && typeof deger === 'object') {
    const o = deger as Record<string, unknown>;
    const anahtarlar = Object.keys(o);
    if (anahtarlar.length > 0 && anahtarlar.every((k) => k === 'tr' || k === 'en')) {
      return o[locale] || o.tr || '';
    }
    return Object.fromEntries(anahtarlar.map((k) => [k, yerellestir(o[k], locale)]));
  }
  return deger;
}

/** Paket tablosu hücresi: "var"/"yok" (ya da yes/no) işarete döner, başka her şey metin kalır. */
export function paketHucresi(deger: string | null | undefined): boolean | string {
  const d = (deger ?? '').trim().toLocaleLowerCase('tr');
  if (['var', 'evet', 'yes', 'included', '✓'].includes(d)) return true;
  if (['', 'yok', 'hayır', 'no', 'not included', '-', '–'].includes(d)) return false;
  return (deger ?? '').trim();
}

const STUDIO = l('Studio', 'Studio');
const VAR = l('var', 'yes');
const YOK = l('yok', 'no');

export const REDWALL_CUT_LANDING: Landing = {
  durum: l('14 gün ücretsiz deneme', '14-day free trial'),
  baslik: l('Kartı takın. Klibi müzik kessin.', 'Insert the card. Let the music cut the clip.'),
  giris: l(
    'Redwall Cut, çekimden çıkan videoların en güzel anlarını bulur, müziğe göre klip yapar ve en iyi fotoğrafları ayırır. Siz yalnızca bakıp onaylarsınız; misafir daha yanınızdayken her şey hazır olur.',
    'Redwall Cut finds the best moments in your footage, cuts a clip to music and picks out the best photos. You just look and approve; everything is ready while the guest is still with you.',
  ),
  cta: l('Teklif isteyin', 'Request a quote'),
  sureHedef: null,
  sureEnAz: null,
  sureEnCok: null,
  bolumler: [
    {
      tur: 'olcum',
      baslik: l('Gerçek bir çekimle denedik', 'We tried it with a real shoot'),
      giris: l(
        '3,5 dakikalık bir dron çekimi, M1 Pro işlemcili bir MacBook Pro’da 2 dakika 7 saniyede teslime hazır oldu. Çekim uzadıkça süre de uzar.',
        'A 3.5-minute drone shoot was ready to hand over in 2 minutes 7 seconds on a MacBook Pro with an M1 Pro chip. Longer footage takes longer.',
      ),
      not: l(
        'Windows bilgisayarlarda da süre buna yakındır; kesin süre bilgisayarın gücüne göre değişir.',
        'On Windows computers the time is close to this; the exact time depends on how powerful the computer is.',
      ),
      maddeler: [
        { ad: l('3,5 dk', '3.5 min'), metin: l('dron çekimi', 'of drone footage') },
        { ad: l('2 dk 7 sn', '2 min 7 s'), metin: l('MacBook Pro’da (M1 Pro) teslime hazır', 'until ready, on a MacBook Pro (M1 Pro)') },
        { ad: l('60 sn', '60 s'), metin: l('klip, dikey kopyası ve 15 saniyelik kısa sürümü', 'clip, plus its vertical copy and a 15-second short') },
        { ad: l('10', '10'), metin: l('fotoğraf', 'photos') },
      ],
    },
    {
      tur: 'karsilastirma',
      baslik: l('Elle kurgu saatler alır. Misafir beklemez.', 'Editing by hand takes hours. Guests don’t wait.'),
      maddeler: [
        {
          ad: l('Çekim biter, videolar bilgisayara aktarılır, kurgu programı açılır.', 'The shoot ends, the videos are copied over and the editing software is opened.'),
          metin: l('Kartı takarsınız, misafirin adını yazarsınız.', 'You insert the card and type the guest’s name.'),
        },
        {
          ad: l('Sahneler tek tek izlenir, kesilir, müziğe oturtulur.', 'Scenes are watched one by one, trimmed and fitted to the music.'),
          metin: l('Program en güzel anları bulur ve müziğin vuruşuna göre kurgular.', 'The app finds the best moments and cuts them to the beat of the music.'),
        },
        {
          ad: l('Herkesin gözünün açık olduğu kare elle aranır.', 'You hunt by hand for the frame where everyone’s eyes are open.'),
          metin: l('Misafirin kameraya baktığı, güldüğü, gözlerinin açık olduğu net kareleri fotoğraf yapar.', 'It turns sharp frames where the guest looks at the camera, smiles and has their eyes open into photos.'),
        },
        {
          ad: l('Misafir o sırada otele dönmüş, belki ülkesine uçmuştur.', 'By then the guest is back at the hotel, maybe already flying home.'),
          metin: l('Siz bakıp onaylarsınız. Misafir klibi telefonuna alıp gider.', 'You look and approve. The guest leaves with the clip on their phone.'),
        },
      ],
    },
    {
      tur: 'adimlar',
      baslik: l('Dört ekran, tek akış', 'Four screens, one flow'),
      giris: l(
        'Aşağıdaki kayıtlar programın kendi ekranından alındı. Örnek iş çizim sahnelerle hazırlandı; bekleme süresi hızlandırılarak gösteriliyor.',
        'These recordings are taken from the app’s own screen (shown in Turkish). The sample job uses drawn scenes, and the waiting time is sped up.',
      ),
      maddeler: [
        {
          etiket: l('Giriş', 'Input'),
          ad: l('Kartı takın, adı yazın', 'Insert the card, type the name'),
          metin: l(
            'Kameranın ya da dronun kartını takınca program yeni çekimi tanır ve sorar. Tek tıkla son çekimin videoları listeye gelir.\nMisafirin adını yazın, klibin kaç saniye olacağını seçin. Müziği kendi parçalarınızın arasından program seçer; beğenmezseniz başkasını istersiniz.',
            'When you insert the camera or drone card, the app spots the new shoot and asks. One click adds the latest shoot’s videos to the list.\nType the guest’s name and pick how long the clip should be. The app picks the music from your own tracks; if you don’t like it, ask for another.',
          ),
        },
        {
          etiket: l('İşleme', 'Processing'),
          ad: l('Program çalışırken siz misafirle ilgilenin', 'Look after the guest while the app works'),
          metin: l(
            'Program videoları baştan sona izler, en net ve en hareketli anları seçer, klibi müziğe göre kurar. Aynı anda fotoğraf olacak kareleri de arar.\nEkranda geçen süreyi görürsünüz. Yüzler çok uzakta kalmışsa program bunu daha klip bitmeden söyler: misafir hâlâ oradayken yakından bir çekim daha yaparsınız.',
            'The app watches the videos from start to finish, picks the sharpest and liveliest moments and builds the clip to the music. At the same time it looks for frames to turn into photos.\nYou see the elapsed time on screen. If faces were too far away, the app tells you before the clip is done, so you can take a closer shot while the guest is still there.',
          ),
        },
        {
          etiket: l('Onay', 'Approval'),
          ad: l('Son söz sizde', 'You have the final say'),
          metin: l(
            'Klibi izler, fotoğraflara bakarsınız. İstemediğiniz fotoğrafı tek tuşla çıkarırsınız; yerine aynı çekimden bir başkasını isteyebilirsiniz.\nMüzik hoşunuza gitmediyse "Başka parça" dersiniz, klip yeni müziğe göre yeniden kurulur. Onaylamadığınız hiçbir şey misafire gitmez.',
            'You watch the clip and look through the photos. Remove a photo you don’t want with one key, or ask for another one from the same shoot.\nIf you don’t like the music, choose "Another track" and the clip is rebuilt to the new song. Nothing you haven’t approved goes to the guest.',
          ),
        },
        {
          etiket: l('Teslim', 'Delivery'),
          ad: l('Klasör hazır, misafir karşınızda', 'The folder is ready, the guest is right there'),
          metin: l(
            'Onayladıklarınız misafirin adını taşıyan klasöre yazılır. Ekrandaki kodu misafir telefonuyla okutur, klip ve fotoğraflar telefonuna iner. İsterseniz USB belleğe kopyalarsınız.\nSatıştan önce göstermek isterseniz üzerinde "önizleme" yazan kopyayı paylaşırsınız; satın alınınca temiz dosyalar aynı ekrandan verilir.',
            'What you approved is saved to a folder named after the guest. The guest scans the code on screen with their phone and the clip and photos download to it. You can also copy them to a USB stick.\nTo show the result before the sale, share the copy marked "preview"; once they buy, the clean files are handed over from the same screen.',
          ),
        },
      ],
    },
    {
      tur: 'ozellikler',
      baslik: l('Program sizin yerinize neler yapıyor', 'What the app does for you'),
      maddeler: [
        { etiket: l('Klip', 'Clip'), ad: l('Müziğe oturan kurgu', 'An edit that sits on the music'), metin: l('Sahneler müziğin vuruşunda değişir; klip, elle kurgulanmış gibi durur.', 'Scenes change on the beat of the music; the clip looks hand-edited.') },
        { etiket: l('Klip', 'Clip'), ad: l('Sahneler arası geçişi siz seçin', 'You choose the transition'), metin: l('Kesme, yumuşak, savurma ve yakınlaşma. Hangisini seçerseniz seçin görüntü yine müziğin vuruşunda değişir.', 'Cut, soft, swipe or zoom. Whichever you choose, the picture still changes on the beat.') },
        { etiket: l('Klip', 'Clip'), ad: l('Yatay ve dikey', 'Horizontal and vertical'), metin: l('Aynı klibin televizyon için yatay, telefon ve sosyal medya için dikey hâli birlikte çıkar.', 'You get the same clip horizontal for TV and vertical for phones and social media.') },
        { etiket: l('Klip', 'Clip'), ad: l('Dikeyde misafir ortada', 'The guest stays centred in vertical'), metin: l('Dikey klipte program misafiri izler. Yüzü görünmüyorsa gövdesini, o da olmuyorsa bindiği aracı takip eder.', 'In the vertical clip the app follows the guest: their face, or their body if the face isn’t visible, or else the vehicle they are riding.') },
        { etiket: l('Klip', 'Clip'), ad: l('Soluk çekim canlanır', 'Flat footage comes alive'), metin: l('DJI dronların soluk görünen çekimini tek tuşla canlı renklere çevirir.', 'Turns the flat-looking footage of DJI drones into vivid colour with one key.') },
        { etiket: l('Klip', 'Clip'), ad: l('Sallanan görüntü yumuşar', 'Shaky footage is smoothed'), metin: l('Elde çekilmiş, titreyen sahneleri yumuşatır; eğik duran ufku düzeltir.', 'Smooths shaky hand-held scenes and straightens a tilted horizon.') },
        { etiket: l('Klip', 'Clip'), ad: l('Açılış ve kapanış', 'Opening and closing'), metin: l('Klip, misafirin adı ve otelinizin logosuyla açılır, sizin yazdığınız kapanışla biter.', 'The clip opens with the guest’s name and your hotel’s logo and ends with your own closing line.') },
        { etiket: l('Klip', 'Clip'), ad: l('Kendi introlarınız', 'Your own intros'), metin: l('Otelinizin intro görsellerini ve videolarını bir kez eklersiniz, her klipte birini seçersiniz. Misafirin adı görüntünün en sakin yerine kendiliğinden yerleşir.', 'Add your hotel’s intro images and videos once and pick one for each clip. The guest’s name settles into the calmest part of the picture on its own.') },
        { etiket: l('Klip', 'Clip'), ad: l('Sosyal medyaya hazır', 'Ready for social media'), metin: l('Instagram Reels, Instagram gönderisi ve X için ayrı klipler çıkar; her biri o platformun ölçüsünde ve süre sınırında.', 'Separate clips for Instagram Reels, Instagram posts and X, each in that platform’s size and within its time limit.') },
        { etiket: l('Klip', 'Clip'), ad: l('60 kareye kadar akıcı', 'Smooth, up to 60 fps'), metin: l('Çekimin çoğu saniyede 60 kareyse klip de 60 kare çıkar; hızlı hareket akıcı kalır.', 'If most of the footage is 60 frames per second, so is the clip; fast action stays smooth.') },
        { etiket: l('Fotoğraf', 'Photos'), ad: l('En iyi kareler', 'The best frames'), metin: l('Program videonun içinden misafirin kameraya baktığı, güldüğü, gözlerinin açık olduğu net kareleri seçer.', 'From the video, the app picks sharp frames where the guest looks at the camera, smiles and has their eyes open.') },
        { etiket: l('Fotoğraf', 'Photos'), ad: l('Beğenmediyseniz bir başkası', 'Don’t like it? Get another'), metin: l('İstemediğiniz fotoğrafın yerine aynı çekimden sıradaki en iyi kare gelir.', 'A photo you don’t want is replaced by the next best frame from the same shoot.') },
        { etiket: l('Fotoğraf', 'Photos'), ad: l('Kolaj ve albüm', 'Collage and album'), metin: l('En iyi dört fotoğraftan logolu bir kolaj ve bütün fotoğraflardan bir dijital albüm hazırlanır.', 'A logo collage from the best four photos and a digital album from all of them.') },
        { etiket: l('Fotoğraf', 'Photos'), ad: l('Baskıya hazır', 'Ready to print'), metin: l('15×21 ve 20×30 baskı için kopyalar ayrıca çıkar; yüzler kenarda kalmaz.', 'Separate copies for 15×21 and 20×30 cm prints; faces are not cut off at the edge.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Günün çekimleri kendiliğinden ayrılır', 'The day’s shoots sort themselves'), metin: l('Kartta birkaç misafirin videosu varsa program aralarındaki boşluğa bakıp çekimlere ayırır; her misafirin klibi ve klasörü ayrı çıkar.', 'If the card holds several guests’ videos, the app splits them into shoots by the gaps between them; each guest gets their own clip and folder.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Sıradaki misafir beklemez', 'The next guest doesn’t wait'), metin: l('Bir çekim hazırlanırken sıradaki misafirin videolarını eklersiniz; sırası gelince kendiliğinden başlar.', 'While one shoot is being prepared you add the next guest’s videos; it starts on its own when its turn comes.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Yarım kalan iş kaybolmaz', 'Unfinished work isn’t lost'), metin: l('Program kapansa ya da elektrik kesilse de onay bekleyen işler açılışta geri gelir.', 'Even if the app closes or the power goes out, jobs waiting for approval come back when it reopens.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Yedek', 'Backup'), metin: l('Teslim ettikleriniz isterseniz ikinci bir diske de yedeklenir.', 'What you deliver can also be backed up to a second disk.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Dört dil', 'Four languages'), metin: l('Program Türkçe, İngilizce, Almanca ve Rusça kullanılır.', 'The app can be used in Turkish, English, German and Russian.') },
        { etiket: l('İşinizi kolaylaştıranlar', 'Making your day easier'), ad: l('Açık ve koyu görünüm', 'Light and dark mode'), metin: l('Güneşli tezgâhta açık, loş stüdyoda koyu ekran.', 'A light screen at a sunny desk, a dark one in a dim studio.') },
      ],
    },
    {
      tur: 'teslim',
      baslik: l('Misafirin klasöründe ne var', 'What’s in the guest’s folder'),
      giris: l('Her misafirin kendi klasörü olur. İçine yalnızca onayladıklarınız girer.', 'Every guest gets their own folder. Only what you approved goes in.'),
      not: l('teslim/Yılmaz Ailesi/2026-11-26/', 'teslim/Yılmaz Ailesi/2026-11-26/'),
      maddeler: [
        { ad: l('klip.mp4', 'klip.mp4'), metin: l('Açılışı, en güzel anları ve müziğiyle asıl klip.', 'The main clip, with its opening, best moments and music.') },
        { ad: l('klip_dikey.mp4', 'klip_dikey.mp4'), metin: l('Aynı klibin dikey hâli: telefon ve sosyal medya için.', 'The same clip in vertical, for phones and social media.'), etiket: STUDIO },
        { ad: l('klip_15sn.mp4', 'klip_15sn.mp4'), metin: l('Hikâye paylaşımı için 15 saniyelik kısa sürüm (isteğe bağlı).', 'A 15-second short for stories (optional).') },
        { ad: l('klip_whatsapp.mp4', 'klip_whatsapp.mp4'), metin: l('WhatsApp’tan gönderilebilecek küçük kopya.', 'A small copy that can be sent on WhatsApp.') },
        { ad: l('instagram_reels.mp4', 'instagram_reels.mp4'), metin: l('Reels için dikey klip; Instagram gönderisi ve X için olanlar da aynı klasöre gelir (isteğe bağlı).', 'A vertical clip for Reels; the ones for Instagram posts and X land in the same folder (optional).') },
        { ad: l('fotograflar/', 'fotograflar/'), metin: l('Onayladığınız fotoğraflar.', 'The photos you approved.') },
        { ad: l('kolaj.jpg', 'kolaj.jpg'), metin: l('En iyi dört fotoğraf, otel logosu ve misafirin adıyla.', 'The best four photos with the hotel logo and the guest’s name.') },
        { ad: l('album.pdf', 'album.pdf'), metin: l('Kapaklı dijital albüm.', 'A digital album with a cover.') },
        { ad: l('baski/15x21/', 'baski/15x21/'), metin: l('Baskıya hazır kopyalar (isteğe bağlı).', 'Print-ready copies (optional).') },
        { ad: l('boomerang.mp4', 'boomerang.mp4'), metin: l('En güzel anın ileri geri oynayan kısa hâli.', 'A short back-and-forth loop of the best moment.') },
      ],
    },
    {
      tur: 'kartlar',
      baslik: l('Misafire nasıl verilir', 'How the guest gets it'),
      maddeler: [
        { ad: l('Telefona', 'To their phone'), metin: l('Misafir ekrandaki kodu telefonuyla okutur; klip ve fotoğraflar telefonuna iner. İnternet gerekmez, telefonun bilgisayarla aynı Wi-Fi’da olması yeter.', 'The guest scans the code on screen; the clip and photos download to their phone. No internet needed, the phone just has to be on the same Wi-Fi as the computer.'), etiket: STUDIO },
        { ad: l('USB belleğe', 'To a USB stick'), metin: l('Klasör, takılı belleğe misafirin adıyla kopyalanır.', 'The folder is copied to the inserted stick under the guest’s name.') },
        { ad: l('Satıştan önce önizleme', 'Preview before the sale'), metin: l('Misafir sonucu, üzerinde "önizleme" yazan kopyayla görür. Satın alınınca temiz dosyalar verilir.', 'The guest sees the result as a copy marked "preview". Once they buy, they get the clean files.') },
      ],
    },
    {
      tur: 'paketler',
      baslik: l('Önce deneyin, sonra paketi seçin', 'Try it first, then choose a plan'),
      giris: l(
        'Programı indirin, 14 gün boyunca bütün özellikleriyle ücretsiz deneyin; hangi paketin size uyduğunu kendi çekimlerinizle görürsünüz. Starter ve Studio paketlerinin fiyatı için teklif isteyin.',
        'Download the app and try it free for 14 days with every feature on, so you can see which plan suits you with your own shoots. For Starter and Studio pricing, request a quote.',
      ),
    },
    {
      tur: 'platformlar',
      baslik: l('Stüdyodaki bilgisayarda çalışır', 'Runs on the computer in your studio'),
      not: l(
        'Kurulum dosyası gereken her şeyi içinde getirir; ayrıca bir şey kurmanız gerekmez.',
        'The installer brings everything it needs; you don’t have to install anything else.',
      ),
      maddeler: [
        { ad: l('Windows', 'Windows'), metin: l('Kurulum dosyasını aşağıdan indirin. İşleme süresi Mac’teki ölçüme yakındır.', 'Download the installer below. Processing time is close to the Mac measurement.') },
        { ad: l('Mac', 'Mac'), metin: l('Apple işlemcili (M serisi) Mac’ler içindir; kurulum dosyasını aşağıdan indirin. Eski, Intel işlemcili Mac’lerde çalışmaz.', 'For Macs with Apple chips (M series); download the installer below. It does not run on older Intel Macs.') },
        { ad: l('Linux', 'Linux'), metin: l('Debian ve Ubuntu, Fedora ve openSUSE, Arch Linux paketleri ve her dağıtımda çalışan arşiv aşağıdadır.', 'Packages for Debian and Ubuntu, Fedora and openSUSE, and Arch Linux, plus an archive that runs on any distribution, are below.') },
      ],
    },
    {
      tur: 'gizlilik',
      baslik: l('Görüntüler bilgisayarınızdan çıkmaz', 'Footage never leaves your computer'),
      giris: l(
        'Misafirin videosu ve yüzü ona aittir. Redwall Cut her şeyi sizin bilgisayarınızda yapar; videolar hiçbir yere yüklenmez.',
        'A guest’s video and face belong to them. Redwall Cut does everything on your computer; videos are not uploaded anywhere.',
      ),
      not: l(
        'Misafirden çekim ve paylaşım için izin almak işletmenin sorumluluğundadır.',
        'Getting the guest’s permission to film and share is the business’s responsibility.',
      ),
      maddeler: [
        { ad: l('İnternet gerekmez', 'No internet needed'), metin: l('Klip ve fotoğraflar bilgisayarınızda hazırlanır. Telefona teslim de internetsiz, kendi Wi-Fi’ınız üzerinden olur.', 'The clip and photos are prepared on your computer. Delivery to the phone also works without internet, over your own Wi-Fi.') },
        { ad: l('Yabancı yüzler', 'Strangers’ faces'), metin: l('Arka planda kalan, misafirle ilgisi olmayan yüzleri isterseniz bulanıklaştırırsınız.', 'You can blur faces in the background that have nothing to do with the guest.') },
        { ad: l('Ne kadar saklanacağını siz belirlersiniz', 'You decide how long it is kept'), metin: l('Teslim ettiğiniz işlerin bilgisayarda kaç gün duracağını ayarlarsınız; süresi dolanları program size hatırlatır.', 'You set how many days delivered jobs stay on the computer; the app reminds you when they expire.') },
        { ad: l('Onaysız hiçbir şey gitmez', 'Nothing goes out unapproved'), metin: l('Misafire yalnızca sizin baktığınız ve onayladığınız klip ve fotoğraflar verilir.', 'The guest only gets the clip and photos you have looked at and approved.') },
      ],
    },
    {
      tur: 'sorular',
      baslik: l('Sık sorulanlar', 'Frequently asked questions'),
      maddeler: [
        {
          ad: l('Ne kadar sürüyor?', 'How long does it take?'),
          metin: l(
            'Gerçek bir dron çekimiyle denedik: 3,5 dakikalık çekimden 60 saniyelik klip, dikey kopyası, 15 saniyelik kısa sürümü ve 10 fotoğraf, M1 Pro işlemcili bir MacBook Pro’da 2 dakika 7 saniyede çıktı. Çekim uzadıkça süre de uzar. Windows bilgisayarlarda da süre buna yakındır; kendi bilgisayarınızdaki süreyi deneme sırasında görürsünüz.',
            'We tried it with a real drone shoot: from 3.5 minutes of footage, a 60-second clip, its vertical copy, a 15-second short and 10 photos were ready in 2 minutes 7 seconds on a MacBook Pro with an M1 Pro chip. Longer footage takes longer. On Windows computers the time is close to this; you will see the time on your own computer during the trial.',
          ),
        },
        {
          ad: l('Nasıl satın alırım?', 'How do I buy it?'),
          metin: l(
            'Bu sayfadaki "Teklif isteyin" düğmesiyle bize yazın; işletmenize uygun paketin fiyatını iletelim. Satın alınca size bir lisans anahtarı verilir; anahtarı programa girdiğinizde "Deneme" yazısı kalkar.',
            'Write to us with the "Request a quote" button on this page and we will send you the price of the plan that suits your business. When you buy, you get a licence key; once you enter it in the app, the "Trial" mark disappears.',
          ),
        },
        {
          ad: l('Nasıl denerim?', 'How do I try it?'),
          metin: l(
            'Kurulum dosyasını bu sayfadaki "Platformlar" bölümünden indirin. Program 14 gün boyunca bütün özellikleriyle açılır; bu sürede klip ve fotoğrafların üzerinde "Deneme" yazısı olur.',
            'Download the installer from the "Platforms" section on this page. The app runs with every feature for 14 days; during that time the clip and photos carry a "Trial" mark.',
          ),
        },
        {
          ad: l('İnternet gerekiyor mu?', 'Do I need internet?'),
          metin: l(
            'Klip ve fotoğrafların hazırlanması için hayır; her şey bilgisayarınızda yapılır. Telefona teslim de internetsiz çalışır, yeter ki misafirin telefonu bilgisayarla aynı Wi-Fi’da olsun.',
            'Not to prepare the clip and photos; everything happens on your computer. Delivery to the phone also works without internet, as long as the guest’s phone is on the same Wi-Fi as the computer.',
          ),
        },
        {
          ad: l('Müzikler programla mı geliyor?', 'Does the app come with music?'),
          metin: l(
            'Hayır. Kullanma hakkına sahip olduğunuz kendi parçalarınızı bir kez programa eklersiniz; program her klip için aralarından seçer. Parçaların kullanım hakkı sizin sorumluluğunuzdadır.',
            'No. You add your own tracks that you have the right to use, once; the app picks from them for each clip. The rights to the tracks are your responsibility.',
          ),
        },
        {
          ad: l('Programın seçtiğini beğenmezsem?', 'What if I don’t like what the app picked?'),
          metin: l(
            'Onay ekranında fotoğrafı çıkarır ya da yerine başkasını istersiniz; müziği değiştirirsiniz. Daha ince çalışmak isterseniz kurguyu kendi kurgu programınızda açıp elle devam edebilirsiniz.',
            'On the approval screen you remove a photo or ask for another, and change the music. For finer work you can open the edit in your own editing software and continue by hand.',
          ),
        },
        {
          ad: l('Teknedeki görevli de karede çıkar mı?', 'Will the boat crew show up in the photos too?'),
          metin: l(
            'Çıkabilir. Program görevliyi misafirden ayıramaz. Onay ekranında o fotoğrafı tek tuşla çıkarırsınız.',
            'They can. The app cannot tell crew from guests. You remove that photo with one key on the approval screen.',
          ),
        },
        {
          ad: l('Çok uzaktan çektim, fotoğraf çıkar mı?', 'I filmed from far away. Will I get photos?'),
          metin: l(
            'Misafir karede çok küçük kalıyorsa yüz fotoğrafı çıkmaz. Program bunu erkenden söyler; misafir yanınızdayken yakından bir çekim daha yapmanız yeterlidir.',
            'If the guest is too small in the frame, you won’t get face photos. The app tells you early, so you can take a closer shot while the guest is still with you.',
          ),
        },
        {
          ad: l('Dronum soluk renkli çekiyor, ne olacak?', 'My drone footage looks flat. What then?'),
          metin: l(
            'DJI dronların soluk görünen çekimini program tek tuşla canlı renklere çevirir. Bu seçenek açıkken klibin hazırlanması daha uzun sürer.',
            'The app turns the flat-looking footage of DJI drones into vivid colour with one key. With this option on, the clip takes longer to prepare.',
          ),
        },
        {
          ad: l('Program kendini güncelliyor mu?', 'Does the app update itself?'),
          metin: l(
            'Yeni sürüm çıkınca program haber verir ve tek tuşla indirir; inen dosyanın gerçekten Redwall’dan geldiğini de denetler. Windows’ta kendisi kurup yeniden açılır. Bir çekim hazırlanırken güncelleme başlamaz.',
            'When a new version is out, the app tells you and downloads it with one key; it also checks that the file really comes from Redwall. On Windows it installs the update and restarts itself. An update never starts while a shoot is being prepared.',
          ),
        },
        {
          ad: l('Kurulumda uyarı çıkarsa?', 'What if I see a warning during installation?'),
          metin: l(
            'Kurulum dosyalarının resmî imzası henüz yok. Bu yüzden Windows ve Mac ilk açılışta "tanınmayan yayıncı" gibi bir uyarı gösterebilir. Bu beklenen bir durumdur.',
            'The installers are not officially signed yet, so Windows and Mac may show a warning such as "unknown publisher" the first time. This is expected.',
          ),
        },
      ],
    },
    {
      tur: 'kapanis',
      baslik: l('Kendi çekiminizle deneyin, beğenirseniz teklif isteyin.', 'Try it with your own footage; if you like it, request a quote.'),
      giris: l(
        'Programı bu sayfadan indirip 14 gün boyunca bütün özellikleriyle, ücretsiz deneyebilirsiniz. Fiyat ve paketler için bize yazın.',
        'You can download the app from this page and try it with every feature for 14 days, free of charge. Write to us for pricing and plans.',
      ),
    },
  ],
  paketSatirlari: [
    { ozellik: l('Klip ve fotoğrafların üzerinde', 'Text on the clip and photos'), deneme: l('"Deneme" yazısı', '"Trial" mark'), starter: l('Yazı yok', 'None'), studio: l('Yazı yok', 'None') },
    { ozellik: l('Müziğe kurgulu klip, fotoğraflar, kolaj, albüm, baskı kopyaları, USB’ye teslim', 'Clip cut to music, photos, collage, album, print copies, USB delivery'), deneme: VAR, starter: VAR, studio: VAR },
    { ozellik: l('Dikey klip', 'Vertical clip'), deneme: VAR, starter: YOK, studio: VAR },
    { ozellik: l('Kod okutarak telefona teslim', 'Delivery to the phone by scanning a code'), deneme: VAR, starter: YOK, studio: VAR },
    { ozellik: l('Dört dil', 'Four languages'), deneme: VAR, starter: YOK, studio: VAR },
    { ozellik: l('Temalar (balayı, aile, doğum günü gibi)', 'Themes (honeymoon, family, birthday and more)'), deneme: l('Hepsi', 'All'), starter: l('Hazır temalar', 'Built-in themes'), studio: l('Hepsi ve otelinize özel temalar', 'All, plus themes made for your hotel') },
  ],
};

/** "Dört ekran" adımlarının sırasıyla ekran kayıtları (public/images/redwall-cut/ekran/<ad>-light|dark.mp4/.jpg). */
const EKRAN_ADLARI = ['giris', 'isleme', 'onay', 'teslim'] as const;
const EKRAN_ACIKLAMALARI: Record<Locale, string[]> = {
  tr: [
    'Giriş ekranı: üç video eklenir, misafir adı yazılır, biçim seçilir',
    'İşleme ekranı: geçen süre ve aşamaların ilerleme çubukları',
    'Onay ekranı: fotoğraflar gezilir, biri teslimden çıkarılır',
    'Teslim ekranı: işleme süresi özeti ve misafirin okutacağı kod',
  ],
  en: [
    'Input screen: three videos are added, the guest name is typed, the format is chosen',
    'Processing screen: elapsed time and progress bars for each stage',
    'Approval screen: browsing the photos and removing one from the delivery',
    'Delivery screen: processing time summary and the code the guest scans',
  ],
};

/** CMS'ten yönetilmeyen kısa arayüz yazıları (bölüm üst etiketleri, tablo başlıkları, erişilebilirlik metinleri). */
export const REDWALL_CUT_ARAYUZ = {
  tr: {
    anaSayfa: 'Ana Sayfa',
    yazilim: 'Yazılım',
    ustHero: 'Yazılım ürünü',
    izleyin: 'Programı izleyin',
    iletisim: 'İletişim',
    bugun: 'Bugün',
    cutIle: 'Redwall Cut ile',
    ozellik: 'Özellik',
    var: 'Var',
    yok: 'Yok',
    paket: { deneme: 'Deneme', denemeAlt: '14 gün, ücretsiz' },
    surum: (s: string) => `Güncel kararlı sürüm: ${s}`,
    indirme: {
      baslik: 'Kurulum dosyasını indirin',
      indir: (platform: string, surum: string) => `${platform} için indir · ${surum}`,
      digerleri: 'Diğer platformlar',
      hepsi: 'Bilgisayarınıza uygun olanı seçin',
      macNotu: 'Apple işlemcili (M serisi) Mac’ler içindir; Intel işlemcili Mac’lerde çalışmaz.',
      platform: { windows: 'Windows', macos: 'macOS', linux: 'Linux' },
      bicim: { tar: '.tar.gz', deb: '.deb (Debian, Ubuntu)', rpm: '.rpm (Fedora, openSUSE)', arch: 'Arch Linux' },
    },
    yakindan: {
      ust: 'Yakından',
      baslik: 'Dört özelliğe yakından bakın',
      giris: 'Ekran görüntüleri programın kendi pencerelerinden alındı; örnek iş çizim sahnelerle hazırlandı.',
      gruplama: {
        ad: 'Bütün günün kartı, tek seferde',
        metin:
          'Kartta birkaç misafirin videosu varsa "Gruplara ayır" dersiniz. Program, iki video arasında 10 dakikadan uzun boşluk gördüğü yerde yeni bir çekim başlatır; bu süreyi 5 ya da 30 dakika da yapabilirsiniz.\nÖneri yanlışsa videoyu başka çekime taşır, iki çekimi birleştirir ya da böler, her birine misafirin adını yazarsınız. Her çekim ayrı bir iş olur ve kendi teslim klasörüne gider.',
        sema: 'Şema: dokuz video, aralarındaki uzun boşluklardan üç çekime ayrılır; her çekim bir misafirin klasörü olur',
        bosluk: '10 dk’dan uzun boşluk',
        cekim: (n: number) => `Çekim ${n}`,
        goruntu: 'Gruplara ayır penceresi: videolar üç çekime ayrılmış, her çekimin yanında misafir adı yazılı',
      },
      intro: {
        ad: 'Kendi intronuz, misafirin adıyla',
        metin:
          'Otelinizin intro görsellerini ve kısa videolarını bir kez kütüphaneye eklersiniz (JPG, PNG, MP4, MOV). Her klipte birini seçersiniz; isterseniz programın hazır kartını kullanır ya da introsuz başlarsınız.\nMisafirin adı görüntünün en sakin yerine kendiliğinden yerleşir; beğenmezseniz kutuyu sürükleyip yerini değiştirirsiniz.',
        goruntu: 'İntro penceresi: kütüphaneden bir görsel seçilmiş, misafirin adı önizlemenin üzerinde',
      },
      sosyal: {
        ad: 'Her platforma kendi ölçüsünde klip',
        metin:
          'Ayarlardan seçtiğiniz her platform için ayrı bir klip çıkar. Klip o platformun süre sınırından uzunsa sonu kesilmez; o süreye göre baştan kurgulanır.',
        sema: 'Şema: üç sosyal medya klibinin en-boy oranı, ölçüsü ve en uzun süresi',
        enCok: (sn: number) => `en çok ${sn} sn`,
        adlar: { reels: 'Reels', gonderi: 'Gönderi', x: 'X' },
      },
      fps: {
        ad: 'Çekim 60 kareyse klip de 60 kare',
        metin:
          'Klip, çekimin hızında üretilir: su sıçraması, hızlı dönüş, dron geçişi akıcı kalır. Program olmayan kareyi uydurmaz; 30 karelik çekimden 60 karelik klip yapılmaz.\nSosyal medya klipleri her zaman 30 karedir.',
        sema: 'Şema: bir saniyede 30 kare ile 60 karenin karşılaştırması ve klibin kare hızının nasıl seçildiği',
        saniye: 'Bir saniyedeki kareler',
        kurallar: [
          ['Çekimin çoğu 60 fps', 'klip 60 fps'],
          ['Çekimin çoğu 50 fps', 'klip 50 fps'],
          ['Diğer çekimler', 'klip 30 fps'],
        ],
      },
    },
    ust: {
      olcum: 'Gerçek ölçüm',
      karsilastirma: 'Neden',
      adimlar: 'Nasıl çalışır',
      ozellikler: 'Özellikler',
      teslim: 'Teslim',
      kartlar: 'Teslim',
      paketler: 'Paketler',
      platformlar: 'Platformlar',
      gizlilik: 'Gizlilik',
      sorular: 'Sorular',
      kapanis: '',
      sure: 'Süre',
    } satisfies Record<BolumTuru, string>,
  },
  en: {
    anaSayfa: 'Home',
    yazilim: 'Software',
    ustHero: 'Software product',
    izleyin: 'Watch the app',
    iletisim: 'Contact',
    bugun: 'Today',
    cutIle: 'With Redwall Cut',
    ozellik: 'Feature',
    var: 'Included',
    yok: 'Not included',
    paket: { deneme: 'Trial', denemeAlt: '14 days, free' },
    surum: (s: string) => `Latest stable version: ${s}`,
    indirme: {
      baslik: 'Download the installer',
      indir: (platform: string, surum: string) => `Download for ${platform} · ${surum}`,
      digerleri: 'Other platforms',
      hepsi: 'Pick the one for your computer',
      macNotu: 'For Macs with Apple chips (M series); it does not run on Intel Macs.',
      platform: { windows: 'Windows', macos: 'macOS', linux: 'Linux' },
      bicim: { tar: '.tar.gz', deb: '.deb (Debian, Ubuntu)', rpm: '.rpm (Fedora, openSUSE)', arch: 'Arch Linux' },
    },
    yakindan: {
      ust: 'Up close',
      baslik: 'Four features, up close',
      giris: 'The screenshots are taken from the app’s own windows (shown in Turkish); the sample job uses drawn scenes.',
      gruplama: {
        ad: 'The whole day’s card in one go',
        metin:
          'If the card holds several guests’ videos, choose "Split into groups". The app starts a new shoot wherever it sees a gap of more than 10 minutes between two videos; you can make that 5 or 30 minutes.\nIf the suggestion is wrong, move a video to another shoot, merge or split shoots, and type each guest’s name. Every shoot becomes its own job and goes to its own delivery folder.',
        sema: 'Diagram: nine videos split into three shoots at the long gaps between them; each shoot becomes a guest’s folder',
        bosluk: 'gap longer than 10 min',
        cekim: (n: number) => `Shoot ${n}`,
        goruntu: 'The grouping window: videos split into three shoots, each with a guest name next to it',
      },
      intro: {
        ad: 'Your own intro, with the guest’s name',
        metin:
          'Add your hotel’s intro images and short videos to the library once (JPG, PNG, MP4, MOV). Pick one for each clip, use the app’s built-in card, or start without an intro.\nThe guest’s name settles into the calmest part of the picture on its own; if you don’t like it, drag the box somewhere else.',
        goruntu: 'The intro window: an image picked from the library, with the guest’s name over the preview',
      },
      sosyal: {
        ad: 'A clip in each platform’s own size',
        metin:
          'You get a separate clip for every platform you pick in the settings. If the clip is longer than that platform’s limit, the end is not chopped off; it is re-edited to fit.',
        sema: 'Diagram: aspect ratio, size and maximum length of the three social media clips',
        enCok: (sn: number) => `up to ${sn} s`,
        adlar: { reels: 'Reels', gonderi: 'Post', x: 'X' },
      },
      fps: {
        ad: '60 fps footage gives a 60 fps clip',
        metin:
          'The clip is made at the speed of the footage: splashes, fast turns and drone passes stay smooth. The app does not invent frames; a 30 fps shoot never becomes a 60 fps clip.\nSocial media clips are always 30 fps.',
        sema: 'Diagram: 30 frames versus 60 frames in one second, and how the clip’s frame rate is chosen',
        saniye: 'Frames in one second',
        kurallar: [
          ['Most footage is 60 fps', '60 fps clip'],
          ['Most footage is 50 fps', '50 fps clip'],
          ['Anything else', '30 fps clip'],
        ],
      },
    },
    ust: {
      olcum: 'Real measurement',
      karsilastirma: 'Why',
      adimlar: 'How it works',
      ozellikler: 'Features',
      teslim: 'Delivery',
      kartlar: 'Delivery',
      paketler: 'Plans',
      platformlar: 'Platforms',
      gizlilik: 'Privacy',
      sorular: 'Questions',
      kapanis: '',
      sure: 'Time',
    } satisfies Record<BolumTuru, string>,
  },
};
export type RedwallCutArayuz = (typeof REDWALL_CUT_ARAYUZ)['tr'];

/** Locale'e göre ekran kaydı listesi; sayfa adımları sırayla eşler. */
export function ekranlar(locale: Locale) {
  return EKRAN_ADLARI.map((ad, i) => ({ ad, aciklama: EKRAN_ACIKLAMALARI[locale][i] }));
}
