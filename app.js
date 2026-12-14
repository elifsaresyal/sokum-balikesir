(function () {
  'use strict';

  var HERO_FRAMES = [
    {
      id: 'tulutabaklar',
      title: 'Tülütabaklar Geleneği',
      caption: 'Levha 01 — Kurtuluş Günü yürüyüşünde postlara bürünmüş Tülütabaklar, Balıkesir Merkez.',
      image: './assets/aistudio/tulutabaklar-balikesir4_482695fb.webp',
      alt: 'Balıkesir sokaklarında koyun postu ve is ile süslenmiş geleneksel Tülütabaklar yürüyüşü',
      district: 'Karesi · Altıeylül',
    },
    {
      id: 'barana',
      title: 'Dursunbey Barana Meclisi',
      caption: 'Levha 02 — Kış gecelerinde türkü, sohbet ve edep geleneğini yaşatan Barana ekibi, Dursunbey.',
      image: './assets/aistudio/587221587_18317536840222704_4931057584261799003_n_8f2c9510.webp',
      alt: 'Geleneksel sarı ve bordo yelekli kıyafetleriyle Dursunbey Barana meclisinde töre icra eden ekip',
      district: 'Dursunbey',
    },
    {
      id: 'yagcibedir',
      title: 'Sındırgı Yağcıbedir Halısı',
      caption: 'Levha 03 — Kök boyalı lacivert ve kırmızı yün ipliklerle dokunmuş Yağcıbedir halısı, Sındırgı.',
      image: './assets/aistudio/tkb_29_2_-_Kopya_677fe2c8.jpg',
      alt: 'Lacivert zemin üzerine kök kırmızı geometrik yıldız ve hayat ağacı motifli Yağcıbedir halısı',
      district: 'Sındırgı',
    },
  ];

  var TRADITION_CATEGORIES = [
    'Tümü',
    'Tören ve Şenlik',
    'Sohbet ve Musiki',
    'Halk Oyunları',
    'İmece ve Hayır',
  ];

  var TRADITIONS = [
    {
      id: 'tulutabaklar',
      plateNumber: 'Levha 01',
      title: 'Tülütabaklar Geleneği',
      subtitle: 'Direnişin, halk mizahının ve kurtuluş hafızasının yaşayan temsili',
      category: 'Tören ve Şenlik',
      district: 'Balıkesir Merkez (Karesi & Altıeylül)',
      season: '6 Eylül Kurtuluş Günü',
      inventoryStatus: 'Ulusal SOKÜM Envanteri',
      image: './assets/aistudio/tulutabaklar-balikesir4_482695fb.webp',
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
      image: './assets/aistudio/587221587_18317536840222704_4931057584261799003_n_8f2c9510.webp',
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
      image: './assets/aistudio/k-33_61fff206.webp',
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
      image: './assets/aistudio/deve-guresi-dha-1966935_dd0b62d8.jpg',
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
      image: './assets/aistudio/indir_cc2a03fa.jpg',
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

  var CRAFTS = [
    {
      id: 'yagcibedir-halisi',
      plateNumber: 'El Sanatı 01',
      title: 'Sındırgı Yağcıbedir Halısı',
      district: 'Sındırgı',
      recognition: 'Coğrafi İşaret Tescilli · UNESCO Aday Geleneği',
      image: './assets/aistudio/tkb_29_2_-_Kopya_677fe2c8.jpg',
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
      image: './assets/aistudio/images__1__fa99e17f.jpg',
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
      image: './assets/aistudio/indir__1__81884eeb.jpg',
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
      image: './assets/aistudio/images_cafb0743.jpg',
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

  var RECIPE_CATEGORIES = [
    'Tümü',
    'Ana Yemek ve Keşkek',
    'Hamur İşi ve Çorba',
    'Tatlı ve Süt Ürünleri',
  ];

  var RECIPES = [
    {
      id: 'dugun-keskegi',
      title: 'Balıkesir Usulü Düğün ve Hayır Keşkeği',
      origin: 'Tüm Balıkesir · Özellikle Sındırgı, Bigadiç, Kepsut',
      category: 'Ana Yemek ve Keşkek',
      prepTime: '12 saat (ıslatma)',
      cookTime: '4 saat',
      baseServings: 4,
      difficulty: 'Geleneksel · Sabır İster',
      image: './assets/aistudio/indir_cc2a03fa.jpg',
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

  var DISTRICT_ATLAS = [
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

  var QUIZ_QUESTIONS = [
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

  var state = {
    heroIndex: 0,
    traditionCategory: 'Tümü',
    craftTabById: {},
    recipeCategory: 'Tümü',
    activeRecipeId: RECIPES[0].id,
    servings: 4,
    checkedSteps: {},
    atlasId: DISTRICT_ATLAS[0].id,
    quizStarted: false,
    quizIndex: 0,
    quizAnswers: {},
    quizCompleted: false,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatQuantity(amount, multiplier) {
    var scaled = amount * multiplier;
    if (Math.abs(scaled - Math.round(scaled)) < 0.001) {
      return String(Math.round(scaled));
    }
    var rounded = Math.round(scaled * 10) / 10;
    return String(rounded).replace('.', ',');
  }

  function sunSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E5B869" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';
  }

  function moonSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
  }

  function checkSvg(size) {
    var s = size || 14;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';
  }

  function xSvg(size) {
    var s = size || 14;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  }

  function maximizeSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" x2="14" y1="3" y2="10"></line><line x1="3" x2="10" y1="21" y2="14"></line></svg>';
  }

  function attachImageFallback(imgEl, title) {
    if (!imgEl) return;
    imgEl.addEventListener('error', function () {
      var parent = imgEl.parentElement;
      if (!parent) return;
      parent.innerHTML =
        '<div class="image-fallback" role="img" aria-label="' +
        escapeHtml(title) +
        '">' +
        '<span class="caption-strong">' +
        escapeHtml(title) +
        '</span>' +
        '<span style="font-size:0.75rem;margin-top:0.25rem;">Arşiv Görseli</span>' +
        '</div>';
    });
  }

  /* Theme */
  function syncThemeButtons() {
    var isDark = document.documentElement.classList.contains('dark');
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-label', isDark ? 'Aydınlık temaya geç' : 'Karanlık temaya geç');
      var iconEl = btn.querySelector('.theme-icon');
      var labelEl = btn.querySelector('.theme-label');
      if (iconEl) iconEl.innerHTML = isDark ? sunSvg() : moonSvg();
      if (labelEl) labelEl.textContent = isDark ? 'Aydınlık Mod' : 'Karanlık Mod';
    });
  }

  function initTheme() {
    syncThemeButtons();
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextDark = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', nextDark);
        try {
          localStorage.setItem('balikesir-theme', nextDark ? 'dark' : 'light');
        } catch (e) {}
        syncThemeButtons();
      });
    });
  }

  /* Mobile Menu */
  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      toggleBtn.innerHTML = open
        ? xSvg(20)
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>';
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    var mobileArchiveBtn = document.getElementById('mobile-archive-btn');
    if (mobileArchiveBtn) {
      mobileArchiveBtn.addEventListener('click', function () {
        setOpen(false);
        openArchiveModal();
      });
    }
  }

  /* Hero */
  function renderHero() {
    var frame = HERO_FRAMES[state.heroIndex];
    var imgContainer = document.getElementById('hero-image-container');
    var titleEl = document.getElementById('hero-caption-title');
    var districtEl = document.getElementById('hero-caption-district');
    var descEl = document.getElementById('hero-caption-desc');
    var tabsEl = document.getElementById('hero-frame-tabs');

    if (imgContainer) {
      imgContainer.innerHTML =
        '<img id="hero-image" src="' +
        frame.image +
        '" alt="' +
        escapeHtml(frame.alt) +
        '" referrerpolicy="no-referrer" class="plate-img" />';
      attachImageFallback(imgContainer.querySelector('img'), frame.title);
    }
    if (titleEl) titleEl.textContent = frame.title;
    if (districtEl) districtEl.textContent = frame.district;
    if (descEl) descEl.textContent = frame.caption;

    if (tabsEl) {
      tabsEl.innerHTML = HERO_FRAMES.map(function (item, idx) {
        var activeClass = idx === state.heroIndex ? ' is-active' : '';
        return (
          '<button type="button" role="tab" aria-selected="' +
          (idx === state.heroIndex) +
          '" data-hero-index="' +
          idx +
          '" class="hero-tab-btn' +
          activeClass +
          '">' +
          '<span class="tabular-nums" style="opacity:0.75">0' +
          (idx + 1) +
          '.</span> ' +
          escapeHtml(item.title.split(' ')[0]) +
          '</button>'
        );
      }).join('');

      tabsEl.querySelectorAll('[data-hero-index]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.heroIndex = Number(btn.getAttribute('data-hero-index'));
          renderHero();
        });
      });
    }
  }

  /* Traditions */
  function renderTraditions() {
    var filtersEl = document.getElementById('tradition-filters');
    var listEl = document.getElementById('traditions-list');

    if (filtersEl) {
      filtersEl.innerHTML = TRADITION_CATEGORIES.map(function (cat) {
        var active = cat === state.traditionCategory ? ' is-active' : '';
        return (
          '<button type="button" data-tradition-cat="' +
          escapeHtml(cat) +
          '" class="segmented-btn' +
          active +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      }).join('');

      filtersEl.querySelectorAll('[data-tradition-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.traditionCategory = btn.getAttribute('data-tradition-cat');
          renderTraditions();
        });
      });
    }

    var filtered =
      state.traditionCategory === 'Tümü'
        ? TRADITIONS
        : TRADITIONS.filter(function (t) {
            return t.category === state.traditionCategory;
          });

    if (listEl) {
      listEl.innerHTML = filtered
        .map(function (item, idx) {
          var reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
          return (
            '<article id="gelenek-' +
            item.id +
            '" class="tradition-item' +
            reversedClass +
            '">' +
            '<div class="tradition-media">' +
            '<figure class="plate-frame">' +
            '<div class="plate-image-wrap">' +
            '<img src="' +
            item.image +
            '" alt="' +
            escapeHtml(item.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" class="plate-img" data-fallback-title="' +
            escapeHtml(item.title) +
            '" />' +
            '<button type="button" data-inspect-tradition="' +
            item.id +
            '" aria-label="' +
            escapeHtml(item.title) +
            ' fotoğrafını büyüt ve incele" class="plate-zoom-btn">' +
            maximizeSvg() +
            '<span>Levhayı Büyüt</span>' +
            '</button>' +
            '</div>' +
            '<figcaption class="caption-italic">' +
            escapeHtml(item.imageCaption) +
            '</figcaption>' +
            '</figure>' +
            '</div>' +
            '<div class="tradition-content">' +
            '<div>' +
            '<div class="item-meta-line">' +
            '<span class="meta-highlight">' +
            escapeHtml(item.plateNumber) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' +
            escapeHtml(item.category) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' +
            escapeHtml(item.district) +
            '</span>' +
            '</div>' +
            '<h3 class="item-title">' +
            escapeHtml(item.title) +
            '</h3>' +
            '<p class="item-subtitle">' +
            escapeHtml(item.subtitle) +
            '</p>' +
            '<p class="item-prose">' +
            escapeHtml(item.summary) +
            '</p>' +
            '<p class="item-prose-secondary">' +
            escapeHtml(item.paragraphs[0]) +
            '</p>' +
            '<dl class="accession-dl">' +
            '<div class="accession-row"><dt class="accession-dt">İcra Dönemi</dt><dd class="accession-dd">' +
            escapeHtml(item.season) +
            '</dd></div>' +
            '<div class="accession-row"><dt class="accession-dt">Envanter Kaydı</dt><dd class="accession-dd">' +
            escapeHtml(item.inventoryStatus) +
            '</dd></div>' +
            '<div class="accession-row"><dt class="accession-dt">' +
            escapeHtml(item.keyElements[0].label) +
            '</dt><dd class="accession-dd">' +
            escapeHtml(item.keyElements[0].value) +
            '</dd></div>' +
            '</dl>' +
            '</div>' +
            '<div class="tradition-footer">' +
            '<p class="pull-quote">“' +
            escapeHtml(item.quote) +
            '”</p>' +
            '<button type="button" data-inspect-tradition="' +
            item.id +
            '" class="btn-outline">Detaylı İncele</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      listEl.querySelectorAll('img[data-fallback-title]').forEach(function (img) {
        attachImageFallback(img, img.getAttribute('data-fallback-title'));
      });

      listEl.querySelectorAll('[data-inspect-tradition]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-inspect-tradition');
          var found = TRADITIONS.find(function (t) {
            return t.id === id;
          });
          if (found) openDetailModal('tradition', found);
        });
      });
    }
  }

  /* Crafts */
  function renderCrafts() {
    var gridEl = document.getElementById('crafts-grid');
    if (!gridEl) return;

    gridEl.innerHTML = CRAFTS.map(function (craft) {
      var tab = state.craftTabById[craft.id] || 'overview';
      var tabBody =
        tab === 'overview'
          ? '<dl class="craft-dl">' +
            '<div class="craft-dl-row"><dt class="accession-dt">Tarihçe</dt><dd class="craft-dd">' +
            escapeHtml(craft.history) +
            '</dd></div>' +
            '<div class="craft-dl-row"><dt class="accession-dt">Ham Madde</dt><dd class="craft-dd">' +
            escapeHtml(craft.materials) +
            '</dd></div>' +
            '<div class="craft-dl-row"><dt class="accession-dt">Özgün Motifler</dt><dd class="craft-dd">' +
            escapeHtml(craft.motifs) +
            '</dd></div>' +
            '</dl>'
          : '<ol class="craft-steps">' +
            craft.processSteps
              .map(function (step, i) {
                return (
                  '<li class="craft-step-item"><span class="step-num">0' +
                  (i + 1) +
                  '.</span><span>' +
                  escapeHtml(step) +
                  '</span></li>'
                );
              })
              .join('') +
            '</ol>';

      return (
        '<article id="zanaat-' +
        craft.id +
        '" class="craft-card">' +
        '<div>' +
        '<div class="craft-card-top">' +
        '<span class="meta-highlight-lapis">' +
        escapeHtml(craft.plateNumber) +
        '</span>' +
        '<span>' +
        escapeHtml(craft.district) +
        '</span>' +
        '</div>' +
        '<figure class="craft-figure">' +
        '<div class="plate-image-wrap craft-image-wrap">' +
        '<img src="' +
        craft.image +
        '" alt="' +
        escapeHtml(craft.imageAlt) +
        '" loading="lazy" referrerpolicy="no-referrer" class="plate-img" data-fallback-title="' +
        escapeHtml(craft.title) +
        '" />' +
        '<button type="button" data-inspect-craft="' +
        craft.id +
        '" aria-label="' +
        escapeHtml(craft.title) +
        ' görselini büyüt" class="plate-zoom-btn">' +
        maximizeSvg() +
        '<span>İncele</span>' +
        '</button>' +
        '</div>' +
        '<figcaption class="caption-italic">' +
        escapeHtml(craft.imageCaption) +
        '</figcaption>' +
        '</figure>' +
        '<p class="craft-recognition">' +
        escapeHtml(craft.recognition) +
        '</p>' +
        '<h3 class="craft-title">' +
        escapeHtml(craft.title) +
        '</h3>' +
        '<p class="craft-summary">' +
        escapeHtml(craft.summary) +
        '</p>' +
        '<div class="craft-tabs" role="tablist" aria-label="' +
        escapeHtml(craft.title) +
        ' detay sekmeleri">' +
        '<button type="button" role="tab" aria-selected="' +
        (tab === 'overview') +
        '" data-craft-tab="' +
        craft.id +
        ':overview" class="underline-tab' +
        (tab === 'overview' ? ' is-active' : '') +
        '">Malzeme ve Motifler</button>' +
        '<button type="button" role="tab" aria-selected="' +
        (tab === 'process') +
        '" data-craft-tab="' +
        craft.id +
        ':process" class="underline-tab' +
        (tab === 'process' ? ' is-active' : '') +
        '">Yapım Aşamaları</button>' +
        '</div>' +
        tabBody +
        '</div>' +
        '</article>'
      );
    }).join('');

    gridEl.querySelectorAll('img[data-fallback-title]').forEach(function (img) {
      attachImageFallback(img, img.getAttribute('data-fallback-title'));
    });

    gridEl.querySelectorAll('[data-inspect-craft]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-inspect-craft');
        var found = CRAFTS.find(function (c) {
          return c.id === id;
        });
        if (found) openDetailModal('craft', found);
      });
    });

    gridEl.querySelectorAll('[data-craft-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-craft-tab').split(':');
        state.craftTabById[parts[0]] = parts[1];
        renderCrafts();
      });
    });
  }

  /* Recipes */
  function renderRecipes() {
    var filtersEl = document.getElementById('recipe-filters');
    var countLabel = document.getElementById('recipe-count-label');
    var listEl = document.getElementById('recipe-index-list');
    var workbenchEl = document.getElementById('recipe-workbench');

    if (filtersEl) {
      filtersEl.innerHTML = RECIPE_CATEGORIES.map(function (cat) {
        var active = cat === state.recipeCategory ? ' is-active' : '';
        return (
          '<button type="button" data-recipe-cat="' +
          escapeHtml(cat) +
          '" class="segmented-btn' +
          active +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      }).join('');

      filtersEl.querySelectorAll('[data-recipe-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nextCat = btn.getAttribute('data-recipe-cat');
          state.recipeCategory = nextCat;
          var matches =
            nextCat === 'Tümü'
              ? RECIPES
              : RECIPES.filter(function (r) {
                  return r.category === nextCat;
                });
          if (
            matches.length > 0 &&
            !matches.some(function (m) {
              return m.id === state.activeRecipeId;
            })
          ) {
            state.activeRecipeId = matches[0].id;
          }
          renderRecipes();
        });
      });
    }

    var filtered =
      state.recipeCategory === 'Tümü'
        ? RECIPES
        : RECIPES.filter(function (r) {
            return r.category === state.recipeCategory;
          });

    if (countLabel) {
      countLabel.textContent = 'Tarif Dizini (' + filtered.length + ')';
    }

    var activeRecipe =
      RECIPES.find(function (r) {
        return r.id === state.activeRecipeId;
      }) ||
      filtered[0] ||
      RECIPES[0];

    if (listEl) {
      listEl.innerHTML = filtered
        .map(function (recipe, idx) {
          var activeClass = recipe.id === activeRecipe.id ? ' is-active' : '';
          return (
            '<button type="button" data-recipe-id="' +
            recipe.id +
            '" class="recipe-index-btn' +
            activeClass +
            '">' +
            '<div class="recipe-index-top">' +
            '<span class="meta-highlight">' +
            escapeHtml(recipe.category) +
            '</span>' +
            '<span class="tabular-nums">0' +
            (idx + 1) +
            '</span>' +
            '</div>' +
            '<span class="recipe-index-title">' +
            escapeHtml(recipe.title) +
            '</span>' +
            '<div class="recipe-index-meta">' +
            '<span>' +
            escapeHtml(recipe.origin.split('·')[0].trim()) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span class="tabular-nums">' +
            escapeHtml(recipe.cookTime) +
            ' pişirme</span>' +
            '</div>' +
            '</button>'
          );
        })
        .join('');

      listEl.querySelectorAll('[data-recipe-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeRecipeId = btn.getAttribute('data-recipe-id');
          renderRecipes();
        });
      });
    }

    if (workbenchEl) {
      var multiplier = state.servings / activeRecipe.baseServings;
      var completedCount = activeRecipe.steps.filter(function (_, idx) {
        return !!state.checkedSteps[activeRecipe.id + '-' + idx];
      }).length;

      var mediaHtml = activeRecipe.image
        ? '<figure class="plate-frame" style="margin-top:1.5rem;padding:0.75rem;">' +
          '<div class="plate-image-wrap" style="aspect-ratio:16/9;">' +
          '<img src="' +
          activeRecipe.image +
          '" alt="' +
          escapeHtml(activeRecipe.imageAlt || activeRecipe.title) +
          '" referrerpolicy="no-referrer" class="plate-img" data-fallback-title="' +
          escapeHtml(activeRecipe.title) +
          '" />' +
          '</div>' +
          (activeRecipe.imageCaption
            ? '<figcaption class="caption-italic">' +
              escapeHtml(activeRecipe.imageCaption) +
              '</figcaption>'
            : '') +
          '</figure>'
        : '<div class="recipe-note-box">' +
          '<div>' +
          '<p class="recipe-note-kicker">Yöresel Sofra Notu</p>' +
          '<p class="recipe-note-text">' +
          escapeHtml(activeRecipe.origin) +
          ' mutfağının geleneksel tarifi</p>' +
          '</div>' +
          '<svg aria-hidden="true" viewBox="0 0 64 64" width="44" height="44" style="color:var(--accent-madder);opacity:0.75;flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.5">' +
          '<path d="M14 34h36c0 10-8 17-18 17s-18-7-18-17Z" />' +
          '<path d="M10 34h44" />' +
          '<path d="M24 26c0-4 3-5 3-9M32 25c0-4 3-5 3-9M40 26c0-4 3-5 3-9" />' +
          '</svg>' +
          '</div>';

      var servingsHtml = [2, 4, 6, 8]
        .map(function (count) {
          var activeClass = state.servings === count ? ' is-active' : '';
          return (
            '<button type="button" data-serving="' +
            count +
            '" class="serving-btn' +
            activeClass +
            '">' +
            count +
            'K</button>'
          );
        })
        .join('');

      var ingredientsHtml = activeRecipe.ingredients
        .map(function (ing) {
          return (
            '<li class="ingredient-row">' +
            '<span>' +
            escapeHtml(ing.name) +
            (ing.note ? '<span class="ingredient-note">' + escapeHtml(ing.note) + '</span>' : '') +
            '</span>' +
            '<span class="ingredient-amount">' +
            formatQuantity(ing.amount, multiplier) +
            ' ' +
            escapeHtml(ing.unit) +
            '</span>' +
            '</li>'
          );
        })
        .join('');

      var stepsHtml = activeRecipe.steps
        .map(function (step, idx) {
          var isChecked = !!state.checkedSteps[activeRecipe.id + '-' + idx];
          return (
            '<li>' +
            '<button type="button" data-step-toggle="' +
            idx +
            '" class="step-check-btn' +
            (isChecked ? ' is-checked' : '') +
            '">' +
            '<span class="step-badge" aria-hidden="true">' +
            (isChecked ? checkSvg(13) : idx + 1) +
            '</span>' +
            '<span class="step-text">' +
            escapeHtml(step) +
            '</span>' +
            '</button>' +
            '</li>'
          );
        })
        .join('');

      workbenchEl.innerHTML =
        '<div class="item-meta-line">' +
        '<span class="meta-highlight">' +
        escapeHtml(activeRecipe.category) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(activeRecipe.origin) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(activeRecipe.difficulty) +
        '</span>' +
        '</div>' +
        '<h3 class="item-title">' +
        escapeHtml(activeRecipe.title) +
        '</h3>' +
        '<div class="recipe-stats-bar">' +
        '<span class="recipe-stat-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><span>Hazırlık: <strong>' +
        escapeHtml(activeRecipe.prepTime) +
        '</strong></span></span>' +
        '<span class="recipe-stat-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg><span>Pişirme: <strong>' +
        escapeHtml(activeRecipe.cookTime) +
        '</strong></span></span>' +
        '<span class="recipe-stat-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg><span>Ölçek: <strong class="tabular-nums">' +
        state.servings +
        ' Kişilik</strong></span></span>' +
        '</div>' +
        mediaHtml +
        '<p class="item-prose">' +
        escapeHtml(activeRecipe.story) +
        '</p>' +
        '<div class="recipe-columns">' +
        '<div>' +
        '<div class="sub-heading-row">' +
        '<h4 class="sub-heading">Malzemeler</h4>' +
        '<div class="servings-bar" role="group" aria-label="Kişi sayısı seçimi">' +
        servingsHtml +
        '</div>' +
        '</div>' +
        '<ul class="ingredients-list">' +
        ingredientsHtml +
        '</ul>' +
        '</div>' +
        '<div>' +
        '<div class="sub-heading-row">' +
        '<h4 class="sub-heading">Hazırlanışı <span class="tabular-nums" style="font-size:0.75rem;font-weight:400;color:var(--text-muted);">(' +
        completedCount +
        '/' +
        activeRecipe.steps.length +
        ')</span></h4>' +
        (completedCount > 0
          ? '<button type="button" id="reset-recipe-steps-btn" class="reset-btn"><span>Sıfırla</span></button>'
          : '') +
        '</div>' +
        '<ol class="steps-list">' +
        stepsHtml +
        '</ol>' +
        '<div class="chef-tip-box">' +
        '<p class="section-kicker">Usta Püf Noktası</p>' +
        '<p class="chef-tip-text">' +
        escapeHtml(activeRecipe.chefTip) +
        '</p>' +
        '</div>' +
        '</div>' +
        '</div>';

      workbenchEl.querySelectorAll('img[data-fallback-title]').forEach(function (img) {
        attachImageFallback(img, img.getAttribute('data-fallback-title'));
      });

      workbenchEl.querySelectorAll('[data-serving]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.servings = Number(btn.getAttribute('data-serving'));
          renderRecipes();
        });
      });

      workbenchEl.querySelectorAll('[data-step-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = activeRecipe.id + '-' + btn.getAttribute('data-step-toggle');
          state.checkedSteps[key] = !state.checkedSteps[key];
          renderRecipes();
        });
      });

      var resetBtn = document.getElementById('reset-recipe-steps-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          Object.keys(state.checkedSteps).forEach(function (k) {
            if (k.indexOf(activeRecipe.id + '-') === 0) {
              delete state.checkedSteps[k];
            }
          });
          renderRecipes();
        });
      }
    }
  }

  /* District Atlas */
  function renderAtlas() {
    var tabsEl = document.getElementById('atlas-tabs');
    var panelEl = document.getElementById('atlas-panel');
    var selected =
      DISTRICT_ATLAS.find(function (d) {
        return d.id === state.atlasId;
      }) || DISTRICT_ATLAS[0];

    if (tabsEl) {
      tabsEl.innerHTML = DISTRICT_ATLAS.map(function (district, idx) {
        var isSelected = district.id === selected.id;
        return (
          '<button type="button" role="tab" aria-selected="' +
          isSelected +
          '" data-atlas-id="' +
          district.id +
          '" class="atlas-tab-btn' +
          (isSelected ? ' is-active' : '') +
          '">' +
          '<div>' +
          '<span class="atlas-tab-region">' +
          escapeHtml(district.regionTag) +
          '</span>' +
          '<span class="atlas-tab-name">' +
          escapeHtml(district.name) +
          '</span>' +
          '</div>' +
          '<span class="tabular-nums" style="font-family:var(--font-serif);font-size:0.75rem;opacity:0.8;">0' +
          (idx + 1) +
          '</span>' +
          '</button>'
        );
      }).join('');

      tabsEl.querySelectorAll('[data-atlas-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.atlasId = btn.getAttribute('data-atlas-id');
          renderAtlas();
        });
      });
    }

    if (panelEl) {
      panelEl.innerHTML =
        '<div class="item-meta-line">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--accent-madder);" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
        '<span>' +
        escapeHtml(selected.name) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(selected.regionTag) +
        '</span>' +
        '</div>' +
        '<h3 class="item-title">' +
        escapeHtml(selected.headline) +
        '</h3>' +
        '<p class="item-prose" style="max-width:42rem;">' +
        escapeHtml(selected.description) +
        '</p>' +
        '<div class="atlas-columns">' +
        '<div>' +
        '<h4 class="atlas-col-title">Yaşayan Gelenekler</h4>' +
        '<ul class="atlas-list">' +
        selected.traditions
          .map(function (item) {
            return '<li>' + escapeHtml(item) + '</li>';
          })
          .join('') +
        '</ul>' +
        '</div>' +
        '<div>' +
        '<h4 class="atlas-col-title atlas-col-title-lapis">El Sanatları</h4>' +
        '<ul class="atlas-list">' +
        selected.crafts
          .map(function (item) {
            return '<li>' + escapeHtml(item) + '</li>';
          })
          .join('') +
        '</ul>' +
        '</div>' +
        '<div>' +
        '<h4 class="atlas-col-title atlas-col-title-muted">Yöresel Tatlar</h4>' +
        '<ul class="atlas-list">' +
        selected.flavors
          .map(function (item) {
            return '<li>' + escapeHtml(item) + '</li>';
          })
          .join('') +
        '</ul>' +
        '</div>' +
        '</div>' +
        '<div class="atlas-calendar">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>' +
        '<span><strong>Öne Çıkan Dönem:</strong> ' +
        escapeHtml(selected.calendarNote) +
        '</span>' +
        '</div>';
    }
  }

  /* Optional Quiz */
  function renderQuiz() {
    var container = document.getElementById('quiz-container');
    if (!container) return;

    if (!state.quizStarted) {
      container.innerHTML =
        '<div class="quiz-card quiz-invite">' +
        '<div>' +
        '<p class="section-kicker">İsteğe Bağlı Mini Sınama · 6 Soru</p>' +
        '<h2 class="section-title" style="font-size:clamp(1.5rem,2.5vw,1.875rem);">Balıkesir Mirasını Ne Kadar Tanıyorsunuz?</h2>' +
        '<p class="section-desc" style="margin-top:0.5rem;">Okuduklarınızı pekiştirmek isterseniz gelenekler, el sanatları ve yöresel mutfak hakkında kısa bir bilgi testine katılabilirsiniz.</p>' +
        '</div>' +
        '<button type="button" id="start-quiz-btn" class="btn-primary"><span>Teste Başla</span><span>→</span></button>' +
        '</div>';

      document.getElementById('start-quiz-btn').addEventListener('click', function () {
        state.quizStarted = true;
        renderQuiz();
      });
      return;
    }

    if (state.quizCompleted) {
      var totalScore = QUIZ_QUESTIONS.reduce(function (acc, q) {
        return acc + (state.quizAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);

      var summaryMsg =
        totalScore >= 5
          ? 'Balıkesir’in somut olmayan kültürel mirasına oldukça hâkimsiniz.'
          : totalScore >= 3
            ? 'Güzel bir başlangıç! İlgili başlıklara göz atarak ayrıntıları inceleyebilirsiniz.'
            : 'Gelenekler ve el sanatları bölümlerini yeniden gezerek tüm detayları keşfedebilirsiniz.';

      var reviewCards = QUIZ_QUESTIONS.map(function (q, idx) {
        var ok = state.quizAnswers[q.id] === q.correctIndex;
        return (
          '<div class="quiz-review-card">' +
          '<div>' +
          '<div class="hero-caption-top">' +
          '<span style="font-weight:500;"><span class="tabular-nums">0' +
          (idx + 1) +
          '.</span> ' +
          escapeHtml(q.topic) +
          '</span>' +
          '<span class="quiz-status-tag" style="color:' +
          (ok ? 'var(--ok-text)' : 'var(--err-text)') +
          ';">' +
          (ok ? checkSvg(14) + '<span>Doğru</span>' : xSvg(14) + '<span>Yanlış</span>') +
          '</span>' +
          '</div>' +
          '<p style="margin-top:0.5rem;font-size:0.875rem;font-weight:600;color:var(--text-ink);">' +
          escapeHtml(q.options[q.correctIndex]) +
          '</p>' +
          '<p style="margin-top:0.25rem;font-size:0.75rem;line-height:1.55;color:var(--text-muted);">' +
          escapeHtml(q.explanation) +
          '</p>' +
          '</div>' +
          '<a href="' +
          q.sectionHref +
          '" class="quiz-review-link">İlgili bölüme git →</a>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<div class="quiz-card">' +
        '<div class="quiz-top-bar" style="padding-bottom:1.5rem;">' +
        '<div>' +
        '<p class="section-kicker">Test Tamamlandı</p>' +
        '<h2 class="section-title" style="font-size:clamp(1.5rem,2.5vw,1.875rem);">Sonuç: <span class="tabular-nums" style="color:var(--accent-lapis-text);">' +
        totalScore +
        ' / ' +
        QUIZ_QUESTIONS.length +
        '</span> Doğru</h2>' +
        '<p class="section-desc" style="margin-top:0.5rem;">' +
        escapeHtml(summaryMsg) +
        '</p>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
        '<button type="button" id="restart-quiz-btn" class="btn-primary btn-sm">Yeniden Çöz</button>' +
        '<button type="button" id="close-quiz-btn" class="btn-secondary">Testi Kapat</button>' +
        '</div>' +
        '</div>' +
        '<div class="quiz-results-grid">' +
        reviewCards +
        '</div>' +
        '</div>';

      document.getElementById('restart-quiz-btn').addEventListener('click', function () {
        state.quizAnswers = {};
        state.quizIndex = 0;
        state.quizCompleted = false;
        state.quizStarted = true;
        renderQuiz();
      });

      document.getElementById('close-quiz-btn').addEventListener('click', function () {
        state.quizAnswers = {};
        state.quizIndex = 0;
        state.quizCompleted = false;
        state.quizStarted = false;
        renderQuiz();
      });
      return;
    }

    var q = QUIZ_QUESTIONS[state.quizIndex];
    var selectedOpt = state.quizAnswers[q.id];
    var hasAnswered = selectedOpt !== undefined;
    var isCorrect = hasAnswered && selectedOpt === q.correctIndex;

    var optionsHtml = q.options
      .map(function (opt, idx) {
        var extraClass = '';
        var statusTag = '';
        if (hasAnswered) {
          if (idx === q.correctIndex) {
            extraClass = ' is-correct';
            statusTag = '<span class="quiz-status-tag">' + checkSvg(15) + '<span>Doğru</span></span>';
          } else if (idx === selectedOpt) {
            extraClass = ' is-wrong';
            statusTag = '<span class="quiz-status-tag">' + xSvg(15) + '<span>Yanlış</span></span>';
          } else {
            extraClass = ' is-dimmed';
          }
        }

        return (
          '<button type="button" data-quiz-opt="' +
          idx +
          '" ' +
          (hasAnswered ? 'disabled' : '') +
          ' class="quiz-option-btn' +
          extraClass +
          '">' +
          '<span class="quiz-option-label">' +
          '<span class="tabular-nums" style="font-family:var(--font-serif);font-size:0.75rem;font-weight:600;opacity:0.75;">' +
          String.fromCharCode(65 + idx) +
          '.</span>' +
          '<span>' +
          escapeHtml(opt) +
          '</span>' +
          '</span>' +
          statusTag +
          '</button>'
        );
      })
      .join('');

    var feedbackHtml = hasAnswered
      ? '<div class="quiz-feedback-bar">' +
        '<div style="max-width:42rem;">' +
        '<p class="section-kicker" style="color:' +
        (isCorrect ? 'var(--ok-text)' : 'var(--err-text)') +
        ';">' +
        (isCorrect ? 'Doğru Yanıt — Bilgi Notu' : 'Bilgi Notu') +
        '</p>' +
        '<p style="margin-top:0.25rem;font-size:0.875rem;line-height:1.6;color:var(--text-secondary);">' +
        escapeHtml(q.explanation) +
        '</p>' +
        '</div>' +
        '<button type="button" id="next-quiz-btn" class="btn-primary btn-sm"><span>' +
        (state.quizIndex < QUIZ_QUESTIONS.length - 1 ? 'Sonraki Soru' : 'Sonucu Gör') +
        '</span><span>→</span></button>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="quiz-card">' +
      '<div class="quiz-top-bar">' +
      '<div class="item-meta-line">' +
      '<span class="meta-highlight">Soru <span class="tabular-nums">' +
      (state.quizIndex + 1) +
      '</span> / <span class="tabular-nums">' +
      QUIZ_QUESTIONS.length +
      '</span></span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      escapeHtml(q.topic) +
      '</span>' +
      '</div>' +
      '<button type="button" id="abort-quiz-btn" class="reset-btn">Kapat</button>' +
      '</div>' +
      '<h3 class="quiz-question-title">' +
      escapeHtml(q.question) +
      '</h3>' +
      '<div class="quiz-options-grid">' +
      optionsHtml +
      '</div>' +
      feedbackHtml +
      '</div>';

    container.querySelectorAll('[data-quiz-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.quizAnswers[q.id] !== undefined) return;
        state.quizAnswers[q.id] = Number(btn.getAttribute('data-quiz-opt'));
        renderQuiz();
      });
    });

    var abortBtn = document.getElementById('abort-quiz-btn');
    if (abortBtn) {
      abortBtn.addEventListener('click', function () {
        state.quizAnswers = {};
        state.quizIndex = 0;
        state.quizCompleted = false;
        state.quizStarted = false;
        renderQuiz();
      });
    }

    var nextBtn = document.getElementById('next-quiz-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (state.quizIndex < QUIZ_QUESTIONS.length - 1) {
          state.quizIndex += 1;
        } else {
          state.quizCompleted = true;
        }
        renderQuiz();
      });
    }
  }

  /* Modals */
  function openDetailModal(kind, item) {
    var backdrop = document.getElementById('detail-modal');
    var card = document.getElementById('detail-modal-card');
    if (!backdrop || !card) return;

    var rightColHtml =
      kind === 'tradition'
        ? '<div style="display:flex;flex-direction:column;gap:1rem;">' +
          '<p style="font-size:0.875rem;font-weight:500;color:var(--accent-lapis-text);">' +
          escapeHtml(item.subtitle) +
          '</p>' +
          '<p style="font-size:0.875rem;line-height:1.65;color:var(--text-body);">' +
          escapeHtml(item.summary) +
          '</p>' +
          item.paragraphs
            .map(function (p) {
              return (
                '<p style="font-size:0.875rem;line-height:1.65;color:var(--text-secondary);">' +
                escapeHtml(p) +
                '</p>'
              );
            })
            .join('') +
          '<dl class="craft-dl" style="border-top:1px solid var(--border-hairline);border-bottom:1px solid var(--border-hairline);">' +
          item.keyElements
            .map(function (el) {
              return (
                '<div class="craft-dl-row"><dt class="accession-dt">' +
                escapeHtml(el.label) +
                '</dt><dd class="craft-dd">' +
                escapeHtml(el.value) +
                '</dd></div>'
              );
            })
            .join('') +
          '</dl>' +
          '</div>'
        : '<div style="display:flex;flex-direction:column;gap:1rem;">' +
          '<p style="font-size:0.875rem;font-weight:500;color:var(--accent-lapis-text);">' +
          escapeHtml(item.recognition) +
          '</p>' +
          '<p style="font-size:0.875rem;line-height:1.65;color:var(--text-body);">' +
          escapeHtml(item.summary) +
          '</p>' +
          '<p style="font-size:0.875rem;line-height:1.65;color:var(--text-secondary);">' +
          escapeHtml(item.history) +
          '</p>' +
          '<dl class="craft-dl" style="border-top:1px solid var(--border-hairline);border-bottom:1px solid var(--border-hairline);">' +
          '<div class="craft-dl-row"><dt class="accession-dt">Ham Madde</dt><dd class="craft-dd">' +
          escapeHtml(item.materials) +
          '</dd></div>' +
          '<div class="craft-dl-row"><dt class="accession-dt">Motifler</dt><dd class="craft-dd">' +
          escapeHtml(item.motifs) +
          '</dd></div>' +
          '</dl>' +
          '</div>';

    card.innerHTML =
      '<div class="modal-header">' +
      '<div>' +
      '<p class="section-kicker">' +
      escapeHtml(item.plateNumber) +
      ' · ' +
      escapeHtml(item.district) +
      '</p>' +
      '<h3 class="modal-title">' +
      escapeHtml(item.title) +
      '</h3>' +
      '</div>' +
      '<button type="button" id="close-detail-btn" class="icon-btn" aria-label="Detay penceresini kapat">' +
      xSvg(20) +
      '</button>' +
      '</div>' +
      '<div class="modal-body-grid">' +
      '<figure class="plate-frame" style="background-color:var(--bg-paper);">' +
      '<div class="plate-image-wrap">' +
      '<img src="' +
      item.image +
      '" alt="' +
      escapeHtml(item.imageAlt) +
      '" referrerpolicy="no-referrer" class="plate-img" data-fallback-title="' +
      escapeHtml(item.title) +
      '" />' +
      '</div>' +
      '<figcaption class="caption-italic">' +
      escapeHtml(item.imageCaption) +
      '</figcaption>' +
      '</figure>' +
      rightColHtml +
      '</div>';

    backdrop.setAttribute('aria-label', item.title);
    backdrop.hidden = false;

    attachImageFallback(card.querySelector('img[data-fallback-title]'), item.title);
    document.getElementById('close-detail-btn').addEventListener('click', closeDetailModal);
  }

  function closeDetailModal() {
    var backdrop = document.getElementById('detail-modal');
    if (backdrop) backdrop.hidden = true;
  }

  var ALL_ARCHIVE_ENTRIES = TRADITIONS.map(function (t) {
    return {
      href: '#gelenek-' + t.id,
      group: 'Gelenek',
      title: t.title,
      meta: t.district + ' · ' + t.category,
    };
  })
    .concat(
      CRAFTS.map(function (c) {
        return {
          href: '#zanaat-' + c.id,
          group: 'El Sanatı',
          title: c.title,
          meta: c.district + ' · ' + c.recognition,
        };
      }),
    )
    .concat(
      RECIPES.map(function (r) {
        return {
          href: '#yoresel-tarifler',
          group: 'Yöresel Tarif',
          title: r.title,
          meta: r.origin + ' · ' + r.category,
        };
      }),
    );

  function renderArchiveResults(queryText) {
    var resultsEl = document.getElementById('archive-results');
    if (!resultsEl) return;

    var q = (queryText || '').trim().toLocaleLowerCase('tr-TR');
    var matches = q
      ? ALL_ARCHIVE_ENTRIES.filter(function (entry) {
          return (
            entry.title.toLocaleLowerCase('tr-TR').indexOf(q) !== -1 ||
            entry.meta.toLocaleLowerCase('tr-TR').indexOf(q) !== -1 ||
            entry.group.toLocaleLowerCase('tr-TR').indexOf(q) !== -1
          );
        })
      : ALL_ARCHIVE_ENTRIES;

    if (matches.length === 0) {
      resultsEl.innerHTML =
        '<p style="padding:2rem 0;text-align:center;font-size:0.875rem;color:var(--text-muted);">“' +
        escapeHtml(queryText) +
        '” için arşiv kaydı bulunamadı.</p>';
      return;
    }

    resultsEl.innerHTML = matches
      .map(function (entry) {
        return (
          '<a href="' +
          entry.href +
          '" class="archive-result-link">' +
          '<div>' +
          '<span class="meta-highlight" style="font-size:0.75rem;">' +
          escapeHtml(entry.group) +
          '</span>' +
          '<p class="archive-result-title">' +
          escapeHtml(entry.title) +
          '</p>' +
          '<p class="archive-result-meta">' +
          escapeHtml(entry.meta) +
          '</p>' +
          '</div>' +
          '<span style="font-size:0.75rem;font-weight:600;color:var(--accent-lapis-text);white-space:nowrap;">Git →</span>' +
          '</a>'
        );
      })
      .join('');

    resultsEl.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeArchiveModal);
    });
  }

  function openArchiveModal() {
    var modal = document.getElementById('archive-modal');
    var input = document.getElementById('archive-search-input');
    if (!modal) return;
    modal.hidden = false;
    renderArchiveResults(input ? input.value : '');
    if (input) input.focus();
  }

  function closeArchiveModal() {
    var modal = document.getElementById('archive-modal');
    if (modal) modal.hidden = true;
  }

  function initModals() {
    var detailBackdrop = document.getElementById('detail-modal');
    if (detailBackdrop) {
      detailBackdrop.addEventListener('click', function (e) {
        if (e.target === detailBackdrop) closeDetailModal();
      });
    }

    var archiveBackdrop = document.getElementById('archive-modal');
    if (archiveBackdrop) {
      archiveBackdrop.addEventListener('click', function (e) {
        if (e.target === archiveBackdrop) closeArchiveModal();
      });
    }

    var openArchiveBtn = document.getElementById('open-archive-btn');
    if (openArchiveBtn) openArchiveBtn.addEventListener('click', openArchiveModal);

    var closeArchiveBtn = document.getElementById('close-archive-btn');
    if (closeArchiveBtn) closeArchiveBtn.addEventListener('click', closeArchiveModal);

    var searchInput = document.getElementById('archive-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderArchiveResults(searchInput.value);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDetailModal();
        closeArchiveModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMobileMenu();
    initModals();
    renderHero();
    renderTraditions();
    renderCrafts();
    renderRecipes();
    renderAtlas();
    renderQuiz();
  });
})();
