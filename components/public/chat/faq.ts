// Chat d'aide d'Ambulance Proche : réponses toutes faites, sans IA et sans envoi de données.
// Tout se passe dans le navigateur. Quand il n'a pas la réponse, il propose le WhatsApp du site.
import { DEFAULT_CITIES } from "@/lib/cities-data";
import { CIVIL_PROTECTION_NUMBER, PLANS, type Locale } from "@/lib/constants";

export type Action = { label: string; href: string; kind: "tel" | "wa" | "link" };
export type Answer = { text: string; actions?: Action[]; chips?: string[] };

/** Minuscules, sans accents, arabe sans voyelles et avec les lettres unifiées. */
export function norm(s: string) {
  return ` ${s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

export const hasArabic = (s: string) => /[\u0600-\u06ff]/.test(s);

/** Un mot-clé d'un seul mot doit être un mot entier (ou le début d'un mot s'il fait 5 lettres ou plus). */
function hit(text: string, kw: string) {
  const k = norm(kw).trim();
  if (!k) return false;
  if (k.includes(" ")) return text.includes(` ${k} `) || text.includes(` ${k}`);
  return text.includes(` ${k} `) || (k.length >= 5 && text.includes(` ${k}`));
}

type Intent = { id: string; words: string[] };

// Français, arabe et darija (lettres latines et arabes).
const INTENTS: Intent[] = [
  { id: "emergency", words: ["urgence", "urgent", "urgente", "grave", "accident", "inconscient", "respire pas", "respire plus", "respire mal", "ne respire", "respirer", "etouffe", "malaise", "evanoui", "crise", "avc", "infarctus", "hemorragie", "saigne", "tombe", "mourir", "vite", "3ajel", "3ajil", "daroori", "darori", "mosta3jal", "khatir", "mate", "ma kaytneffesch", "ma kaytnfsch", "طوارئ", "الطوارئ", "يتنفس", "ما يتنفس", "لا يتنفس", "ما كيتنفس", "اختناق", "مستعجل", "عاجل", "خطير", "حادث", "حادثه", "ما كيتنفسش", "مغمى", "طاح", "دم", "ضروري", "بالزربه", "زربه", "نزيف"] },
  { id: "price", words: ["prix", "tarif", "tarifs", "combien", "cout", "coute", "cher", "devis", "paiement", "payer", "ch7al", "chhal", "ch7al kayt5elles", "taman", "tamane", "flous", "شحال", "ثمن", "الثمن", "تمن", "بشحال", "فلوس", "الاثمنه", "سعر", "كيخلص", "نخلص"] },
  { id: "free", words: ["gratuit", "gratuite", "commission", "fabor", "batel", "فابور", "مجاني", "باطل", "بلاش"] },
  { id: "plans", words: ["abonnement", "formule", "formules", "offre", "pack", "ba9a", "ba9at", "baqa", "اشتراك", "باقه", "الباقات", "العروض", "pro", "flotte"] },
  { id: "signup", words: ["inscrire", "inscription", "ajouter ma societe", "ma societe", "mon entreprise", "je suis une societe", "proprietaire", "ajouter", "apparaitre", "referencer", "sajjel", "nsajjel", "tsajjel", "charika dyali", "شركتي", "الشركه ديالي", "نسجل", "تسجيل", "سجل", "نزيد", "زيد", "نبان", "نظهر"] },
  { id: "software", words: ["logiciel", "gestion", "facture", "factures", "facturation", "flotte", "documents", "vidange", "assurance", "statistiques", "application", "saas", "tasyir", "تسيير", "فاتوره", "فاتورات", "الوراق", "الفيدونج", "تطبيق"] },
  { id: "driver", words: ["chauffeur", "conducteur", "espace chauffeur", "driver", "chifor", "chifour", "سائق", "السايق", "الشيفور", "شيفور"] },
  { id: "password", words: ["mot de passe", "password", "connexion", "connecter", "compte", "login", "code", "كلمه السر", "الموديباس", "الكونط", "حساب", "ندخل", "دخول"] },
  { id: "report", words: ["signaler", "signalement", "erreur", "faux", "faux numero", "numero change", "supprimer", "retirer", "plainte", "ghalat", "بلاغ", "غالط", "غلط", "نمسح", "نحيد", "شكايه", "الرقم تبدل"] },
  { id: "request", words: ["demander", "demande", "suivre", "suivi", "en direct", "carte", "position", "localisation", "gps", "me localiser", "nchouf fin", "تتبع", "نطلب", "طلب", "الخريطه", "الموقع ديالي", "فين وصل"] },
  { id: "distance", words: ["inter villes", "intervilles", "longue distance", "autre ville", "aeroport", "rapatriement", "etranger", "voyage", "transfert", "bin lmodon", "ville a ville", "بين المدن", "مدينه اخرى", "المطار", "السفر", "ترحيل", "نقل الجثه", "من مدينه"] },
  { id: "types", words: ["medicalisee", "reanimation", "type", "types", "dialyse", "evenement", "equipement", "oxygene", "infirmier", "medecin", "services", "طبيه", "الانعاش", "انعاش", "نوع", "انواع", "الدياليز", "تصفيه الدم", "اوكسجين", "ممرض", "طبيب"] },
  { id: "how", words: ["comment", "ca marche", "fonctionne", "c quoi", "c est quoi", "quoi", "kifach", "kifash", "chno", "ach howa", "كيفاش", "شنو", "اشنو", "كيخدم", "شنو هو"] },
  { id: "near", words: ["ambulance", "ambulances", "proche", "pres", "plus proche", "autour", "trouver", "cherche", "besoin", "9rib", "qrib", "9riba", "bghit", "lambulance", "sayara", "isaaf", "قريب", "قريبه", "اسعاف", "الاسعاف", "امبيلونس", "لامبيلانس", "بغيت", "نلقى", "سياره"] },
  { id: "human", words: ["humain", "parler", "conseiller", "contact", "contacter", "whatsapp", "appeler vous", "responsable", "admin", "nhder", "nhdar", "واتساب", "نتواصل", "التواصل", "نهضر", "مسؤول", "شي واحد"] },
  { id: "thanks", words: ["merci", "choukran", "chokran", "shukran", "baraka", "شكرا", "بارك الله", "الله يخليك", "مرسي"] },
  { id: "hello", words: ["bonjour", "salut", "salam", "slm", "bonsoir", "hello", "cc", "السلام", "سلام", "مرحبا", "صباح الخير", "مسا الخير"] },
];

// Manières courantes d'écrire les villes en darija ou en abrégé.
const CITY_ALIASES: Record<string, string[]> = {
  casablanca: ["casa", "dar lbida", "dar el beida", "dar bida", "الدار البيضاء", "الدار البيضا", "كازا", "البيضاء"],
  tanger: ["tanja", "tangier", "طنجه"],
  rabat: ["rbat", "الرباط"],
  marrakech: ["marrakch", "mrakech", "mrakch", "marrakesh", "مراكش"],
  fes: ["fas", "fez", "فاس"],
  meknes: ["meknas", "mknas", "مكناس"],
  oujda: ["wjda", "ojda", "وجده"],
  tetouan: ["tetwan", "titwan", "تطوان"],
  kenitra: ["qnitra", "knitra", "القنيطره"],
  sale: ["sla", "سلا"],
  agadir: ["اكادير"],
  "el-jadida": ["jdida", "eljadida", "الجديده"],
  mohammedia: ["mohamadia", "fdala", "المحمديه"],
  "beni-mellal": ["beni mellal", "bni mellal", "بني ملال"],
  nador: ["الناظور"],
  laayoune: ["layoune", "el aaiun", "العيون"],
  temara: ["tmara", "تماره"],
  safi: ["asfi", "اسفي"],
  khouribga: ["khribga", "خريبكه"],
  settat: ["stat", "سطات"],
  berrechid: ["brchid", "برشيد"],
};

type CityHit = { slug: string; name_fr: string; name_ar: string };
const CITY_INDEX: { key: string; city: CityHit }[] = DEFAULT_CITIES.flatMap((c) => {
  const keys = [c.name_fr, c.name_ar, c.slug.replace(/-/g, " "), ...(CITY_ALIASES[c.slug] ?? [])];
  return keys.map((k) => ({ key: norm(k).trim(), city: c })).filter((x) => x.key.length >= 3);
}).sort((a, b) => b.key.length - a.key.length);

export function findCity(text: string): CityHit | null {
  const t = norm(text);
  return CITY_INDEX.find((x) => t.includes(` ${x.key} `))?.city ?? null;
}

const T = {
  fr: {
    hello: "Bonjour ! Je réponds aux questions sur Ambulance Proche. Pour une urgence vitale, appelez le 15.",
    chips: ["Ambulance près de moi", "Urgence", "Prix d'une ambulance", "Inscrire ma société"],
    emergency: `Urgence vitale (personne inconsciente, qui respire mal, accident grave) : appelez tout de suite la Protection Civile au ${CIVIL_PROTECTION_NUMBER}. Pour une ambulance privée, la carte montre les sociétés les plus proches, et l'appel va directement chez elles.`,
    call15: `Appeler le ${CIVIL_PROTECTION_NUMBER}`,
    nearMe: "Ambulances près de moi",
    near: "Sur l'accueil, appuyez sur « Me localiser » : les sociétés d'ambulance les plus proches s'affichent, triées par distance. Vous pouvez aussi choisir votre ville. L'appel ou le WhatsApp va directement à la société, sans intermédiaire.",
    cities: "Choisir une ville",
    city: "Voici la page des ambulances à {city} : sociétés, numéros et conseils.",
    seeCity: "Ambulances à {city}",
    price: "Chaque société fixe son prix, selon la distance, le type d'ambulance (simple, médicalisée, réanimation) et l'heure. Le site ne fixe aucun prix. Appelez ou écrivez sur WhatsApp à 2 ou 3 sociétés pour comparer avant le départ.",
    free: "Oui, Ambulance Proche est gratuit pour vous, et le site ne prend aucune commission. Vous payez seulement le transport, directement à la société.",
    plans: `Pour les sociétés d'ambulance : Gratuit pour 1 ambulance ; Pro de 2 à 5 ambulances à ${PLANS[1].price} DH par mois ; Flotte de 6 à 10 à ${PLANS[2].price} DH ; Grand, plus de 10, à ${PLANS[3].perVehicle} DH par ambulance. Le premier mois est offert.`,
    signup: "Créez un compte dans l'Espace sociétés, puis ajoutez votre société. Elle apparaît dans l'annuaire après vérification, avec le premier mois offert. La formule Gratuit couvre 1 ambulance.",
    signupBtn: "Inscrire ma société",
    software: "Chaque société a un espace de gestion : ambulances, chauffeurs, documents avec alertes avant expiration (assurance, visite technique, vignette, autorisation), vidange, courses, clients, devis et factures, statistiques et application chauffeur.",
    driver: "Le chauffeur se connecte avec son numéro de téléphone et le mot de passe que lui donne son responsable (Espace sociétés, onglet Chauffeurs). Il voit ses courses, démarre et termine, et met l'ambulance en ligne.",
    loginBtn: "Connexion",
    password: "Pour vous connecter, utilisez votre email ou votre téléphone. Mot de passe oublié ? Demandez un nouveau lien. Un chauffeur demande un nouveau mot de passe à son responsable.",
    forgotBtn: "Mot de passe oublié",
    report: "Un numéro faux ou une fiche à corriger ? En bas de la fiche de la société, ouvrez « Un problème sur cette fiche ? » et envoyez le nouveau numéro ou votre demande. Nous vérifions avant de modifier.",
    request: "Sur la carte, les ambulances en ligne apparaissent en direct. Appuyez sur « Demander » : votre téléphone et votre position partent chez cette société, et vous suivez l'ambulance jusqu'à son arrivée. Votre position n'est enregistrée que si vous envoyez une demande.",
    distance: "Beaucoup de sociétés font les trajets entre villes, vers l'aéroport et le rapatriement. Choisissez la ville de départ, puis appelez les sociétés pour le prix et l'heure.",
    types: "Les sociétés proposent selon les cas : transport sanitaire simple, ambulance médicalisée, réanimation, inter-villes, rapatriement, transport dialyse et couverture d'événements. Les services de chaque société sont écrits sur sa fiche.",
    how: "C'est simple : 1) autorisez la localisation, 2) choisissez une société selon la distance et les services, 3) appelez ou écrivez sur WhatsApp, directement à la société.",
    human: "Vous pouvez écrire à l'équipe d'Ambulance Proche sur WhatsApp. Pour une urgence, appelez le 15.",
    humanMail: "Vous pouvez écrire à l'équipe d'Ambulance Proche par email. Pour une urgence, appelez le 15.",
    humanNone: "Le contact de l'équipe n'est pas encore affiché sur le site. Pour une urgence, appelez le 15 ; pour une ambulance, appelez directement une société de la liste.",
    thanks: "Avec plaisir. Bon courage, et prompt rétablissement à la personne transportée.",
    fallback: "Je n'ai pas la réponse à cette question. Essayez un de ces sujets, ou écrivez à l'équipe.",
    fallbackNoWa: "Je n'ai pas la réponse à cette question. Essayez un de ces sujets.",
    wa: "Écrire sur WhatsApp",
    mail: "Envoyer un email",
    home: "Accueil",
    waText: "Bonjour, j'ai une question depuis ambulances.ma : ",
  },
  ar: {
    hello: "السلام! كنجاوب على الأسئلة على إسعاف قريب. فحالة الخطر على الحياة، عيط للـ 15.",
    chips: ["إسعاف قريب مني", "حالة مستعجلة", "شحال الثمن", "نسجل الشركة ديالي"],
    emergency: `إلا كان الخطر على الحياة (شي واحد مغمى عليه، ما كيتنفسش مزيان، حادثة خطيرة): عيط دابا للوقاية المدنية فـ ${CIVIL_PROTECTION_NUMBER}. وباش تلقى إسعاف خاص، الخريطة كتبين الشركات القريبة ليك، والمكالمة كتمشي ليهم نيشان.`,
    call15: `عيط لـ ${CIVIL_PROTECTION_NUMBER}`,
    nearMe: "الإسعاف القريب مني",
    near: "فالصفحة الرئيسية، ضغط على «حدد موقعي»: كيبانو شركات الإسعاف القريبة مرتبين حسب المسافة. تقدر حتى تختار المدينة ديالك. المكالمة ولا الواتساب كيمشيو نيشان للشركة، بلا وسيط.",
    cities: "ختار المدينة",
    city: "هاهي صفحة الإسعاف فـ {city}: الشركات، الأرقام والنصائح.",
    seeCity: "الإسعاف فـ {city}",
    price: "كل شركة كتحدد الثمن ديالها، حسب المسافة، نوع الإسعاف (عادي، مجهز طبيا، إنعاش) والوقت. الموقع ما كيحددش حتى ثمن. عيط ولا كتب فالواتساب لجوج ولا تلاتة ديال الشركات باش تقارن قبل ما تخرج.",
    free: "إيه، إسعاف قريب فابور ليك، والموقع ما كياخد حتى عمولة. كتخلص غير النقل، نيشان للشركة.",
    plans: `لشركات الإسعاف: Gratuit فابور لإسعاف وحدة؛ Pro من 2 حتى 5 بـ ${PLANS[1].price} درهم فالشهر؛ Flotte من 6 حتى 10 بـ ${PLANS[2].price} درهم؛ Grand كثر من 10 بـ ${PLANS[3].perVehicle} درهم لكل إسعاف. الشهر الأول فابور.`,
    signup: "دير حساب فـ «فضاء الشركات» وزيد الشركة ديالك. كتبان فالدليل من بعد التأكد، والشهر الأول فابور. الباقة Gratuit كتغطي إسعاف وحدة.",
    signupBtn: "نسجل الشركة",
    software: "كل شركة عندها فضاء التسيير: السيارات، الشيفورات، الوراق مع تنبيه قبل ما يساليو (التأمين، الفيزيت، الفينيت، الرخصة)، الفيدونج، الرحلات، الزبناء، الديفي والفاتورات، الإحصائيات والتطبيق ديال الشيفور.",
    driver: "الشيفور كيدخل بالرقم ديال التيليفون وكلمة السر اللي كيعطيه المسؤول ديالو (فضاء الشركات، قسم الشيفورات). كيشوف الرحلات ديالو، كيبدا وكيسالي، وكيدير الإسعاف أونلاين.",
    loginBtn: "الدخول",
    password: "باش تدخل، استعمل الإيميل ولا التيليفون ديالك. نسيتي كلمة السر؟ طلب رابط جديد. الشيفور كيطلب كلمة سر جديدة من المسؤول ديالو.",
    forgotBtn: "نسيت كلمة السر",
    report: "الرقم غالط ولا شي صفحة خاصها تصحيح؟ لتحت فالصفحة ديال الشركة، حل «شي مشكل فهاد الصفحة؟» وصيفط الرقم الجديد ولا الطلب ديالك. كنتأكدو قبل ما نبدلو.",
    request: "فالخريطة، الإسعاف اللي أونلاين كيبان مباشرة. ضغط على «اطلب»: الرقم والموقع ديالك كيمشيو لهاد الشركة، وكتبع الإسعاف حتى يوصل. الموقع ديالك ما كيتسجلش إلا إلا صيفطتي طلب.",
    distance: "بزاف ديال الشركات كيديرو النقل بين المدن، للمطار والترحيل. ختار المدينة اللي غادي تخرج منها، وعيط للشركات على الثمن والوقت.",
    types: "الشركات كيقدمو حسب الحالة: نقل صحي عادي، إسعاف مجهز طبيا، إنعاش، بين المدن، ترحيل، نقل الدياليز وتغطية الحفلات. الخدمات ديال كل شركة مكتوبين فالصفحة ديالها.",
    how: "ساهلة: 1) خلي الموقع يعرف بلاصتك، 2) ختار شركة حسب المسافة والخدمات، 3) عيط ولا كتب فالواتساب، نيشان للشركة.",
    human: "تقدر تكتب للفريق ديال إسعاف قريب فالواتساب. فحالة مستعجلة، عيط للـ 15.",
    humanMail: "تقدر تكتب للفريق ديال إسعاف قريب فالإيميل. فحالة مستعجلة، عيط للـ 15.",
    humanNone: "التواصل مع الفريق مازال ما كاينش فالموقع. فحالة مستعجلة، عيط للـ 15؛ وباش تلقى إسعاف، عيط نيشان لشي شركة من اللائحة.",
    thanks: "مرحبا. الله يعاونك، والشفاء للمريض إن شاء الله.",
    fallback: "ما عنديش الجواب على هاد السؤال. جرب شي موضوع من هادو، ولا كتب للفريق.",
    fallbackNoWa: "ما عنديش الجواب على هاد السؤال. جرب شي موضوع من هادو.",
    wa: "كتب فالواتساب",
    mail: "صيفط إيميل",
    home: "الصفحة الرئيسية",
    waText: "السلام، عندي سؤال من ambulances.ma: ",
  },
} as const;

export const texts = (l: Locale) => T[l];

export type Contact = { whatsapp: string | null; email: string };

function contactActions(l: Locale, c: Contact, question: string): Action[] {
  const t = T[l];
  if (c.whatsapp) return [{ kind: "wa", label: t.wa, href: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.waText + question)}` }];
  if (c.email) return [{ kind: "link", label: t.mail, href: `mailto:${c.email}` }];
  return [];
}

/** Réponse à une question. La langue suit la page, sauf si la personne écrit en arabe. */
export function answer(question: string, pageLocale: Locale, c: Contact): { answer: Answer; locale: Locale } {
  const l: Locale = hasArabic(question) ? "ar" : pageLocale;
  const t = T[l];
  const q = norm(question);
  const base = `/${l}`;
  const city = findCity(question);
  const cityName = city ? (l === "ar" ? city.name_ar : city.name_fr) : "";
  const cityAction: Action[] = city ? [{ kind: "link", label: t.seeCity.replace("{city}", cityName), href: `${base}/ville/${city.slug}` }] : [];
  const scores = INTENTS.map((i) => ({ id: i.id, n: i.words.filter((w) => hit(q, w)).length })).filter((x) => x.n > 0);
  const has = (id: string) => scores.some((s) => s.id === id);
  // La question précise l'emporte sur les mots généraux (« ambulance », « comment »).
  const general = new Set(["near", "how", "hello"]);
  // Une question sur l'abonnement des sociétés n'est pas une question sur le prix d'un transport.
  const best = has("plans") && has("price") ? "plans" : [...scores].sort((a, b) => (general.has(a.id) ? 1 : 0) - (general.has(b.id) ? 1 : 0) || b.n - a.n)[0]?.id;

  const a = (text: string, actions: Action[] = []): { answer: Answer; locale: Locale } => ({ answer: { text, actions }, locale: l });

  if (has("emergency")) return a(t.emergency, [{ kind: "tel", label: t.call15, href: `tel:${CIVIL_PROTECTION_NUMBER}` }, ...(cityAction.length ? cityAction : [{ kind: "link" as const, label: t.nearMe, href: base }])]);
  switch (best) {
    case "price": return a(t.price, cityAction.length ? cityAction : [{ kind: "link", label: t.nearMe, href: base }]);
    case "free": return a(t.free);
    case "plans": return a(t.plans, [{ kind: "link", label: t.signupBtn, href: `${base}/inscription` }]);
    case "signup": return a(t.signup, [{ kind: "link", label: t.signupBtn, href: `${base}/inscription` }]);
    case "software": return a(t.software, [{ kind: "link", label: t.signupBtn, href: `${base}/inscription` }]);
    case "driver": return a(t.driver, [{ kind: "link", label: t.loginBtn, href: `${base}/connexion` }]);
    case "password": return a(t.password, [{ kind: "link", label: t.forgotBtn, href: `${base}/mot-de-passe-oublie` }, { kind: "link", label: t.loginBtn, href: `${base}/connexion` }]);
    case "report": return a(t.report, contactActions(l, c, question));
    case "request": return a(t.request, [{ kind: "link", label: t.nearMe, href: base }]);
    case "distance": return a(t.distance, cityAction.length ? cityAction : [{ kind: "link", label: t.cities, href: `${base}#villes` }]);
    case "types": return a(t.types, cityAction);
    case "human": return a(c.whatsapp ? t.human : c.email ? t.humanMail : t.humanNone, contactActions(l, c, question));
    case "thanks": return a(t.thanks);
  }
  if (city) return a(t.city.replace("{city}", cityName), cityAction);
  if (best === "near") return a(t.near, [{ kind: "link", label: t.nearMe, href: base }, { kind: "link", label: t.cities, href: `${base}#villes` }]);
  if (best === "how") return a(t.how, [{ kind: "link", label: t.nearMe, href: base }]);
  if (best === "hello") return { answer: { text: t.hello, chips: [...t.chips] }, locale: l };
  const actions = contactActions(l, c, question);
  return { answer: { text: actions.length ? t.fallback : t.fallbackNoWa, actions, chips: [...t.chips] }, locale: l };
}
