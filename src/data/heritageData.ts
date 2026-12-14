export type TraditionCategory =
  | 'Tümü'
  | 'Tören ve Şenlik'
  | 'Sohbet ve Musiki'
  | 'Halk Oyunları'
  | 'İmece ve Hayır';

export interface TraditionItem {
  id: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  category: Exclude<TraditionCategory, 'Tümü'>;
  district: string;
  season: string;
  inventoryStatus: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  summary: string;
  paragraphs: string[];
  keyElements: { label: string; value: string }[];
  quote: string;
}

export interface CraftItem {
  id: string;
  plateNumber: string;
  title: string;
  district: string;
  recognition: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  summary: string;
  history: string;
  materials: string;
  motifs: string;
  processSteps: string[];
}

export type RecipeCategory =
  | 'Tümü'
  | 'Ana Yemek ve Keşkek'
  | 'Hamur İşi ve Çorba'
  | 'Tatlı ve Süt Ürünleri';

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
  note?: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  origin: string;
  category: Exclude<RecipeCategory, 'Tümü'>;
  prepTime: string;
  cookTime: string;
  baseServings: number;
  difficulty: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  story: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  chefTip: string;
}

export interface DistrictAtlasItem {
  id: string;
  name: string;
  regionTag: string;
  headline: string;
  description: string;
  traditions: string[];
  crafts: string[];
  flavors: string[];
  calendarNote: string;
}

export const HERO_FRAMES = [
  {
    id: 'tulutabaklar',
    title: 'Tülütabaklar Geleneği',
    caption: 'Levha 01 — Kurtuluş Günü yürüyüşünde postlara bürünmüş Tülütabaklar, Balıkesir Merkez.',
    image: '/assets/aistudio/tulutabaklar-balikesir4_482695fb.webp',
    alt: 'Balıkesir sokaklarında koyun postu ve is ile süslenmiş geleneksel Tülütabaklar yürüyüşü',
    district: 'Karesi · Altıeylül',
  },
  {
    id: 'barana',
    title: 'Dursunbey Barana Meclisi',
    caption: 'Levha 02 — Kış gecelerinde türkü, sohbet ve edep geleneğini yaşatan Barana ekibi, Dursunbey.',
    image: '/assets/aistudio/587221587_18317536840222704_4931057584261799003_n_8f2c9510.webp',
    alt: 'Geleneksel sarı ve bordo yelekli kıyafetleriyle Dursunbey Barana meclisinde töre icra eden ekip',
    district: 'Dursunbey',
  },
  {
    id: 'yagcibedir',
    title: 'Sındırgı Yağcıbedir Halısı',
    caption: 'Levha 03 — Kök boyalı lacivert ve kırmızı yün ipliklerle dokunmuş Yağcıbedir halısı, Sındırgı.',
    image: '/assets/aistudio/tkb_29_2_-_Kopya_677fe2c8.jpg',
    alt: 'Lacivert zemin üzerine kök kırmızı geometrik yıldız ve hayat ağacı motifli Yağcıbedir halısı',
    district: 'Sındırgı',
  },
];

export const TRADITIONS: TraditionItem[] = [
  {
    id: 'tulutabaklar',
    plateNumber: 'Levha 01',
    title: 'Tülütabaklar Geleneği',
    subtitle: 'Direnişin, halk mizahının ve kurtuluş hafızasının yaşayan temsili',
    category: 'Tören ve Şenlik',
    district: 'Balıkesir Merkez (Karesi & Altıeylül)',
    season: '6 Eylül Kurtuluş Günü',
    inventoryStatus: 'Ulusal SOKÜM Envanteri',
    image: '/assets/aistudio/tulutabaklar-balikesir4_482695fb.webp',
    imageAlt: 'Balıkesir Kurtuluş Günü törenlerinde koyun postları giymiş ve yüzleri islenmiş Tülütabaklar',
    imageCaption: 'Fig. 1 — Tülütabaklar, Balıkesir 6 Eylül Kurtuluş Günü kutlamaları sırasında şehir merkezinde.',
    summary:
      'Dabakhane (Tabakhane) esnafının Millî Mücadele yıllarında işgal güçlerine korku salmak ve geceleri gizli haberleşmeyi sağlamak için koyun postlarına bürünüp yüzlerini soba isiyle boyayarak ortaya çıkardığı özgün halk geleneğidir.',
    paragraphs: [
      'Kökeni debbağlık (dericilik) mesleğine dayanan Tülütabaklar, işgal dönemindeki karanlık gecelerde üzerlerine keçi ve koyun postu geçirip ellerine çan, at kuyruğu ve değnek alarak devriye gezen düşman askerlerini ürkütmüş, böylece yerli direnişe zaman ve moral kazandırmıştır.',
      'Her yıl 6 Eylül Balıkesir’in kurtuluş gününde yeniden canlandırılan bu gelenek, yalnızca tarihî bir anma değil; korkuyu cesarete, yokluğu ise ortak bir şehir hafızasına dönüştüren somut olmayan bir sahne mirasıdır.',
    ],
    keyElements: [
      { label: 'Taşıyıcı Topluluk', value: 'Balıkesir Tabakhane Esnafı ve Gençleri' },
      { label: 'Giyim ve Aksesuar', value: 'Siyah keçi/koyun postu, is boyası, çan, keçe külah, değnek' },
      { label: 'İcra Zamanı', value: 'Her yıl 6 Eylül Kurtuluş Bayramı ve şehir festivalleri' },
    ],
    quote: 'Karanlık sokaklarda çan sesiyle yankılanan bir halk tiyatrosu; direnişin deri ve postla yazılmış hafızası.',
  },
  {
    id: 'dursunbey-barana',
    plateNumber: 'Levha 02',
    title: 'Dursunbey Barana Geleneği',
    subtitle: 'Ahilik ahlakı, musiki ve kış sohbetlerinin ortak meclisi',
    category: 'Sohbet ve Musiki',
    district: 'Dursunbey',
    season: 'Kasım – Mart (Kış Ayları)',
    inventoryStatus: 'UNESCO Somut Olmayan Kültürel Miras',
    image: '/assets/aistudio/587221587_18317536840222704_4931057584261799003_n_8f2c9510.webp',
    imageAlt: 'Dursunbey Barana odasında geleneksel işlemeli kıyafetler ve başlıklarla diz çökmüş Barana üyeleri',
    imageCaption: 'Fig. 2 — Dursunbey Barana sohbet meclisinde geleneksel kıyafetler eşliğinde sergilenen töre oyunu.',
    summary:
      'Kökeni Ahilik ve Yaren teşkilatlarına uzanan Barana; Dursunbey’de erkeklerin kış gecelerinde sırayla toplanıp türkü söylediği, orta oyunları oynadığı, dayanışma ve toplumsal terbiye kurallarını yaşattığı köklü bir sohbet geleneğidir.',
    paragraphs: [
      'Barana meclisini "Barana Başı" ve yardımcısı "Çavuş" yönetir. Meclise katılan herkes yaş, meslek veya makam gözetmeksizin eşit sayılır; söz kesmemek, büyüğe hürmet etmek ve yardımlaşmak meclisin yazılı olmayan temel kaideleridir.',
      'Gece boyunca bağlama, keman ve darbuka eşliğinde Balıkesir ve Dursunbey yöresi türküleri okunur; fotoğraf karesinde de görüldüğü üzere kuşak, cepken ve işlemeli şalvarlarla çeşitli geleneksel temsiller ile "cezalı/ibretlik" halk oyunları icra edilir.',
    ],
    keyElements: [
      { label: 'Yönetim Düzeni', value: 'Barana Başı, Yiğitbaşı (Çavuş) ve Barana Yarenleri' },
      { label: 'Müzik ve Oyun', value: 'Yöresel türküler, kaşık oyunları, temsili orta oyunları' },
      { label: 'Toplumsal İşlev', value: 'Dayanışma, edep eğitimi ve yerel musikinin aktarımı' },
    ],
    quote: 'Kışın uzun gecelerini muhabbetle ısıtan, türküyle terbiye eden kadim bir Anadolu meclisi.',
  },
  {
    id: 'pamukcu-bengi',
    plateNumber: 'Levha 03',
    title: 'Pamukçu Bengi ve Yörük-Çepni Halk Oyunları',
    subtitle: 'Ege ile Marmara arasında davul-zurnanın ritmi ve renkli etekler',
    category: 'Halk Oyunları',
    district: 'Pamukçu (Altıeylül), Sındırgı, İvrindi, Kepsut',
    season: 'Düğünler, Hıdırellez ve Yayla Şenlikleri',
    inventoryStatus: 'Bölgesel Yaşayan Miras',
    image: '/assets/aistudio/k-33_61fff206.webp',
    imageAlt: 'Yeşil yayla alanında davul ve zurna eşliğinde geleneksel çizgili önlük ve işlemeli kıyafetlerle halay çeken Balıkesirli kadınlar',
    imageCaption: 'Fig. 3 — Yayla düzlüğünde davul-zurna eşliğinde geleneksel Yörük ve Çepni kıyafetleriyle kadın halk oyunu.',
    summary:
      'Balıkesir’in güney ve iç ilçelerinde yaşayan Yörük ve Çepni topluluklarının yayla şenlikleri, Hıdırellez ve düğünlerde davul-zurna eşliğinde icra ettiği oyunlar ve dokuma önlüklü yöresel giyim kültürüdür.',
    paragraphs: [
      'Pamukçu Bengisi’nde ağırbaşlı ve vakur zeybek tavrı ön plandayken, Yörük ve Çepni kadınlarının halka veya sıra düzeninde oynadığı oyunlarda ritmik ayak vuruşları ile kol tutuşları birlik duygusunu simgeler.',
      'Baş bağlama biçimleri, ince iğne oyalı yazmalar, dokuma "önlük" (peştemal) ve renkli şalvarlar; giyen kişinin köyünü, medeni hâlini ve kuşaktan kuşağa aktarılan el emeğini ilk bakışta anlatır.',
    ],
    keyElements: [
      { label: 'Çalgı Takımı', value: 'Çift davul ve kaba zurna (bazı yörelerde bağlama)' },
      { label: 'Giyim Unsurları', value: 'Dokuma peştemal, üçetek/şalvar, oya bezeli yazma' },
      { label: 'İcra Alanı', value: 'Köy meydanları, Hıdırellez çayırları, yayla şenlikleri' },
    ],
    quote: 'Zurnanın nefesi yaylaya yayıldığında, her adım toprağa ve geçmişe bırakılan bir imzadır.',
  },
  {
    id: 'deve-guresleri',
    plateNumber: 'Levha 04',
    title: 'Geleneksel Deve Güreşleri',
    subtitle: 'Körfez ve Yörük obalarının kış şenliği ve süsleme sanatı',
    category: 'Tören ve Şenlik',
    district: 'Havran, Edremit, Burhaniye, Gömeç, Ayvalık',
    season: 'Aralık – Mart (Kış Sezonu)',
    inventoryStatus: 'Ulusal Kültürel Miras',
    image: '/assets/aistudio/deve-guresi-dha-1966935_dd0b62d8.jpg',
    imageAlt: 'Süslü havut, ay-yıldızlı halı örtüler ve çanlarla donatılmış güreş develeri ve savcıları',
    imageCaption: 'Fig. 4 — Körfez kış şenliklerinde el dokuması örtüler ve ahşap havutlarla süslenmiş güreş develeri.',
    summary:
      'Özellikle Edremit Körfezi ve Kazdağları eteklerinde kış aylarında düzenlenen, Yörük göç kültüründen miras kalmış; yalnızca bir güreş değil aynı zamanda el dokuması havut örtüleri, zil ve çan ustalığının sergilendiği şenliktir.',
    paragraphs: [
      'Güreşlerden bir gün önce "Halı Gecesi" ve deve gezdirme (korteji) yapılır. Develerin sırtındaki ahşap havutlar, renkli ponponlar, kilim dokumalı yanlıklar ve el işçiliği çanlar başlı başına bir halk sanatı galerisi oluşturur.',
      'Meydanda hakem heyeti, cazgırın manileri ve davul-zurna eşliğinde yapılan karşılaşmalar, hayvanların zarar görmemesi esasıyla "urgancı" adı verilen tecrübeli bakıcıların gözetiminde centilmence sonlandırılır.',
    ],
    keyElements: [
      { label: 'Zanaat Bağlantısı', value: 'Havutçuluk, keçe ve kilim dokuma, döküm çan ustalığı' },
      { label: 'Sözlü Kültür', value: 'Cazgır manileri ve deve isimlendirme geleneği' },
      { label: 'Merkez İlçeler', value: 'Havran, Burhaniye, Gömeç, Edremit' },
    ],
    quote: 'Kış güneşinin altında çan sesleri ve kilim renkleriyle yürüyen bin yıllık Yörük hatırası.',
  },
  {
    id: 'kazan-keskegi',
    plateNumber: 'Levha 05',
    title: 'Kazan Keşkeği ve Hayır Geleneği',
    subtitle: 'Köy hayırları ve düğünlerde imeceyle pişen bereket',
    category: 'İmece ve Hayır',
    district: 'Tüm Balıkesir İlçeleri',
    season: 'İlkbahar – Sonbahar (Hayır ve Düğün Dönemi)',
    inventoryStatus: 'UNESCO Somut Olmayan Kültürel Miras',
    image: '/assets/aistudio/indir_cc2a03fa.jpg',
    imageAlt: 'Büyük bakır ve çelik kazanlardan metal kaselere kepçeyle sıcak keşkek dağıtan Balıkesirli kadınlar',
    imageCaption: 'Fig. 5 — Köy hayrında büyük kazanlarda pişen keşkeğin tepsilerle misafirlere ikram edilmesi.',
    summary:
      'Balıkesir’de köy hayırları, yağmur duaları, asker uğurlamaları ve düğünlerin vazgeçilmezi olan kazan keşkeği; buğdayın akşamdan ıslatılıp sabaha kadar odun ateşinde etle birlikte dövülerek imece ruhuyla dağıtılması geleneğidir.',
    paragraphs: [
      'Keşkeğin hazırlanışı başlı başına bir toplumsal ritüeldir. Köy kadınları ve erkekleri bir gün önceden buğdayı ayıklar; gece yakılan odun ateşinin başında nöbet tutularak büyük tahta tokmaklarla ("keşkek döveceği") et ve buğday sakız kıvamına gelene dek dövülür.',
      'Sabah duasının ardından büyük tepsilere dizilen kaseler herkese eşit şekilde pay edilir. Bu gelenek, aynı kazandan yiyen komşular arasındaki bağı pekiştiren en güçlü paylaşım kültürlerinden biridir.',
    ],
    keyElements: [
      { label: 'İmece Süreci', value: 'Buğday yıkama, gece ateşi yakma ve tokmakla dövme' },
      { label: 'Ortak Kullanım', value: 'Büyük bakır/kalaylı kazanlar, kepçeler ve köy tepsileri' },
      { label: 'Sosyal Bağlam', value: 'Köy hayırları, düğünler, Hıdırellez ve mevlitler' },
    ],
    quote: 'Bir kazanda kaynayan sadece buğdayla et değil; komşuluğun, duanın ve emeğin ortak tadıdır.',
  },
];

export const CRAFTS: CraftItem[] = [
  {
    id: 'yagcibedir-halisi',
    plateNumber: 'El Sanatı 01',
    title: 'Sındırgı Yağcıbedir Halısı',
    district: 'Sındırgı',
    recognition: 'Coğrafi İşaret Tescilli · UNESCO Aday Geleneği',
    image: '/assets/aistudio/tkb_29_2_-_Kopya_677fe2c8.jpg',
    imageAlt: 'Lacivert ve kök kırmızı tonlarında geleneksel Sındırgı Yağcıbedir yün halısı',
    imageCaption: 'Fig. 6 — Doğal kök boyalı yün ipliklerle dokunmuş klasik Yağcıbedir halısı.',
    summary:
      'Yaklaşık bin yıllık Yörük göçebe kültürünün Sındırgı kırsalında yerleşik hayata taşıdığı Yağcıbedir halıları; tamamen koyun yününden, Türk düğümü (Gördes düğümü) tekniğiyle ve bitkisel kök boyalarla dokunur.',
    history:
      'Adını Sındırgı çevresinde yaşayan Yağcıbedir Yörüklerinden alan halı, düğüm sıklığı (desimetre karede 1200–1600 düğüm) sayesinde nesiller boyunca aşınmadan kullanılır. Eskiden çeyiz sandıklarının en kıymetli parçası olarak dokunurdu.',
    materials: 'Dağ koyunu yünü, ceviz kabuğu, palamut, sütleğen ve kökboya (rubia tinctorum) özleri',
    motifs: 'Dört ana renk (lacivert, kök kırmızı, beyaz, siyah) ve "Heybe, Yıldız, Kuş, Göl, Hayat Ağacı" motifleri',
    processSteps: [
      'Kırkılan yünler yıkanır, eğrilir ve büyük kazanlarda ceviz yaprağı ile kök boyalarla kaynatılır.',
      'Ahşap ıstar tezgahlarda çözgü ipleri gerilir ve çift düğüm (Türk düğümü) ile desenler ilmek ilmek işlenir.',
      'Kirkit adı verilen demir tarakla sıralar sıkıştırılır; dokuma bitince halı güneş altında dinlendirilir.',
    ],
  },
  {
    id: 'gonen-igne-oyasi',
    plateNumber: 'El Sanatı 02',
    title: 'Gönen İğne Oyası',
    district: 'Gönen',
    recognition: 'Coğrafi İşaret Tescilli · Geleneksel Kadın Zanaatı',
    image: '/assets/aistudio/images__1__fa99e17f.jpg',
    imageAlt: 'İpek ve ibrişim ipliklerle yapılmış üç boyutlu çiçek motifli Gönen iğne oyası yazmalar ve pano',
    imageCaption: 'Fig. 7 — Kat kat işlenmiş renkli yazma kenarları ve çerçeveli gül motifli Gönen iğne oyası örnekleri.',
    summary:
      'İncecik iğne ve ipek/sentetik ibrişim iplikle havada düğüm atılarak üç boyutlu çiçek ve meyve formlarına dönüştürülen Gönen iğne oyası, zarafetiyle Türkiye’nin en seçkin el işlerinden biridir.',
    history:
      'Gönen’de kadınların duygu ve düşüncelerini söz yerine çiçek motifleriyle ifade ettiği bu sanat; "Gönen Oya Pazarı" ile yalnızca çeyiz kültürünü değil yerel kadın ekonomisini de bir asrı aşkın süredir ayakta tutmaktadır.',
    materials: 'İbrişim iplik, floş veya bükümlü ipek iplik, ince oya iğnesi ve pamuklu/ipek yazma',
    motifs: 'Çilek, Karanfil, Gül, Küpe Çiçeği, Gelincik, Badem Çiçeği ve Çarkıfelek',
    processSteps: [
      'Yazma kenarına önce "zürafa" adı verilen temel ilmek sırası çekilir.',
      'Zürafalar üzerine dağ, kaya ve yaprak gövdeleri düğümlenerek çiçek yuvaları hazırlanır.',
      'İnce düğümlerle taç yapraklar kat kat örülüp form verilerek üç boyutlu çiçek tamamlanır.',
    ],
  },
  {
    id: 'balikesir-kececiligi',
    plateNumber: 'El Sanatı 03',
    title: 'Balıkesir Keçeciliği',
    district: 'Balıkesir Merkez · İvrindi · Bigadiç',
    recognition: 'Yaşayan İnsan Hazineleri Geleneği',
    image: '/assets/aistudio/indir__1__81884eeb.jpg',
    imageAlt: 'Atölyesinde renkli desenli yün keçeyi rulo halinde teperek sıkıştıran Balıkesirli keçe ustası',
    imageCaption: 'Fig. 8 — Geleneksel atölyede renkli göbek motifli yün keçeyi rulo yaparak tepen usta.',
    summary:
      'Dokuma olmaksızın yalnızca kuzu yününün sıcak su, zeytinyağlı sabun ve beden gücüyle (tepme) birbirine kenetlenmesi esasına dayanan keçe sanatı, Balıkesir’de hâlâ geleneksel atölyelerde yaşatılmaktadır.',
    history:
      'Eskiden çobanların yağmur ve soğuktan korunmak için giydiği "kepenek", develerin sırt örtüsü ve yer yaygısı olarak üretilen keçe; günümüzde yöresel motifli duvar panoları, seccade ve şapkalarla varlığını sürdürür.',
    materials: 'Bahar kırkımı ince kuzu yünü, doğal zeytinyağı sabunu, sıcak su ve hasır kalıp',
    motifs: 'Göbekli madalyonlar, hayat ağacı, çengel, baklava dilimi ve nazarlık desenleri',
    processSteps: [
      'Didiklenmiş renkli yünler hasır üzerine ters motif planıyla katman katman serilir.',
      'Sabunlu sıcak su serpilip hasıra sarılarak ayak ve kol gücüyle saatlerce tepilir (dövülür).',
      'Keçe lifleri tamamen kenetlendiğinde soğuk suyla durulanır ve güneş altında kurutulur.',
    ],
  },
  {
    id: 'anadolu-el-sanatlari-butunu',
    plateNumber: 'El Sanatı 04',
    title: 'Şayak Dokuma, Çömlekçilik ve Ahşap Kaşıkçılık',
    district: 'Kepsut · Savaştepe · Dursunbey · Bigadiç',
    recognition: 'Kırsal Zanaat ve Aile Mirası',
    image: '/assets/aistudio/images_cafb0743.jpg',
    imageAlt: 'Dokuma tezgahı, keçe şapka, ahşap kaşıklar, toprak testi ve iğne oyası örneklerinin bir arada sunumu',
    imageCaption: 'Fig. 9 — Balıkesir el sanatlarını temsil eden tezgah dokuması, şimşir kaşık, toprak testi ve oya işçiliği.',
    summary:
      'Balıkesir’in ormanlık ve kırsal ilçelerinde günlük yaşam ihtiyaçlarından doğan ahşap kaşık oymacılığı, kara fırın çömlekçiliği ve mekikli tezgahlarda dokunan şayak/zili kumaşlar el emeğinin çok yönlülüğünü gösterir.',
    history:
      'Dursunbey’in şimşir ve gürgen kaşıkları, Balıkesir köylerinin su testileri ve kışlık Yörük giysisi olan sık dokulu "şayak" kumaşı, bölge halkının doğayla kurduğu sürdürülebilir üretim ilişkisinin en somut örnekleridir.',
    materials: 'Şimşir ve kızılcık ağacı, kırmızı kil toprağı, el eğirmesi koyun ve keçi yünü',
    motifs: 'Zili ve cicim dokuma çizgileri, oyma geometrik çentikler, sade ham toprak formları',
    processSteps: [
      'Ağaçlar mevsiminde kesilip kurutulduktan sonra eğri bıçak ve ıskarpela ile elde oyulur.',
      'Kil çamuru ayakla yoğrulup çarkta biçimlendirilir ve odun fırınlarında pişirilir.',
      'Mekikli yer tezgahlarında yün çözgüler arasına renkli atkılar atılarak zili ve bez dokunur.',
    ],
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: 'dugun-keskegi',
    title: 'Balıkesir Usulü Düğün ve Hayır Keşkeği',
    origin: 'Tüm Balıkesir · Özellikle Sındırgı, Bigadiç, Kepsut',
    category: 'Ana Yemek ve Keşkek',
    prepTime: '12 saat (ıslatma)',
    cookTime: '4 saat',
    baseServings: 4,
    difficulty: 'Geleneksel · Sabır İster',
    image: '/assets/aistudio/indir_cc2a03fa.jpg',
    imageAlt: 'Büyük kazanlardan kaselere ikram edilen geleneksel Balıkesir düğün keşkeği',
    imageCaption: 'Kazan geleneğinden sofraya: tereyağlı kırmızı biber sosuyla servis edilen düğün keşkeği.',
    story:
      'Köy hayırlarının ve düğünlerin baş tacı olan Balıkesir keşkeği, aşurelik buğdayın kemikli etle ağır ağır özleşip sakız kıvamına gelene kadar dövülmesiyle hazırlanır. Üzerine yakılan tereyağlı kırmızı toz biber sosu lezzetini mühürler.',
    ingredients: [
      { name: 'Yarma (aşurelik dövme buğday)', amount: 400, unit: 'g', note: 'bir gece önceden ıslatılmış' },
      { name: 'Kemikli kuzu gerdan veya dana incik', amount: 500, unit: 'g' },
      { name: 'Tereyağı', amount: 60, unit: 'g', note: 'yarısı içine, yarısı sosa' },
      { name: 'Sıcak su veya et suyu', amount: 2, unit: 'litre' },
      { name: 'Tuz', amount: 1.5, unit: 'tatlı kaşığı' },
      { name: 'Tatlı kırmızı toz biber', amount: 1.5, unit: 'tatlı kaşığı' },
    ],
    steps: [
      'Buğdayı bol suyla yıkayıp bir gece önceden üzerine çıkacak kadar suda bekletin.',
      'Büyük ve kalın tabanlı tencereye kemikli eti alıp üzerini geçecek kadar su ekleyerek et kemikten ayrılana dek haşlayın; etleri didikleyip kemikleri ayırın.',
      'Süzülmüş buğdayı sıcak et suyunun içine ekleyin ve kısık ateşte buğdaylar tamamen açılana kadar karıştırarak pişirin.',
      'Didiklenmiş etleri, tuzu ve tereyağının yarısını tencereye ekleyin; tahta kaşık sırtıyla veya tokmakla buğdayla et birbirine tamamen karışıncaya kadar 15–20 dakika dövün.',
      'Küçük bir tavada kalan tereyağını köpürtüp kırmızı toz biberi yakın ve sıcak servis kaselerinin üzerine gezdirin.',
    ],
    chefTip:
      'Geleneksel kıvamı yakalamak için buğday suyunu çektikçe mutlaka kaynar su ilave edin; soğuk su buğdayın nişastasını keser ve sakız gibi uzamasını engeller.',
  },
  {
    id: 'balikesir-hosmerimi',
    title: 'Coğrafi İşaretli Balıkesir Höşmerimi (Kaymaklı)',
    origin: 'Havran · Balıkesir Merkez · İvrindi',
    category: 'Tatlı ve Süt Ürünleri',
    prepTime: '15 dk',
    cookTime: '25 dk',
    baseServings: 4,
    difficulty: 'Orta',
    story:
      'Balıkesir mutfağının tescilli tatlısı höşmerim; maya tutmuş taze ve tuzsuz koyun veya inek peyniri telemesinin irmik ve şekerle eritilerek altın sarısı rengini almasıyla yapılır. Sıcak da soğuk da ikram edilir.',
    ingredients: [
      { name: 'Taze tuzsuz peynir telemesi (höşmerim peyniri)', amount: 500, unit: 'g' },
      { name: 'İnce irmik', amount: 120, unit: 'g', note: 'yaklaşık 1 su bardağı' },
      { name: 'Toz şeker', amount: 300, unit: 'g', note: '1,5 su bardağı' },
      { name: 'Yumurta sarısı', amount: 2, unit: 'adet' },
      { name: 'Çam fıstığı veya ceviz içi (isteğe bağlı)', amount: 40, unit: 'g' },
    ],
    steps: [
      'Taze tuzsuz peyniri geniş ve yayvan bir tencereye alıp kısık ateşte tahta kaşıkla ezerek tamamen eritin ve sütlü suyunu salmasını sağlayın.',
      'Peynir tamamen pürüzsüz sıvı hale geldiğinde çırpılmış yumurta sarılarını ekleyip hızlıca karıştırın.',
      'İrmiği yavaş yavaş serperek ilave edin; irmik peynirin suyunu çekip göz göz kabarmaya başlayana dek 10 dakika sürekli karıştırarak pişirin.',
      'Toz şekeri ekleyip şeker eriyene ve tatlı parlak altın sarısı bir kıvam alana kadar 5–7 dakika daha çevirin; ocaktan alıp sıcak ya da ılık servis edin.',
    ],
    chefTip:
      'Gerçek Balıkesir höşmeriminin sırrı peynirin tamamen taze ve tuzsuz olmasıdır; salamura veya kaşar peyniri aynı esnek dokuyu vermez.',
  },
  {
    id: 'sacakli-manti',
    title: 'Balıkesir Saçaklı Mantısı',
    origin: 'Balıkesir Merkez · Pamukçu · Susurluk',
    category: 'Hamur İşi ve Çorba',
    prepTime: '45 dk',
    cookTime: '35 dk',
    baseServings: 4,
    difficulty: 'Orta',
    story:
      'İç harçlı klasik mantıdan farklı olarak Balıkesir’in saçaklı mantısı, açılan yufkaların ince şeritler hâlinde kesilip fırında kızartılması ve ardından didiklenmiş köy tavuğu veya et suyuyla ıslatılarak servis edilmesiyle tanınır.',
    ingredients: [
      { name: 'El açması ince yufka (veya un, su, tuz ile hamur)', amount: 4, unit: 'adet' },
      { name: 'Kemikli tavuk budu veya köy tavuğu', amount: 600, unit: 'g' },
      { name: 'Tereyağı', amount: 50, unit: 'g' },
      { name: 'Sıcak tavuk suyu', amount: 600, unit: 'ml' },
      { name: 'Kırmızı toz biber ve karabiber', amount: 1, unit: 'tatlı kaşığı' },
      { name: 'Sarımsaklı yoğurt (isteğe bağlı servis)', amount: 200, unit: 'g' },
    ],
    steps: [
      'Tavuğu tuzlu suda iyice haşlayıp suyunu süzün ve etini iri lifler hâlinde didikleyin.',
      'Yufkaları rulo yapıp ince uzun şeritler (saçaklar) şeklinde doğrayın ve yağlanmış fırın tepsisine havalandırarak yayın.',
      '190 derece fırında yufka şeritleri altın rengi alıp çıtırlaşana kadar yaklaşık 18–20 dakika kızartın.',
      'Fırından çıkan sıcak yufkaların üzerine kaynar tavuk suyunu gezdirin ve üzerini kapatıp 5 dakika demlendirin.',
      'Didiklenmiş tavuk etlerini üste yerleştirip kızdırılmış biberli tereyağını dökerek servis yapın.',
    ],
    chefTip:
      'Yufkaların hamurlaşmaması için tavuk suyunu tepsinin her yerine eşit ve azar azar gezdirin; yufkalar yarı çıtır yarı yumuşak kalmalıdır.',
  },
  {
    id: 'bigadic-tirit',
    title: 'Et Sulu Balıkesir Tiridi',
    origin: 'Bigadiç · Altıeylül · Karesi',
    category: 'Ana Yemek ve Keşkek',
    prepTime: '20 dk',
    cookTime: '1.5 saat',
    baseServings: 4,
    difficulty: 'Kolay',
    story:
      'Bayatlamış köy ekmeğini değerlendirme ustalığından doğan Balıkesir tiridi; kemik suyuna batırılmış kızarmış ekmek dilimlerinin üzerine sarımsaklı yoğurt, haşlanmış didik et ve kızgın tereyağı konulmasıyla yapılan köklü bir kış yemeğidir.',
    ingredients: [
      { name: 'Kemikli dana eti veya kuzu kol', amount: 600, unit: 'g' },
      { name: 'Ekşi mayalı köy ekmeği', amount: 300, unit: 'g', note: 'küp doğranıp fırınlanmış' },
      { name: 'Süzme yoğurt', amount: 300, unit: 'g' },
      { name: 'Sarımsak', amount: 2, unit: 'diş' },
      { name: 'Tereyağı', amount: 45, unit: 'g' },
      { name: 'Sumak ve pul biber', amount: 1, unit: 'tatlı kaşığı' },
    ],
    steps: [
      'Kemikli eti 1,5 litre suda defne yaprağı veya tane karabiber ile yumuşayana kadar haşlayın; suyunu ayırıp eti didikleyin.',
      'Küp doğranmış köy ekmeklerini servis tabağına alın ve sıcak et suyundan kepçeyle gezdirerek ıslatın.',
      'Ezilmiş sarımsakla çırptığınız yoğurdu ekmeklerin üzerine yayın.',
      'Sıcak et parçalarını en üste dizip tereyağında kızdırılmış pul biberi dökün, sumak serperek bekletmeden servis edin.',
    ],
    chefTip:
      'Ekmeklerin lapa olmaması için et suyunu çok fazla dökmeyin; her ekmek küpünün ortası hafif diri kalacak kadar ıslatmak yeterlidir.',
  },
  {
    id: 'ogmac-corbasi',
    title: 'Yöresel Oğmaç (Ovmaç) Çorbası',
    origin: 'Kepsut · Dursunbey · Savaştepe',
    category: 'Hamur İşi ve Çorba',
    prepTime: '20 dk',
    cookTime: '25 dk',
    baseServings: 4,
    difficulty: 'Kolay',
    story:
      'Kırsal evlerde kış sabahlarının besleyici çorbası olan oğmaç; unun suyla avuç içinde ovularak pirinç tanesi büyüklüğünde hamur kırıntılarına dönüştürülmesi ve domates/salçalı naneli et suyunda pişirilmesiyle hazırlanır.',
    ingredients: [
      { name: 'Buğday unu', amount: 200, unit: 'g' },
      { name: 'Domates veya biber salçası', amount: 1.5, unit: 'yemek kaşığı' },
      { name: 'Tereyağı', amount: 40, unit: 'g' },
      { name: 'Et suyu veya sıcak su', amount: 1.2, unit: 'litre' },
      { name: 'Kuru nane', amount: 1, unit: 'tatlı kaşığı' },
      { name: 'Tuz', amount: 1, unit: 'tatlı kaşığı' },
    ],
    steps: [
      'Geniş bir tepsiye aldığınız una bir tutam tuz katıp parmak uçlarınızla birkaç kaşık su serperek avuç içinde ovalayın; bezelyeden küçük hamur tanecikleri elde edin.',
      'Tencerede tereyağını eritip salçayı kokusu çıkana dek kavurun ve kuru naneyi ekleyin.',
      'Sıcak et suyunu tencereye aktarıp kaynamaya bırakın.',
      'Kaynayan suya oğmaç hamurlarını azar azar döküp karıştırın; hamurlar suyun yüzüne çıkıp yumuşayana dek 12–15 dakika pişirin.',
    ],
    chefTip:
      'Hamurları ovalarken suyu tek seferde değil, parmak uçlarını ıslatarak damla damla serperseniz taneler birbirine yapışmadan tane tane dökülür.',
  },
  {
    id: 'zeytinyagli-borulce',
    title: 'Körfez Usulü Zeytinyağlı Börülce & Koruk Ekşisi',
    origin: 'Edremit · Ayvalık · Burhaniye',
    category: 'Ana Yemek ve Keşkek',
    prepTime: '15 dk',
    cookTime: '30 dk',
    baseServings: 4,
    difficulty: 'Kolay',
    story:
      'Kazdağları eteklerinden Ege kıyılarına uzanan Körfez mutfağının simgesi olan taze börülce; soğuk sıkım Edremit zeytinyağı, olgun domates ve yaz aylarında sıkılan doğal koruk ekşisi ile buluşur.',
    ingredients: [
      { name: 'Taze yeşil börülce', amount: 500, unit: 'g', note: 'uçları ayıklanmış' },
      { name: 'Edremit sızma zeytinyağı', amount: 80, unit: 'ml' },
      { name: 'Olgun domates', amount: 3, unit: 'adet', note: 'küp doğranmış' },
      { name: 'Kuru soğan', amount: 1, unit: 'adet' },
      { name: 'Sarımsak', amount: 3, unit: 'diş' },
      { name: 'Koruk suyu veya taze limon suyu', amount: 2, unit: 'yemek kaşığı' },
    ],
    steps: [
      'Ayıklanan taze börülceleri ikiye veya üçe kırıp yıkayın.',
      'Yayvan tencerede yemeklik doğranmış soğan ve sarımsağı zeytinyağının yarısıyla hafifçe şeffaflaştırın.',
      'Börülce ve doğranmış domatesleri ekleyip kendi suyunda kısık ateşte börülceler yumuşayana dek yaklaşık 25 dakika pişirin.',
      'Ocaktan almaya yakın koruk suyunu ve kalan çiğ sızma zeytinyağını gezdirip oda sıcaklığında dinlendirerek servis edin.',
    ],
    chefTip:
      'Zeytinyağının yarısını yemek piştikten sonra çiğ olarak eklemek, Körfez zeytinyağının meyvemsi aromasını tabakta canlı tutar.',
  },
];

export const DISTRICT_ATLAS: DistrictAtlasItem[] = [
  {
    id: 'merkez',
    name: 'Karesi ve Altıeylül (Merkez)',
    regionTag: 'Tarihî Merkez · Pamukçu Ovası',
    headline: 'Tülütabaklar, Bengi ve Çarşı Zanaatları',
    description:
      'Balıkesir şehir merkezi, 6 Eylül kurtuluş ruhunu yaşatan Tülütabaklar ile Pamukçu’nun vakur Bengi oyununu bir arada barındırır. Eski debbağhane ve keçeci arastası kent hafızasının çekirdeğidir.',
    traditions: ['Tülütabaklar Geleneği', 'Pamukçu Bengi Halk Oyunu', '6 Eylül Kurtuluş Şenlikleri'],
    crafts: ['Keçecilik', 'Geleneksel Deri İşçiliği (Debbağlık)', 'Zili Dokuma'],
    flavors: ['Saçaklı Mantı', 'Balıkesir Kaymaklısı (Höşmerim)', 'Balıkesir Tiridi'],
    calendarNote: '6 Eylül Kurtuluş Günü ve yaz ayları Pamukçu şenlikleri',
  },
  {
    id: 'dursunbey',
    name: 'Dursunbey',
    regionTag: 'Alaçam Dağları · Orman ve Yaren Kültür Havzası',
    headline: 'UNESCO Envanterindeki Barana Meclisi',
    description:
      'Anadolu’nun en köklü kış sohbet ve musiki kurumlarından Barana’nın merkezi olan Dursunbey, ahşap oymacılığı ve dağ köylerinin imece yemekleriyle dikkat çeker.',
    traditions: ['Dursunbey Barana Geleneği', 'Köy Hayırları ve Kazan Keşkeği', 'Yaren Türkü Meclisleri'],
    crafts: ['Şimşir Kaşık Oymacılığı', 'Geleneksel Yelek ve Kuşak Dikimi'],
    flavors: ['Dursunbey Oğmaç Çorbası', 'Odun Fırını Köy Ekmeği', 'Kazan Keşkeği'],
    calendarNote: 'Kasım – Mart arası Barana geceleri ve Ağustos panayırı',
  },
  {
    id: 'sindirgi',
    name: 'Sındırgı',
    regionTag: 'Doğal Şehir · Yörük Yaylaları',
    headline: 'Yağcıbedir Halısı ve Yörük Dokuma Mirası',
    description:
      'Kök boyalı Yağcıbedir halılarının ana vatanı olan Sındırgı, ıstar tezgahlarında yüzyıllardır aynı geometrik dili koruyan Yörük kadınlarının emeğiyle tanınır.',
    traditions: ['Yağcıbedir Yörük Düğünleri', 'Kocakonak Panayırı', 'Hıdırellez Kutlamaları'],
    crafts: ['Yağcıbedir Halıcılığı', 'Kök Boyamacılık', 'Çömlek ve Dokuma Peştemal'],
    flavors: ['Sındırgı Kuyu Oğlağı', 'Düğün Keşkeği', 'Cevizli Tarhana'],
    calendarNote: 'Eylül Uluslararası Yağcıbedir Halı ve Kültür Festivali',
  },
  {
    id: 'gonen',
    name: 'Gönen',
    regionTag: 'Kaplıca ve Oya Başkenti',
    headline: 'Üç Boyutlu İpek İğne Oyası Sanatının Merkezi',
    description:
      'Gönen sokaklarında ve açık hava Oya Pazarı’nda yüzyıllardır yaşatılan iğne oyası, çiçeklerin iplikle heykelini yapan zarif bir kadın zanaatıdır.',
    traditions: ['Gönen Oya Pazarı Geleneği', 'Çeyiz Serme Adetleri'],
    crafts: ['Coğrafi İşaretli Gönen İğne Oyası', 'Çevre ve Uçkur İşlemeciliği'],
    flavors: ['Gönen Pirinç Pilavı', 'Sütlü Kadayıf', 'Manda Kaymağı'],
    calendarNote: 'Salı günleri kurulan tarihi Gönen Oya Pazarı ve Haziran Oya Festivali',
  },
  {
    id: 'korfez',
    name: 'Edremit, Havran, Burhaniye ve Ayvalık',
    regionTag: 'Kazdağları ve Ege Körfezi',
    headline: 'Deve Güreşleri, Zeytin Hasadı ve Körfez Sofrası',
    description:
      'Kazdağları’nın eteklerinden Ege’ye inen Körfez hattı; kışın deve güreşleri ve Tahtacı Türkmen türküleriyle, sonbaharda ise zeytin sıkım imeceleriyle yaşar.',
    traditions: ['Geleneksel Deve Güreşleri', 'Kazdağları Sarıkız Hayırları', 'Zeytin Hasat Şenlikleri'],
    crafts: ['Havutçuluk ve Deve Süsleme', 'Zeytinyağı Sabunculuğu', 'Sepet Örücülüğü'],
    flavors: ['Zeytinyağlı Börülce', 'Havran Höşmerimi', 'Ayvalık Ot Yemekleri'],
    calendarNote: 'Aralık–Mart Deve Güreşi sezonu · Ağustos Sarıkız etkinlikleri',
  },
];

export interface QuizQuestion {
  id: string;
  topic: string;
  sectionHref: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-tulutabaklar',
    topic: 'Tülütabaklar Geleneği',
    sectionHref: '#gelenek-tulutabaklar',
    question:
      'Millî Mücadele döneminde düşman devriyelerini ürkütmek için koyun postuna bürünüp yüzlerini soba isiyle boyayan Tülütabaklar geleneği hangi esnaf kolundan doğmuştur?',
    options: ['Keçeciler', 'Tabakhane (Dericilik) Esnafı', 'Bakırcılar', 'Havutçular'],
    correctIndex: 1,
    explanation:
      'Tülütabaklar, Balıkesir’deki Tabakhane (debbağlık) esnafının işgal gecelerinde post ve is kullanarak oluşturduğu direniş geleneğidir.',
  },
  {
    id: 'q-barana',
    topic: 'Dursunbey Barana Geleneği',
    sectionHref: '#gelenek-dursunbey-barana',
    question:
      'UNESCO Somut Olmayan Kültürel Miras envanterinde yer alan ve kış gecelerinde musiki, sohbet ile edep kurallarını yaşatan meclis geleneği hangi ilçemize özgüdür?',
    options: ['Dursunbey', 'Gönen', 'Ayvalık', 'Burhaniye'],
    correctIndex: 0,
    explanation:
      'Kökeni Ahilik ve Yaren teşkilatlarına dayanan Barana meclisleri, Dursunbey’de Barana Başı ve Çavuş yönetiminde kış aylarında icra edilir.',
  },
  {
    id: 'q-yagcibedir',
    topic: 'Yağcıbedir Halısı',
    sectionHref: '#zanaat-yagcibedir-halisi',
    question:
      'Sındırgı’nın dünyaca ünlü Yağcıbedir halılarında doğal kök boyalarla elde edilen dört ana renk paleti aşağıdakilerden hangisidir?',
    options: [
      'Turkuaz, sarı, yeşil ve mor',
      'Lacivert, kök kırmızı, beyaz ve siyah',
      'Bordo, zümrüt yeşili, gri ve altın',
      'Pembe, açık mavi, krem ve kahverengi',
    ],
    correctIndex: 1,
    explanation:
      'Yağcıbedir halıları dağ koyunu yününden Türk düğümüyle ve ceviz kabuğu, palamut, kökboya gibi bitkilerle elde edilen lacivert, kök kırmızı, beyaz ve siyah tonlarla dokunur.',
  },
  {
    id: 'q-gonen-oya',
    topic: 'Gönen İğne Oyası',
    sectionHref: '#zanaat-gonen-igne-oyasi',
    question:
      'Gönen iğne oyasında yazma kenarına çiçek ve yaprakların işlenebilmesi için ilk sırada çekilen temel ilmek sırasına ne ad verilir?',
    options: ['Kirkit', 'Havut', 'Zürafa', 'Çözgü'],
    correctIndex: 2,
    explanation:
      'Gönen iğne oyasında yazmanın kenarına önce "zürafa" adı verilen temel sıra çekilir, ardından üç boyutlu çiçek motifleri bunun üzerine düğümlenir.',
  },
  {
    id: 'q-hosmerim',
    topic: 'Balıkesir Höşmerimi',
    sectionHref: '#yoresel-tarifler',
    question:
      'Coğrafi işaretli gerçek Balıkesir höşmeriminin karakteristik esnek dokusunu veren temel peynir özelliği nedir?',
    options: [
      'Eski kaşar rendesi kullanılması',
      'Taze ve tamamen tuzsuz peynir telemesi olması',
      'Tulum peyniriyle karıştırılması',
      'Lor ve tereyağının fırınlanması',
    ],
    correctIndex: 1,
    explanation:
      'Gerçek Balıkesir höşmerimi, maya tutmuş taze ve tuzsuz koyun veya inek peyniri telemesinin irmik ve şekerle ağır ağır eritilmesiyle hazırlanır.',
  },
  {
    id: 'q-keskek',
    topic: 'Kazan Keşkeği ve Hayırlar',
    sectionHref: '#gelenek-kazan-keskegi',
    question:
      'Köy hayırları ve düğünlerde odun ateşinde pişen kazan keşkeğinin pişerken sakız kıvamına gelmesi için kullanılan geleneksel yöntem nedir?',
    options: [
      'Büyük tahta tokmaklarla et ve buğdayı birlikte dövmek',
      'Buğdayı un haline getirip süzmek',
      'Kazanı hiç karıştırmadan fırına vermek',
      'Pişen buğdaya nişasta eklemek',
    ],
    correctIndex: 0,
    explanation:
      'Keşkek, gece yakılan odun ateşinde et ve dövme buğdayın büyük tahta tokmaklarla ("keşkek döveceği") imece usulü dövülmesiyle özleşir.',
  },
];
