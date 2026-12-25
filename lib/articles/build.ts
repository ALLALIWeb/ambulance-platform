import type { Locale } from "@/lib/constants";
import type { Block, CityArticle } from ".";

type Text = Record<Locale, string>;
type List = Record<Locale, string[]>;

/** Informations propres à une ville. Le reste de la page (numéros, consignes) est commun. */
export type CityFacts = {
  name: Text;
  intro: Text;
  hospitals: List;
  hospitalNote?: Text;
  areas: Text;
  areaTips: List;
  /** Distances par la route, en km (OpenStreetMap, arrondies). */
  trips: { to: Text; km: number }[];
  tripNote: Text;
  faq: { q: Text; a: Text }[];
  image: string;
  imageAlt: Text;
  sources: { label: string; url: string }[];
};

const UPDATED = "2026-12-25";
const PRICE_SOURCE = { label: "Plafonds à Casablanca : L'Observateur, mars 2026", url: "https://lobservateur.info/article/117690/maroc/socieacuteteacute/transport-sanitaire-casablanca-fait-le-menage" };
const NUMBERS_SOURCE = { label: "Numéros d'urgence : Ambassade de France au Maroc", url: "https://ma.diplomatie.gouv.fr/fr/urgence" };

/** « de Rabat », « d'Agadir » */
const de = (name: string) => (/^[AEIOUÉ]/.test(name) ? `d'${name}` : `de ${name}`);
const range = (km: number) => [7, 9].map((r) => Math.round((km * r) / 10) * 10);

function french(c: CityFacts): CityArticle {
  const n = c.name.fr;
  const far = c.trips[0];
  const [low, high] = range(far.km);
  const blocks: Block[] = [
    { p: c.intro.fr },
    { img: c.image, alt: c.imageAlt.fr },
    { id: "numero", h: `Quel numéro appeler pour une ambulance à ${n} ?` },
    { p: "En cas de danger pour la vie, appelez d'abord les secours publics :" },
    { table: { head: ["Service", "Numéro"], rows: [["Protection civile (pompiers, ambulance)", "15"], ["SAMU", "141"], ["Police", "19"], ["Gendarmerie royale (hors ville)", "177"]] } },
    { p: "Personne qui ne répond pas, respiration difficile, douleur forte dans la poitrine, saignement important, accident avec blessé : n'attendez pas. Pour un malade stable, une société privée de la liste plus bas peut assurer le transport." },
    { id: "hopitaux", h: `Vers quel hôpital aller à ${n} ?` },
    { ul: c.hospitals.fr },
    ...(c.hospitalNote ? [{ p: c.hospitalNote.fr }] : []),
    { p: "Pour une clinique privée, téléphonez avant le départ afin de vérifier qu'elle a une place et le service nécessaire." },
    { id: "quartiers", h: `Ambulance par quartier : ${c.areas.fr}` },
    { ul: c.areaTips.fr },
    { id: "trajets", h: `Ambulance au départ ${de(n)} vers une autre ville` },
    { p: c.tripNote.fr },
    { table: { head: ["Trajet", "Distance"], rows: c.trips.map((x) => [`${n} – ${x.to.fr}`, `environ ${x.km} km`]) } },
    { id: "prix", h: `Prix d'une ambulance à ${n}` },
    { p: `Nous n'avons pas trouvé de tarif officiel publié pour ${n}. Le seul repère récent vient de Casablanca, où un cahier des charges présenté en mars 2026 prévoit au plus 500 DH du domicile à l'hôpital, 400 DH entre deux établissements et 7 à 9 DH par kilomètre hors de la ville.` },
    { p: `Avec ce repère, un trajet ${n} – ${far.to.fr} (environ ${far.km} km) reviendrait à ${low.toLocaleString("fr-FR")} à ${high.toLocaleString("fr-FR")} DH, sans compter le matériel, l'équipe médicale ou un retour. C'est une estimation, pas un tarif : demandez le prix total et un reçu avant le départ.` },
    { sources: [...c.sources, NUMBERS_SOURCE, PRICE_SOURCE] },
    { id: "appel", h: "Que dire au téléphone, et que faire en attendant ?" },
    { img: "/images/appeler-ambulance.webp", alt: "Illustration d'un téléphone qui appelle une ambulance avec la position sur une carte" },
    { ol: ["Donnez l'adresse, l'étage et un repère connu.", "Dites ce qui se passe, l'âge du malade et s'il est conscient.", "Demandez quand l'ambulance peut arriver, qui est à bord et le prix total.", "Préparez la carte nationale, les ordonnances et les médicaments.", "Après un accident, ne déplacez pas le blessé, sauf danger immédiat. Ne lui donnez ni à boire, ni à manger."] },
  ];
  return {
    h1: `Ambulance ${n}`, title: `Ambulance ${n} : numéros, hôpitaux et prix`,
    description: `Ambulance à ${n} : numéros d'urgence 15 et 141, sociétés privées avec téléphone et adresse, hôpitaux, quartiers et prix à prévoir.`,
    image: c.image, updated: UPDATED, heading: `Trouver une ambulance à ${n} : le guide`, blocks,
    faqTitle: "Questions fréquentes",
    faq: [
      ...c.faq.map((f) => ({ q: f.q.fr, a: f.a.fr })),
      { q: `Y a-t-il une ambulance publique à ${n} ?`, a: "Pour les urgences, les secours publics répondent au 15 (Protection civile) et au 141 (SAMU). Les sociétés de la liste sont privées et payantes." },
    ],
    listTitle: `Sociétés d'ambulance à ${n} : téléphones et adresses`,
    listIntro: `Sociétés relevées à ${n} : {n}. Horaires et notes : fiches Google Maps du 25 décembre 2026, quand ils y figurent.`,
  };
}

function arabic(c: CityFacts): CityArticle {
  const n = c.name.ar;
  const far = c.trips[0];
  const [low, high] = range(far.km);
  const blocks: Block[] = [
    { p: c.intro.ar },
    { img: c.image, alt: c.imageAlt.ar },
    { id: "numero", h: `ما هو رقم الإسعاف في ${n}؟` },
    { p: "إذا كانت الحياة في خطر، اتصل أولا بالإسعاف العمومي:" },
    { table: { head: ["المصلحة", "الرقم"], rows: [["الوقاية المدنية (الإطفاء والإسعاف)", "15"], ["المساعدة الطبية المستعجلة SAMU", "141"], ["الشرطة", "19"], ["الدرك الملكي (خارج المدينة)", "177"]] } },
    { p: "شخص لا يجيب، صعوبة في التنفس، ألم قوي في الصدر، نزيف كثير، حادثة فيها جرحى: لا تنتظر. أما إذا كانت حالة المريض مستقرة، فيمكن لشركة خاصة من اللائحة أسفله أن تنقله." },
    { id: "hopitaux", h: `إلى أي مستشفى تذهب في ${n}؟` },
    { ul: c.hospitals.ar },
    ...(c.hospitalNote ? [{ p: c.hospitalNote.ar }] : []),
    { p: "بالنسبة للمصحات الخاصة، اتصل قبل الانطلاق للتأكد من وجود مكان ومن توفر المصلحة المطلوبة." },
    { id: "quartiers", h: `الإسعاف حسب الأحياء: ${c.areas.ar}` },
    { ul: c.areaTips.ar },
    { id: "trajets", h: `سيارة إسعاف من ${n} إلى مدينة أخرى` },
    { p: c.tripNote.ar },
    { table: { head: ["المسار", "المسافة"], rows: c.trips.map((x) => [`${n} – ${x.to.ar}`, `حوالي ${x.km} كلم`]) } },
    { id: "prix", h: `ثمن سيارة الإسعاف في ${n}` },
    { p: `لم نجد تعريفة رسمية منشورة خاصة بمدينة ${n}. المرجع الوحيد الحديث يأتي من الدار البيضاء، حيث يقترح دفتر تحملات قدم في مارس 2026 سقفا قدره 500 درهم من المنزل إلى المستشفى، و400 درهم بين مؤسستين، ومن 7 إلى 9 دراهم للكيلومتر خارج المدينة.` },
    { p: `بهذا المرجع يكون ثمن مسار ${n} – ${far.to.ar} (حوالي ${far.km} كلم) بين ${low} و${high} درهم، دون احتساب الأجهزة أو الطاقم الطبي أو الرجوع. هذا تقدير وليس تعريفة، فاطلب الثمن الكامل ووصلا قبل الانطلاق.` },
    { sources: [...c.sources, NUMBERS_SOURCE, PRICE_SOURCE] },
    { id: "appel", h: "ماذا تقول في الهاتف وماذا تفعل في الانتظار؟" },
    { img: "/images/appeler-ambulance.webp", alt: "رسم لهاتف يتصل بسيارة إسعاف مع الموقع على الخريطة" },
    { ol: ["أعط العنوان والطابق ومكانا معروفا قريبا.", "قل ماذا حدث وكم عمر المريض وهل هو واع.", "اسأل متى تصل السيارة ومن يرافق المريض وكم الثمن الكامل.", "حضر البطاقة الوطنية والوصفات الطبية والأدوية.", "بعد الحادثة لا تحرك المصاب إلا إذا كان هناك خطر مباشر، ولا تعطه أكلا ولا شرابا."] },
  ];
  return {
    h1: `سيارة إسعاف ${n}`, title: `سيارة إسعاف ${n}: الأرقام والمستشفيات والأثمنة`,
    description: `سيارة إسعاف في ${n}: أرقام الطوارئ 15 و141، شركات خاصة بالهاتف والعنوان، المستشفيات والأحياء والثمن المتوقع.`,
    image: c.image, updated: UPDATED, heading: `كيف تجد سيارة إسعاف في ${n}`, blocks,
    faqTitle: "أسئلة متكررة",
    faq: [
      ...c.faq.map((f) => ({ q: f.q.ar, a: f.a.ar })),
      { q: `هل يوجد إسعاف عمومي في ${n}؟`, a: "في الحالات المستعجلة يجيب الإسعاف العمومي على الرقمين 15 (الوقاية المدنية) و141 (SAMU). أما شركات اللائحة فهي خاصة ومؤدى عنها." },
    ],
    listTitle: `شركات الإسعاف في ${n}: الهواتف والعناوين`,
    listIntro: `عدد الشركات في ${n}: {n}. أوقات العمل والتقييمات من صفحات Google Maps بتاريخ 25 دجنبر 2026، عندما تكون متوفرة.`,
  };
}

export const buildArticle = (c: CityFacts): Record<Locale, CityArticle> => ({ fr: french(c), ar: arabic(c) });
