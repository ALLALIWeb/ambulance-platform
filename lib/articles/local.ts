import type { Locale } from "@/lib/constants";
import { DEFAULT_CITIES } from "@/lib/cities-data";
import type { Block, CityArticle } from ".";

type Text = Record<Locale, string>;

/** Ville sans guide complet : province, hôpitaux publics et sources relevés le 2 janvier 2027. */
export type LocalFacts = {
  province: Text | null;
  region: Text | null;
  about: Text | null;
  /** city : ville où se trouve l'hôpital (sert à calculer la distance). */
  hospitals: { fr: string; ar: string; city: string }[];
  sources: { label: string; url: string }[];
};

const UPDATED = "2027-01-02";
const NUMBERS_SOURCE = { label: "Numéros d'urgence : Ambassade de France au Maroc", url: "https://ma.diplomatie.gouv.fr/fr/urgence" };
const IMAGE = "/images/ambulance-equipement.webp";

const simple = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]+/g, " ").trim();
const BY_NAME = new Map(DEFAULT_CITIES.map((c) => [simple(c.name_fr), c]));

/** Distance à vol d'oiseau, en km arrondis à 5 km. */
function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  const d = 2 * 6371 * Math.asin(Math.sqrt(x));
  return Math.max(5, Math.round(d / 5) * 5);
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const noNote = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, "").trim();
const regionFr = (r: string) => {
  const x = r.replace(/^région\s+(de\s+|du\s+|d')?/i, "").trim();
  return x === "Oriental" ? "la région de l'Oriental" : `la région ${x}`;
};

export function buildLocalArticle(slug: string, f: LocalFacts): Record<Locale, CityArticle> | null {
  const city = DEFAULT_CITIES.find((c) => c.slug === slug);
  if (!city || f.hospitals.length === 0) return null;
  const hospitals = f.hospitals.map((h) => {
    const at = BY_NAME.get(simple(h.city));
    const dist = at && at.slug !== slug ? km(city, at) : null;
    return { ...h, dist };
  });
  const nearby = DEFAULT_CITIES.filter((c) => c.slug !== slug)
    .map((c) => ({ c, d: km(city, c) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 6);
  const specialist = hospitals.filter((h) => h.dist && /CHU|régional|regional/i.test(h.fr));
  return { fr: french(city.name_fr, slug, f, hospitals, nearby, specialist), ar: arabic(city.name_ar, slug, f, hospitals, nearby, specialist) };
}

type H = LocalFacts["hospitals"][number] & { dist: number | null };
type N = { c: (typeof DEFAULT_CITIES)[number]; d: number }[];

function french(n: string, slug: string, f: LocalFacts, hospitals: H[], nearby: N, specialist: H[]): CityArticle {
  const prov = f.province ? lower(f.province.fr) : null;
  const where = prov ? `${n} fait partie de la ${prov}${f.region ? `, dans ${regionFr(f.region.fr)}` : ""}.` : "";
  const aboutHasProv = !!(f.about && f.province && simple(f.about.fr).includes(simple(f.province.fr.replace(/^(province|prefecture|préfecture)\s+(de\s+|d')?/i, ""))));
  const intro = [f.about?.fr, aboutHasProv ? "" : where].filter(Boolean).join(" ");
  const h0 = hospitals[0];
  const d = (h: H) => (h.dist ? ` : à environ ${h.dist} km à vol d'oiseau` : "");
  const blocks: Block[] = [
    ...(intro ? [{ p: intro }] : []),
    { p: `Cette page réunit les numéros d'urgence, les hôpitaux publics vers lesquels les malades de ${n} sont orientés et les sociétés d'ambulance qui couvrent la ville et ses environs.` },
    { img: IMAGE, alt: `Ambulance équipée prête à partir, pour un transport depuis ${n}` },
    { id: "numero", h: `Quel numéro appeler pour une ambulance à ${n} ?` },
    { p: "En cas de danger pour la vie, appelez d'abord les secours publics :" },
    { table: { head: ["Service", "Numéro"], rows: [["Protection civile (pompiers, ambulance)", "15"], ["SAMU", "141"], ["Police", "19"], ["Gendarmerie royale (hors ville)", "177"]] } },
    { p: "Personne qui ne répond pas, respiration difficile, douleur forte dans la poitrine, saignement important, accident avec blessé : n'attendez pas. Pour un malade stable, une société privée peut assurer le transport." },
    { id: "hopitaux", h: `Vers quel hôpital aller depuis ${n} ?` },
    { ul: hospitals.map((h) => `${h.fr}${d(h)}.`.replace(/\.\.$/, ".")) },
    { p: "Le médecin de garde décide d'un transfert vers un hôpital plus grand. Pour une clinique privée, téléphonez avant le départ afin de vérifier qu'elle a une place et le service nécessaire." },
    { id: "societes-proches", h: `Sociétés d'ambulance qui couvrent ${n}` },
    { p: `La carte en haut de page montre les ambulances en ligne et les sociétés les plus proches de vous, avec leur distance. Autour de ${n}, la société la plus proche peut se trouver dans une ville voisine : demandez au téléphone le délai d'arrivée et le prix total avant le départ.` },
    { id: "villes-proches", h: `Ambulance dans les villes proches de ${n}` },
    { p: "Distances à vol d'oiseau : par la route, le trajet est plus long." },
    { links: nearby.map(({ c, d: k }) => ({ label: `Ambulance ${c.name_fr} (environ ${k} km)`, href: `/fr/ville/${c.slug}` })) },
    { sources: [...f.sources, NUMBERS_SOURCE] },
    { id: "appel", h: "Que dire au téléphone, et que faire en attendant ?" },
    { img: "/images/appeler-ambulance.webp", alt: "Illustration d'un téléphone qui appelle une ambulance avec la position sur une carte" },
    { ol: ["Donnez l'adresse, l'étage et un repère connu.", "Dites ce qui se passe, l'âge du malade et s'il est conscient.", "Demandez quand l'ambulance peut arriver, qui est à bord et le prix total.", "Préparez la carte nationale, les ordonnances et les médicaments.", "Après un accident, ne déplacez pas le blessé, sauf danger immédiat. Ne lui donnez ni à boire, ni à manger."] },
  ];
  const faq = [
    { q: `Quel est l'hôpital le plus proche de ${n} ?`, a: `D'après nos sources : ${noNote(h0.fr)}${h0.dist ? `, à environ ${h0.dist} km à vol d'oiseau` : ""}. En cas d'urgence vitale, appelez le 15 ou le 141 : les secours savent où vous emmener.` },
    ...(specialist.length ? [{ q: `Où aller pour des soins spécialisés depuis ${n} ?`, a: `Si le médecin demande un transfert, c'est en général vers ${specialist.map((h) => `${noNote(h.fr)} (environ ${h.dist} km à vol d'oiseau)`).join(" ou ")}.` }] : []),
    ...(prov ? [{ q: `Dans quelle province se trouve ${n} ?`, a: where }] : []),
    { q: `Combien coûte une ambulance à ${n} ?`, a: "Chaque société fixe son prix, selon la distance, le type d'ambulance et la présence d'un infirmier ou d'un médecin. Demandez le prix total avant le départ, et un reçu à l'arrivée." },
    { q: `Y a-t-il une ambulance publique à ${n} ?`, a: "Pour les urgences, les secours publics répondent au 15 (Protection civile) et au 141 (SAMU). Les sociétés de la liste sont privées et payantes." },
  ];
  const short = f.province ? ` (${f.province.fr.replace(/^(Province|Préfecture)\s+(de\s+|d')?/, "")})` : "";
  return {
    h1: `Ambulance ${n}`, title: `Ambulance ${n} : numéros d'urgence, hôpital et sociétés`,
    description: `Ambulance à ${n}${short} : numéros 15 et 141, hôpitaux publics les plus proches, sociétés d'ambulance et villes voisines.`,
    image: IMAGE, updated: UPDATED, heading: `Trouver une ambulance à ${n} : le guide`, blocks,
    faqTitle: "Questions fréquentes", faq,
    listTitle: `Sociétés d'ambulance à ${n} : téléphones et adresses`,
    listIntro: `Sociétés relevées à ${n} : {n}. Horaires et notes : fiches Google Maps, quand ils y figurent.`,
  };
}

function arabic(n: string, slug: string, f: LocalFacts, hospitals: H[], nearby: N, specialist: H[]): CityArticle {
  const where = f.province ? `تقع ${n} في ${f.province.ar}${f.region ? `، ${f.region.ar}` : ""}.` : "";
  const aboutHasProv = !!(f.about && f.province && f.about.ar.includes(f.province.ar.replace(/^(إقليم|عمالة)\s+/, "")));
  const intro = [f.about?.ar, aboutHasProv ? "" : where].filter(Boolean).join(" ");
  const h0 = hospitals[0];
  const d = (h: H) => (h.dist ? `، على بعد حوالي ${h.dist} كلم في خط مستقيم` : "");
  const blocks: Block[] = [
    ...(intro ? [{ p: intro }] : []),
    { p: `تجمع هذه الصفحة أرقام الطوارئ، والمستشفيات العمومية التي يوجه إليها مرضى ${n}، وشركات الإسعاف التي تغطي المدينة ونواحيها.` },
    { img: IMAGE, alt: `سيارة إسعاف مجهزة جاهزة للانطلاق من ${n}` },
    { id: "numero", h: `ما هو رقم الإسعاف في ${n}؟` },
    { p: "إذا كانت الحياة في خطر، اتصل أولا بالإسعاف العمومي:" },
    { table: { head: ["المصلحة", "الرقم"], rows: [["الوقاية المدنية (الإطفاء والإسعاف)", "15"], ["المساعدة الطبية المستعجلة SAMU", "141"], ["الشرطة", "19"], ["الدرك الملكي (خارج المدينة)", "177"]] } },
    { p: "شخص لا يجيب، صعوبة في التنفس، ألم قوي في الصدر، نزيف كثير، حادثة فيها جرحى: لا تنتظر. أما إذا كانت حالة المريض مستقرة، فيمكن لشركة خاصة أن تنقله." },
    { id: "hopitaux", h: `إلى أي مستشفى تذهب من ${n}؟` },
    { ul: hospitals.map((h) => `${h.ar}${d(h)}.`) },
    { p: "الطبيب المداوم هو الذي يقرر النقل إلى مستشفى أكبر. بالنسبة للمصحات الخاصة، اتصل قبل الانطلاق للتأكد من وجود مكان ومن توفر المصلحة المطلوبة." },
    { id: "societes-proches", h: `شركات الإسعاف التي تغطي ${n}` },
    { p: `الخريطة في أعلى الصفحة تبين سيارات الإسعاف المتصلة والشركات الأقرب إليك مع المسافة. حول ${n} قد تكون أقرب شركة في مدينة مجاورة: اسأل في الهاتف عن وقت الوصول والثمن الكامل قبل الانطلاق.` },
    { id: "villes-proches", h: `سيارة إسعاف في المدن القريبة من ${n}` },
    { p: "المسافات في خط مستقيم، والطريق أطول." },
    { links: nearby.map(({ c, d: k }) => ({ label: `سيارة إسعاف ${c.name_ar} (حوالي ${k} كلم)`, href: `/ar/ville/${c.slug}` })) },
    { sources: [...f.sources, NUMBERS_SOURCE] },
    { id: "appel", h: "ماذا تقول في الهاتف وماذا تفعل في الانتظار؟" },
    { img: "/images/appeler-ambulance.webp", alt: "رسم لهاتف يتصل بسيارة إسعاف مع الموقع على الخريطة" },
    { ol: ["أعط العنوان والطابق ومكانا معروفا قريبا.", "قل ماذا حدث وكم عمر المريض وهل هو واع.", "اسأل متى تصل السيارة ومن يرافق المريض وكم الثمن الكامل.", "حضر البطاقة الوطنية والوصفات الطبية والأدوية.", "بعد الحادثة لا تحرك المصاب إلا إذا كان هناك خطر مباشر، ولا تعطه أكلا ولا شرابا."] },
  ];
  const faq = [
    { q: `ما هو أقرب مستشفى إلى ${n}؟`, a: `حسب مصادرنا: ${h0.ar}${h0.dist ? `، على بعد حوالي ${h0.dist} كلم في خط مستقيم` : ""}. في الحالات الخطيرة اتصل بالرقم 15 أو 141، فالإسعاف يعرف إلى أين ينقلك.` },
    ...(specialist.length ? [{ q: `أين تذهب للعلاج المتخصص من ${n}؟`, a: `إذا طلب الطبيب النقل، يكون ذلك عادة إلى ${specialist.map((h) => `${h.ar} (حوالي ${h.dist} كلم في خط مستقيم)`).join(" أو ")}.` }] : []),
    ...(where ? [{ q: `في أي إقليم توجد ${n}؟`, a: where }] : []),
    { q: `كم ثمن سيارة الإسعاف في ${n}؟`, a: "كل شركة تحدد ثمنها حسب المسافة ونوع سيارة الإسعاف ووجود ممرض أو طبيب. اسأل عن الثمن الكامل قبل الانطلاق، واطلب وصلا عند الوصول." },
    { q: `هل يوجد إسعاف عمومي في ${n}؟`, a: "في الحالات المستعجلة يجيب الإسعاف العمومي على الرقمين 15 (الوقاية المدنية) و141 (SAMU). أما شركات اللائحة فهي خاصة ومؤدى عنها." },
  ];
  return {
    h1: `سيارة إسعاف ${n}`, title: `سيارة إسعاف ${n}: أرقام الطوارئ والمستشفى والشركات`,
    description: `سيارة إسعاف في ${n}: أرقام الطوارئ 15 و141، أقرب المستشفيات العمومية، شركات الإسعاف والمدن المجاورة.`,
    image: IMAGE, updated: UPDATED, heading: `كيف تجد سيارة إسعاف في ${n}`, blocks,
    faqTitle: "أسئلة متكررة", faq,
    listTitle: `شركات الإسعاف في ${n}: الهواتف والعناوين`,
    listIntro: `عدد الشركات في ${n}: {n}. أوقات العمل والتقييمات من صفحات Google Maps، عندما تكون متوفرة.`,
  };
}
