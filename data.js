const CATEGORIES = [
  { id: 'livestock', name: 'الذبائح', emoji: '🐑', color: '#e8f5e2' },
  { id: 'butcher',   name: 'الملحمة', emoji: '🥩', color: '#fde8e8' },
  { id: 'poultry',   name: 'الدواجن', emoji: '🍗', color: '#fff3e0' },
  { id: 'fish',      name: 'الأسماك', emoji: '🐟', color: '#e3f2fd' },
  { id: 'fruits',    name: 'الفواكه والخضار', emoji: '🍎', color: '#f9fbe7' },
  { id: 'gifts',     name: 'الهدايا', emoji: '🎁', color: '#fce4ec' },
];

const SUBCATEGORIES = {
  livestock: [
    { name: 'الكل', icon: '⊞', all: true },
    { name: 'خروف', emoji: '🐑' },
    { name: 'تيس', emoji: '🐐' },
    { name: 'العقيقة والنذور', emoji: '🕌' },
    { name: 'جمل', emoji: '🐪' },
    { name: 'ابقار', emoji: '🐄' },
  ],
  butcher: [
    { name: 'الكل', icon: '⊞', all: true },
    { name: 'لحوم طازجة', emoji: '🥩' },
    { name: 'بوكسات الشواء', emoji: '📦' },
    { name: 'مقطعات', emoji: '🔪' },
    { name: 'مفروم', emoji: '🥩' },
    { name: 'ريش و ستيك', emoji: '🥩' },
    { name: 'مشاوي', emoji: '🔥' },
    { name: 'برجر', emoji: '🍔' },
    { name: 'دواجن', emoji: '🍗' },
    { name: 'اللحوم المستورده', emoji: '✈️' },
  ],
  poultry: [],
  fish: [
    { name: 'الكل', icon: '⊞', all: true },
    { name: 'الاسماك', emoji: '🐟' },
  ],
  fruits: [
    { name: 'الكل', icon: '⊞', all: true },
    { name: 'فواكه', emoji: '🍎' },
    { name: 'بوكس', emoji: '📦' },
    { name: 'خضروات', emoji: '🥦' },
    { name: 'ورقيات', emoji: '🌿' },
  ],
  gifts: [
    { name: 'الكل', icon: '⊞', all: true },
    { name: 'هدايا الذبائح', emoji: '🐑' },
    { name: 'الملحمة', emoji: '🥩' },
  ],
};

const PRODUCTS = {
  livestock: [
    { name: 'خروف نجدي',    price: 1030,  emoji: '🐑', bg: '#c8e6c9', img: 'products/livestock_kharuf_najdi.jpg' },
    { name: 'خروف نعيمي',   price: 240,   emoji: '🐑', bg: '#dcedc8' },
    { name: 'خروف صومالي',  price: 700,   emoji: '🐑', bg: '#c8e6c9', img: 'products/livestock_kharuf_somali.jpg' },
    { name: 'خروف كشميري',  price: 760,   emoji: '🐑', bg: '#dcedc8' },
    { name: 'تيس محلي',     price: 730,   emoji: '🐐', bg: '#c8e6c9' },
    { name: 'تيس عماني',    price: 680,   emoji: '🐐', bg: '#dcedc8', img: 'products/livestock_tays_omani.jpg' },
    { name: 'تيس كشميري',   price: 750,   emoji: '🐐', bg: '#c8e6c9', img: 'products/livestock_tays_kashmiri.jpg' },
    { name: 'تيس صومالي ( هدية )', price: 740, emoji: '🐐', bg: '#dcedc8', img: 'products/livestock_tays_somali_hadya.jpg' },
    { name: 'بقر محلي',     price: 4650,  emoji: '🐄', bg: '#c8e6c9' },
    { name: 'حوار',         price: 6400,  emoji: '🐪', bg: '#dcedc8' },
    { name: 'قعود (حاشي)',  price: 5400,  emoji: '🐪', bg: '#c8e6c9' },
    { name: 'جمل كبير',     price: 4400,  emoji: '🐪', bg: '#dcedc8' },
    { name: 'عجل محلي',     price: 4200,  emoji: '🐄', bg: '#c8e6c9' },
    { name: 'خروف نعيمي مع سلة فواكه مجانية', price: 1030, emoji: '🐑', bg: '#dcedc8', img: 'products/gifts_kharuf_naimi_sala.jpg' },
    { name: 'تيس محلي مع سلة فواكه مجانية',   price: 730,  emoji: '🐐', bg: '#c8e6c9', img: 'products/gifts_tays_mahali_sala.jpg' },
  ],
  butcher: [
    { name: 'شاورما دجاج متبل',              price: 38.85, emoji: '🥙', bg: '#ffccbc', img: 'products/butcher_shawarma_djaj.jpg' },
    { name: 'شيش طاووق',                    price: 38.85, emoji: '🍢', bg: '#ffe0b2', img: 'products/butcher_shish_tawooq.jpg' },
    { name: 'فاهيتا دجاج',                  price: 38.85, emoji: '🌯', bg: '#ffccbc', img: 'products/butcher_fahita_djaj.jpg' },
    { name: 'كبة متلجة للقلي',              price: 3.89,  emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_kuba_qali.jpg' },
    { name: 'كبة متلجة للشوي',              price: 7.77,  emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_kuba_shawi.jpg' },
    { name: 'اسكالوب دجاج',                 price: 54.39, emoji: '🍗', bg: '#ffe0b2', img: 'products/butcher_escalope_djaj.jpg' },
    { name: 'قلب خروف',                     price: 48.17, emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_qalb_kharuf.jpg' },
    { name: 'كبدة بقر',                     price: 46.62, emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_kibda_baqar.jpg' },
    { name: 'كلاوي خروف',                   price: 47.25, emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_kilawi_kharuf.jpg' },
    { name: 'لية خروف نعيمي',               price: 46.62, emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_liya_kharuf.jpg' },
    { name: 'كبدة خروف نعيمي',              price: 57.00, emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_kibda_kharuf.jpg' },
    { name: 'ربع عجل',                      price: 950,   emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_rubu_ijl.jpg' },
    { name: 'مكعبات غنم بدون عظم',          price: 110,   emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_mukaabat_ghanam.jpg' },
    { name: 'قطع غنم استرالي بالعظم',       price: 76.14, emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_ghanam_australia.jpg' },
    { name: 'شرائح فخذ عجل نيوزلندي بالعظم', price: 65,  emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_fakhdh_ijl_nz.jpg' },
    { name: 'قطع كتف عجل نيوزلندي بالعظم', price: 50,    emoji: '🥩', bg: '#ffe0b2', img: 'products/butcher_katif_ijl_nz.jpg' },
    { name: 'مفروم حوار محلي',              price: 74.59, emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_mafruum_hawar.jpg' },
    { name: 'نص عجل',                       price: 2600,  emoji: '🥩', bg: '#ffe0b2', discount: 13, oldPrice: 2990, img: 'products/butcher_nus_ijl.jpg' },
    { name: 'نص سعود باسي',                 price: 2730,  emoji: '🥩', bg: '#ffccbc' },
    { name: 'مخ غنم',                       price: 28.50, emoji: '🧠', bg: '#ffe0b2', img: 'products/butcher_mukh_ghanam.jpg' },
    { name: 'نص قعود (حاشي)',               price: 180,   emoji: '🥩', bg: '#ffccbc', img: 'products/butcher_nus_qaood.jpg' },
  ],
  poultry: [
    { name: 'قلوب دجاج',                         price: 30,    emoji: '🍗', bg: '#fff3e0', img: 'products/poultry_qulub_djaj.jpg' },
    { name: 'كرتون دجاج طازج 1000 جرام',         price: 285,   emoji: '📦', bg: '#ffe0b2', discount: 5, oldPrice: 300, img: 'products/poultry_kartoon_1000.jpg' },
    { name: 'كرتون دجاج طازج 900 جرام',          price: 256.50,emoji: '📦', bg: '#fff3e0', discount: 8, oldPrice: 279, img: 'products/poultry_kartoon_900.jpg' },
    { name: 'كرتون دجاج طازج 800 جرام',          price: 228,   emoji: '📦', bg: '#ffe0b2', discount: 9, oldPrice: 251, img: 'products/poultry_kartoon_800.jpg' },
    { name: 'كرتون دجاج طازج 1100 جرام',         price: 313.50,emoji: '📦', bg: '#fff3e0', discount: 10, oldPrice: 348, img: 'products/poultry_kartoon_1100.jpg' },
  ],
  fish: [
    { name: 'بوري',            price: 42,     emoji: '🐟', bg: '#bbdefb', img: 'products/fish_buri.jpg' },
    { name: 'قبقوب كبير انتي', price: 65.52,  emoji: '🦀', bg: '#e3f2fd', img: 'products/fish_qabqub.jpg' },
    { name: 'سيباس تركي',      price: 119.28, emoji: '🐟', bg: '#bbdefb', img: 'products/fish_siyyas_turki.jpg' },
    { name: 'كاليماري',        price: 58.80,  emoji: '🦑', bg: '#e3f2fd', img: 'products/fish_kalamari.jpg' },
    { name: 'روبيان وسط',      price: 75.60,  emoji: '🦐', bg: '#bbdefb', img: 'products/fish_rubian_wasit.jpg' },
    { name: 'روبيان كبير',     price: 87.36,  emoji: '🦐', bg: '#e3f2fd', img: 'products/fish_rubian_kabir.jpg' },
    { name: 'سمك شعري احمر',   price: 53.76,  emoji: '🐟', bg: '#bbdefb' },
    { name: 'روبيان جامبو',    price: 126,    emoji: '🦐', bg: '#e3f2fd' },
    { name: 'سمك البلطي',      price: 20.16,  emoji: '🐟', bg: '#bbdefb', discount: 19, oldPrice: 25, img: 'products/fish_samak_balati.jpg' },
    { name: 'سلطان ابراهيم',   price: 38.64,  emoji: '🐟', bg: '#e3f2fd', discount: 21, oldPrice: 49, img: 'products/fish_sultan_ibrahim.jpg' },
    { name: 'سلمون نرويجي',    price: 120.96, emoji: '🐟', bg: '#bbdefb', discount: 9, oldPrice: 133, img: 'products/fish_salmoon_nrwiji.jpg' },
    { name: 'سيريم',           price: 80.64,  emoji: '🐟', bg: '#e3f2fd', img: 'products/fish_sibrim.jpg' },
    { name: 'روبيان',          price: 58.50,  emoji: '🦐', bg: '#bbdefb', discount: 14, oldPrice: 68 },
    { name: 'سيباس محلي',      price: 75.60,  emoji: '🐟', bg: '#e3f2fd' },
    { name: 'بلح البحر',       price: 144.48, emoji: '🦪', bg: '#bbdefb', img: 'products/fish_balah_bahr.jpg' },
    { name: 'سلمون فيليه',     price: 147.84, emoji: '🐟', bg: '#e3f2fd', img: 'products/fish_salmoon_filih.jpg' },
    { name: 'اخطبوط',          price: 131.04, emoji: '🐙', bg: '#bbdefb', img: 'products/fish_ukhtabut.jpg' },
  ],
  fruits: [
    { name: 'مانجو يمني',                      price: 35.28,  emoji: '🥭', bg: '#f9fbe7', img: 'products/fruits_mango_yamani.jpg' },
    { name: 'سلة فواكه مشكلة من وزن 5 إلى 7 كي...', price: 142.80, emoji: '🧺', bg: '#dcedc8', discount: 11, oldPrice: 160, img: 'products/fruits_salat_fawakah.jpg' },
    { name: 'ليمون اصفر',                      price: 21.84,  emoji: '🍋', bg: '#f9fbe7', img: 'products/fruits_laimoon_asfar.jpg' },
    { name: 'كزبرة',                            price: 3.00,   emoji: '🌿', bg: '#dcedc8', img: 'products/fruits_kazbara.jpg' },
    { name: 'موز اصفر حبه صغيره',              price: 6.50,   emoji: '🍌', bg: '#f9fbe7', img: 'products/fruits_mawz_saghir.jpg' },
    { name: 'موز اصفر',                        price: 7.50,   emoji: '🍌', bg: '#dcedc8', img: 'products/fruits_mawz_asfar.jpg' },
    { name: 'بصل ابيض',                        price: 3.90,   emoji: '🧅', bg: '#f9fbe7', img: 'products/fruits_basal_abyad.jpg' },
    { name: 'باذنجان اسود رومي',               price: 8.50,   emoji: '🍆', bg: '#dcedc8', img: 'products/fruits_bathinjan_rumi.jpg' },
    { name: 'خيار',                             price: 6.00,   emoji: '🥒', bg: '#f9fbe7', discount: 33, oldPrice: 9, img: 'products/fruits_khiyar.jpg' },
    { name: 'كيوي',                             price: 14.80,  emoji: '🥝', bg: '#dcedc8', img: 'products/fruits_kiwi.jpg' },
    { name: 'بصل ذهبي',                        price: 4.20,   emoji: '🧅', bg: '#f9fbe7', img: 'products/fruits_basal_dhahabi.jpg' },
    { name: 'فلفل رومي اصفر',                  price: 15.12,  emoji: '🫑', bg: '#dcedc8', img: 'products/fruits_filfil_rumi_asfar.jpg' },
    { name: 'عنب احمر',                        price: 33.60,  emoji: '🍇', bg: '#f9fbe7', img: 'products/fruits_inab_ahmar.jpg' },
    { name: 'باذنجان ابيض محاشي',              price: 9.50,   emoji: '🍆', bg: '#dcedc8', img: 'products/fruits_bathinjan_abyad.jpg' },
    { name: 'باذنجان اسود محاشي',              price: 9.50,   emoji: '🍆', bg: '#f9fbe7', img: 'products/fruits_bathinjan_aswad.jpg' },
    { name: 'عنب اسود',                        price: 42,     emoji: '🍇', bg: '#dcedc8', img: 'products/fruits_inab_aswad.jpg' },
    { name: 'عنب اصفر',                        price: 25,     emoji: '🍇', bg: '#f9fbe7', img: 'products/fruits_inab_asfar.jpg' },
    { name: 'تفاح اخضر',                       price: 15,     emoji: '🍏', bg: '#dcedc8', img: 'products/fruits_tufah_akhdar.jpg' },
    { name: 'برتقال للأكل',                    price: 6.50,   emoji: '🍊', bg: '#f9fbe7', img: 'products/fruits_burtuqal.jpg' },
    { name: 'البطيخ',                           price: 50,     emoji: '🍉', bg: '#dcedc8', img: 'products/fruits_batiikh.jpg' },
  ],
  gifts: [
    { name: 'نص خروف نجدي',                     price: 500,    emoji: '🐑', bg: '#fce4ec', img: 'products/gifts_nus_kharuf_najdi.jpg' },
    { name: 'ربع خروف نعيمي',                   price: 240,    emoji: '🐑', bg: '#f8bbd0', img: 'products/gifts_rubu_kharuf_naimi.jpg' },
    { name: 'ربع خروف نجدي',                    price: 240,    emoji: '🐑', bg: '#fce4ec', img: 'products/gifts_rubu_kharuf_najdi.jpg' },
    { name: 'خروف نعيمي مع سلة فواكه مجانية',  price: 1030,   emoji: '🐑', bg: '#f8bbd0', img: 'products/gifts_kharuf_naimi_sala.jpg' },
    { name: 'تيس محلي مع سلة فواكه مجانية',    price: 730,    emoji: '🐐', bg: '#fce4ec', img: 'products/gifts_tays_mahali_sala.jpg' },
    { name: 'تيس كشميري ( هدية )',              price: 750,    emoji: '🐐', bg: '#f8bbd0', img: 'products/livestock_tays_kashmiri_hadya.jpg' },
    { name: 'تيس صومالي ( هدية )',              price: 740,    emoji: '🐐', bg: '#fce4ec', img: 'products/livestock_tays_somali_hadya.jpg' },
  ],
};

const FEATURED = [
  { name: 'شاورما دجاج متبل', price: 38.85, emoji: '🥙', badge: 'سريع', bg: '#fff3e0', img: 'products/butcher_shawarma_djaj.jpg' },
  { name: 'خروف صومالي',      price: 700.02, emoji: '🐑', badge: 'سريع', bg: '#c8e6c9', img: 'products/livestock_kharuf_somali.jpg' },
];

const BEST_DEALS = [
  { name: 'عرض الدجاج الخاص إكسترا', price: 306,  oldPrice: 388, emoji: '🍗', badge: 'تخفيض', bg: '#fff3e0', img: 'products/poultry_kartoon_1100.jpg' },
  { name: 'عرض الدجاج الخاص',        price: 260,  oldPrice: 333, emoji: '🍗', badge: 'تخفيض', bg: '#ffe0b2', img: 'products/poultry_kartoon_900.jpg' },
];

const MOST_ORDERED = [
  { name: 'كبة متلجة للشوي', price: 7.77, emoji: '🥩', badge: 'رائج', bg: '#fce4ec', img: 'products/butcher_kuba_shawi.jpg' },
  { name: 'كبة متلجة للقلي', price: 3.89, emoji: '🥩', badge: 'رائج', bg: '#ffe0b2', img: 'products/butcher_kuba_qali.jpg' },
];

const NEW_ARRIVALS = [
  { name: 'شيش طاووق',  price: 38.85, emoji: '🍢', badge: 'مختار لك', bg: '#e8f5e2', img: 'products/butcher_shish_tawooq.jpg' },
  { name: 'فاهيتا دجاج', price: 38.85, emoji: '🌯', badge: 'مختار لك', bg: '#fff3e0', img: 'products/butcher_fahita_djaj.jpg' },
];

const DINNER_IDEAS = [
  { name: 'خروف نجدي',           price: 1030, emoji: '🐑', badge: 'سريع', bg: '#c8e6c9', img: 'products/livestock_kharuf_najdi.jpg' },
  { name: 'تيس صومالي ( هدية )', price: 740,  emoji: '🐐', badge: 'سريع', bg: '#dcedc8', img: 'products/livestock_tays_somali_hadya.jpg' },
];

/* ── خريطة صور المنتجات ── */
const PRODUCT_IMG_MAP = {};
[...Object.values(PRODUCTS).flat(), ...FEATURED, ...BEST_DEALS, ...MOST_ORDERED, ...NEW_ARRIVALS, ...DINNER_IDEAS]
  .forEach(p => { if (p.img) PRODUCT_IMG_MAP[p.name] = p.img; });

function getProductImg(p) {
  return p.img || PRODUCT_IMG_MAP[p.name] || '';
}

/* ── إدارة الأقسام ── */
const DEFAULT_CAT_IMGS = {
  livestock: 'products/livestock_kharuf_najdi.jpg',
  butcher:   'products/butcher_shawarma_djaj.jpg',
  poultry:   'products/poultry_kartoon_900.jpg',
  fish:      'products/fish_buri.jpg',
  fruits:    'products/fruits_batiikh.jpg',
  gifts:     'products/gifts_kharuf_naimi_sala.jpg',
};

function buildBaseCategories() {
  return CATEGORIES.map((c, i) => ({
    id: c.id,
    name: c.name,
    emoji: c.emoji,
    color: c.color,
    img: DEFAULT_CAT_IMGS[c.id] || '',
    enabled: true,
    order: i,
  }));
}

function getAllCategoriesAdmin() {
  const base = buildBaseCategories();
  const saved = localStorage.getItem('mawashina_categories_admin');
  if (!saved) return base;
  const overrides = JSON.parse(saved);
  return base.map(c => {
    const o = overrides.find(x => x.id === c.id);
    return o ? { ...c, ...o } : c;
  }).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function getCategories() {
  return getAllCategoriesAdmin().filter(c => c.enabled !== false);
}

function getCategoryImg(cat) {
  return cat?.img || DEFAULT_CAT_IMGS[cat?.id] || 'logo.png';
}

function getOffersSection() {
  const saved = localStorage.getItem('mawashina_offers_admin');
  const defaults = { name: 'العروض', enabled: true, link: 'categories.html' };
  if (!saved) return defaults;
  return { ...defaults, ...JSON.parse(saved) };
}
