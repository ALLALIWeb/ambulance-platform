import type { Locale } from "@/lib/constants";
import type { Block, CityArticle } from ".";

/**
 * Sections en plus pour les grandes villes les plus disputées : prix, types d'ambulance, aéroport, nouveautés.
 * Faits relevés le 2 janvier 2027, chacun avec sa source. Un prix publié n'existe que pour Casablanca (projet).
 */
type Extra = { blocks: Block[]; faq: { q: string; a: string }[] };
type Src = { label: string; url: string };

const S = {
  types: { label: "Types d'ambulance : Médias24, 1er avril 2026", url: "https://medias24.com/2026/04/01/transport-sanitaire-a-casablanca-les-ambulanciers-alertent-sur-les-failles-critiques-du-futur-cahier-des-charges-1652321/" },
  casaDraft: { label: "Projet de cahier des charges de Casablanca : Médias24, 26 mars 2026", url: "https://medias24.com/2026/03/26/transport-sanitaire-a-casablanca-le-projet-de-cahier-des-charges-suscite-deja-des-reserves-1648925/" },
  ansam: { label: "Prix cités par l'ANSAM : Médias24, janvier 2023", url: "https://medias24.com/2023/01/26/ambulance-le-racolage-des-malades-commissionne-jusqua-10-000-dh-par-patient-a-casablanca/" },
  receipt: { label: "Tarif affiché et reçu : Hespress", url: "https://www.hespress.com/541626-541626.html" },
  ibnRochd: { label: "Urgences du CHU Ibn Rochd : Le360", url: "https://fr.le360.ma/societe/equipes-en-nombre-247-equipements-de-pointe-et-flux-contenus-le-nouveau-visage-des-urgences-du-chu_ML3TH3XWO5GSDPY7UFOLEFDJ7E/" },
  casaNetwork: { label: "Réseau des urgences Casablanca-Settat : Médias24, 31 décembre 2026", url: "https://medias24.com/2026/12/31/casablanca-settat-reorganise-la-prise-en-charge-des-urgences-medicales-1809155/" },
  rabatSamu: { label: "SAMU nouvelle génération Rabat-Salé-Kénitra : Médias24, 30 mars 2026", url: "https://medias24.com/2026/03/30/urgences-pour-accelerer-les-transferts-de-patients-la-region-rabat-sale-kenitra-lance-un-samu-nouvelle-generation-1650775/" },
  tangerChu: { label: "CHU Mohammed VI de Tanger : Médias24, avril 2023", url: "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/" },
  fesCardio: { label: "Institut de cardiologie du CHU Hassan II : La Vie éco", url: "https://www.lavieeco.com/au-royaume/fes-ait-taleb-lance-des-services-vitaux-au-chu-hassan-ii/" },
  airCasa: { label: "Aéroport Mohammed V : ONDA", url: "https://www.onda.ma/en/Our-Airports/Casablanca-Mohammed-V-Airport/Access-Facilitations/By-road" },
  airRabat: { label: "Aéroport de Rabat-Salé : Wikipédia", url: "https://en.wikipedia.org/wiki/Rabat_Airport" },
  airMarrakech: { label: "Aéroport Marrakech-Menara : World Travel Guide", url: "https://www.worldtravelguide.net/guides/africa/morocco/marrakech/marrakech-menara-airport/" },
  airTanger: { label: "Aéroport Tanger Ibn Battouta : ONDA", url: "https://www.onda.ma/en/Our-Airports/Tanger-Ibn-Battouta-Airport/The-region" },
  airFes: { label: "Aéroport Fès-Saïss : ONDA", url: "https://onda.ma/en/Our-Airports/Fez-Saiss-Airport/The-region" },
  airAgadir: { label: "Aéroport Agadir Al Massira : ONDA", url: "https://www.onda.ma/en/aeroports/agadir-al-massira" },
} satisfies Record<string, Src>;

type City = { name: Record<Locale, string>; airport: Record<Locale, string>; airSrc: Src; news?: { fr: string[]; ar: string[]; src: Src[] } };

const CITIES: Record<string, City> = {
  casablanca: {
    name: { fr: "Casablanca", ar: "الدار البيضاء" },
    airport: { fr: "L'aéroport Mohammed V se trouve à Nouaceur, à 27 km au sud-ouest du centre de Casablanca : comptez 30 à 50 minutes de route selon la circulation.", ar: "يوجد مطار محمد الخامس بالنواصر، على بعد 27 كلم جنوب غرب وسط الدار البيضاء، والطريق تستغرق ما بين 30 و50 دقيقة حسب حركة السير." },
    airSrc: S.airCasa,
    news: {
      fr: ["Le nouveau service des urgences du CHU Ibn Rochd, ouvert en septembre 2024, fonctionne 24h/24 et reçoit en moyenne 300 patients par jour.", "Depuis le 31 décembre 2026, un réseau des urgences de la région Casablanca-Settat coordonne les orientations et les transferts entre hôpitaux selon la gravité."],
      ar: ["مصلحة المستعجلات الجديدة بالمركز الاستشفائي الجامعي ابن رشد، المفتوحة منذ شتنبر 2024، تعمل 24 ساعة على 24 وتستقبل في المتوسط 300 مريض في اليوم.", "منذ 31 دجنبر 2026، تنسق شبكة جهوية للمستعجلات بجهة الدار البيضاء سطات توجيه المرضى ونقلهم بين المستشفيات حسب خطورة الحالة."],
      src: [S.ibnRochd, S.casaNetwork],
    },
  },
  rabat: {
    name: { fr: "Rabat", ar: "الرباط" },
    airport: { fr: "L'aéroport de Rabat-Salé est à environ 8 km à l'est-nord-est de Rabat.", ar: "يقع مطار الرباط سلا على بعد حوالي 8 كلم شرق شمال الرباط." },
    airSrc: S.airRabat,
    news: {
      fr: ["Depuis mars 2026, la région Rabat-Salé-Kénitra teste un SAMU nouvelle génération : 16 nouvelles bases SMUR, 26 ambulances équipées et un centre d'appels joignable au 141."],
      ar: ["منذ مارس 2026، تجرب جهة الرباط سلا القنيطرة جيلا جديدا من SAMU: 16 قاعدة جديدة للتدخل الطبي المستعجل، و26 سيارة إسعاف مجهزة، ومركز نداء يجيب على الرقم 141."],
      src: [S.rabatSamu],
    },
  },
  marrakech: {
    name: { fr: "Marrakech", ar: "مراكش" },
    airport: { fr: "L'aéroport Marrakech-Menara est à environ 6 km au sud-ouest du centre-ville.", ar: "يقع مطار مراكش المنارة على بعد حوالي 6 كلم جنوب غرب وسط المدينة." },
    airSrc: S.airMarrakech,
  },
  tanger: {
    name: { fr: "Tanger", ar: "طنجة" },
    airport: { fr: "L'aéroport Tanger Ibn Battouta est à 11 km de la ville.", ar: "يقع مطار طنجة ابن بطوطة على بعد 11 كلم من المدينة." },
    airSrc: S.airTanger,
    news: {
      fr: ["Le CHU Mohammed VI de Tanger, inauguré en avril 2023 à Gueznaya, compte 797 lits et un pôle Urgences et Réanimation."],
      ar: ["المركز الاستشفائي الجامعي محمد السادس بطنجة، الذي دشن في أبريل 2023 بكزناية، يضم 797 سريرا وقطبا للمستعجلات والإنعاش."],
      src: [S.tangerChu],
    },
  },
  fes: {
    name: { fr: "Fès", ar: "فاس" },
    airport: { fr: "L'aéroport Fès-Saïss est à environ 12 km au sud de Fès.", ar: "يقع مطار فاس سايس على بعد حوالي 12 كلم جنوب فاس." },
    airSrc: S.airFes,
    news: {
      fr: ["Au CHU Hassan II, un Institut de cardiologie avec une unité douleur thoracique est en service depuis octobre 2024."],
      ar: ["في المركز الاستشفائي الجامعي الحسن الثاني، يعمل منذ أكتوبر 2024 معهد لأمراض القلب فيه وحدة لآلام الصدر."],
      src: [S.fesCardio],
    },
  },
  agadir: {
    name: { fr: "Agadir", ar: "أكادير" },
    airport: { fr: "L'aéroport Agadir Al Massira est à 25 km de la ville.", ar: "يقع مطار أكادير المسيرة على بعد 25 كلم من المدينة." },
    airSrc: S.airAgadir,
  },
};

function types(l: Locale): Block[] {
  return l === "fr"
    ? [
        { id: "types", h: "Quel type d'ambulance demander ?" },
        { ul: ["Type A, dite médicalisée : pour les cas lourds.", "Type B : pour les cas légers.", "Type C : transport assis, par exemple pour la dialyse, la chimiothérapie ou la rééducation."] },
        { p: "Ce sont les catégories qu'emploient les professionnels du secteur. Décrivez l'état du malade au téléphone : la société vous dira quel véhicule elle envoie, et s'il y a un infirmier ou un médecin à bord." },
        { sources: [S.types] },
      ]
    : [
        { id: "types", h: "ما نوع سيارة الإسعاف التي تطلبها؟" },
        { ul: ["النوع A، أي المجهزة طبيا: للحالات الصعبة.", "النوع B: للحالات الخفيفة.", "النوع C: نقل المريض جالسا، مثلا لحصص تصفية الدم أو العلاج الكيميائي أو الترويض."] },
        { p: "هذه هي الأصناف التي يستعملها مهنيو القطاع. صف حالة المريض في الهاتف، وستخبرك الشركة بنوع السيارة التي ترسلها، وهل يرافقها ممرض أو طبيب." },
        { sources: [S.types] },
      ];
}

function price(slug: string, c: City, l: Locale): Block[] {
  const n = c.name[l];
  if (slug === "casablanca") {
    return l === "fr"
      ? [
          { id: "prix", h: "Combien coûte une ambulance à Casablanca ?" },
          { p: "Il n'existe pas encore de tarif unique appliqué par toutes les sociétés. En mars 2026, la commune de Casablanca a présenté un projet de cahier des charges avec des plafonds : 500 DH du domicile vers une clinique ou un hôpital, 400 DH d'un hôpital vers une clinique. Hors de Casablanca, le projet prévoit 9 DH par km pour un aller-retour de moins de 100 km, 8 DH entre 100 et 200 km, et 7 DH au-delà. Au 1er avril 2026, ce texte était encore un projet." },
          { p: "En 2023, l'association des ambulanciers privés (ANSAM) citait ces prix pratiqués en ville : 250 à 350 DH pour un transfert simple, environ 500 DH avec oxygène, 600 à 700 DH avec un infirmier, et jusqu'à 2 000 DH pour un transport médicalisé avec médecin." },
          { ul: ["Demandez le prix total avant le départ, oxygène et accompagnant compris.", "La commune demande aux sociétés d'afficher le tarif dans l'ambulance et au siège, et de remettre un reçu pour chaque transport : demandez-le.", "Choisissez vous-même l'hôpital ou la clinique. Si on vous conseille d'en changer en route, vous pouvez garder votre choix."] },
          { sources: [S.casaDraft, S.ansam, S.receipt] },
        ]
      : [
          { id: "prix", h: "كم ثمن سيارة الإسعاف في الدار البيضاء؟" },
          { p: "لا توجد بعد تسعيرة موحدة تطبقها كل الشركات. في مارس 2026 قدمت جماعة الدار البيضاء مشروع دفتر تحملات يحدد سقفا للأثمنة: 500 درهم من المنزل إلى مصحة أو مستشفى، و400 درهم من مستشفى إلى مصحة. وخارج الدار البيضاء يقترح المشروع 9 دراهم للكيلومتر في رحلة ذهاب وإياب أقل من 100 كلم، و8 دراهم ما بين 100 و200 كلم، و7 دراهم فوق ذلك. إلى غاية فاتح أبريل 2026 كان النص ما يزال مشروعا." },
          { p: "في 2023 ذكرت جمعية أرباب سيارات الإسعاف الخاصة (ANSAM) هذه الأثمنة داخل المدينة: من 250 إلى 350 درهما لنقل عادي، وحوالي 500 درهم مع الأوكسجين، ومن 600 إلى 700 درهم مع ممرض، وحتى 2000 درهم لنقل مجهز طبيا مع طبيب." },
          { ul: ["اسأل عن الثمن الكامل قبل الانطلاق، بما فيه الأوكسجين والمرافق.", "تطلب الجماعة من الشركات تعليق التسعيرة داخل سيارة الإسعاف وفي المقر، وتسليم وصل عن كل نقل: اطلبه.", "اختر بنفسك المستشفى أو المصحة. إذا نُصحت بتغييرها في الطريق، يمكنك التمسك باختيارك."] },
          { sources: [S.casaDraft, S.ansam, S.receipt] },
        ];
  }
  return l === "fr"
    ? [
        { id: "prix", h: `Combien coûte une ambulance à ${n} ?` },
        { p: `Nous n'avons trouvé aucune grille de prix publiée pour les ambulances privées de ${n} (recherche du 2 janvier 2027). Le prix dépend de la distance, du type d'ambulance, de l'oxygène et de la présence d'un infirmier ou d'un médecin. À titre de repère, un projet de la commune de Casablanca (mars 2026) prévoit au plus 500 DH pour un trajet du domicile vers l'hôpital dans la ville.` },
        { ul: ["Demandez le prix total avant le départ, oxygène et accompagnant compris.", "Demandez un reçu à la fin du transport.", "Choisissez vous-même l'hôpital ou la clinique. Si on vous conseille d'en changer en route, vous pouvez garder votre choix."] },
        { sources: [S.casaDraft] },
      ]
    : [
        { id: "prix", h: `كم ثمن سيارة الإسعاف في ${n}؟` },
        { p: `لم نجد أي لائحة أثمنة منشورة لسيارات الإسعاف الخاصة في ${n} (بحث بتاريخ 2 يناير 2027). يتوقف الثمن على المسافة ونوع سيارة الإسعاف والأوكسجين ووجود ممرض أو طبيب. وللمقارنة، يقترح مشروع لجماعة الدار البيضاء (مارس 2026) 500 درهم كحد أقصى لنقل من المنزل إلى المستشفى داخل المدينة.` },
        { ul: ["اسأل عن الثمن الكامل قبل الانطلاق، بما فيه الأوكسجين والمرافق.", "اطلب وصلا في نهاية النقل.", "اختر بنفسك المستشفى أو المصحة. إذا نُصحت بتغييرها في الطريق، يمكنك التمسك باختيارك."] },
        { sources: [S.casaDraft] },
      ];
}

function airport(c: City, l: Locale): Block[] {
  return l === "fr"
    ? [
        { id: "aeroport", h: `Ambulance vers ou depuis l'aéroport de ${c.name.fr}` },
        { p: c.airport.fr },
        { p: "Pour un passager malade à l'arrivée d'un vol, donnez à la société le numéro du vol, l'heure d'atterrissage et le terminal, et prévenez la compagnie aérienne pour l'assistance à bord et au sol." },
        { sources: [c.airSrc] },
      ]
    : [
        { id: "aeroport", h: `سيارة إسعاف من مطار ${c.name.ar} وإليه` },
        { p: c.airport.ar },
        { p: "إذا كان مسافر مريضا عند وصول رحلته، أعط الشركة رقم الرحلة وساعة الهبوط والمحطة، وأخبر شركة الطيران لتوفر المساعدة في الطائرة وعلى الأرض." },
        { sources: [c.airSrc] },
      ];
}

function news(c: City, l: Locale): Block[] {
  if (!c.news) return [];
  return [
    { id: "nouveautes", h: l === "fr" ? `Urgences à ${c.name.fr} : ce qui a changé` : `المستعجلات في ${c.name.ar}: ما الجديد` },
    { ul: c.news[l] },
    { sources: c.news.src },
  ];
}

function faq(slug: string, c: City, l: Locale) {
  const n = c.name[l];
  if (l === "fr") {
    return [
      { q: `Quel est le prix d'une ambulance privée à ${n} ?`, a: slug === "casablanca" ? "Un projet de la commune (mars 2026) prévoit au plus 500 DH du domicile vers une clinique ou un hôpital. En 2023, les sociétés citaient 250 à 350 DH pour un transfert simple en ville, et jusqu'à 2 000 DH pour un transport médicalisé." : "Aucun tarif officiel n'est publié. Le prix dépend de la distance, du type d'ambulance et du personnel à bord : demandez le prix total avant le départ et un reçu." },
      { q: "Quelle ambulance pour un transport en dialyse ?", a: "Une ambulance de type C, qui transporte le malade assis, convient aux séances de dialyse, de chimiothérapie ou de rééducation quand l'état du malade le permet." },
      { q: `Combien de km entre ${n} et son aéroport ?`, a: c.airport.fr },
    ];
  }
  return [
    { q: `كم ثمن سيارة إسعاف خاصة في ${n}؟`, a: slug === "casablanca" ? "يقترح مشروع للجماعة (مارس 2026) 500 درهم كحد أقصى من المنزل إلى مصحة أو مستشفى. وفي 2023 ذكرت الشركات من 250 إلى 350 درهما لنقل عادي داخل المدينة، وحتى 2000 درهم لنقل مجهز طبيا." : "لا توجد تسعيرة رسمية منشورة. يتوقف الثمن على المسافة ونوع سيارة الإسعاف والطاقم: اسأل عن الثمن الكامل قبل الانطلاق واطلب وصلا." },
    { q: "أي سيارة إسعاف لنقل مريض تصفية الدم؟", a: "سيارة إسعاف من النوع C، التي تنقل المريض جالسا، تناسب حصص تصفية الدم أو العلاج الكيميائي أو الترويض إذا سمحت حالة المريض بذلك." },
    { q: `كم تبعد ${n} عن مطارها؟`, a: c.airport.ar },
  ];
}

/** Ajoute les sections des grandes villes avant « Que dire au téléphone ». */
export function withExtras(slug: string, a: Record<Locale, CityArticle>): Record<Locale, CityArticle> {
  const c = CITIES[slug];
  if (!c) return a;
  const out = {} as Record<Locale, CityArticle>;
  for (const l of ["fr", "ar"] as const) {
    // Une section que l'article a déjà (ex. « types » à Casablanca) n'est pas ajoutée une deuxième fois.
    const has = new Set(a[l].blocks.flatMap((b) => ("id" in b ? [b.id] : [])));
    const sections = [news(c, l), price(slug, c, l), types(l), airport(c, l)].filter((x) => !x.some((b) => "id" in b && has.has(b.id)));
    const extra: Extra = { blocks: sections.flat(), faq: faq(slug, c, l) };
    const at = a[l].blocks.findIndex((b) => "id" in b && b.id === "appel");
    const blocks = at < 0 ? [...a[l].blocks, ...extra.blocks] : [...a[l].blocks.slice(0, at), ...extra.blocks, ...a[l].blocks.slice(at)];
    const title = l === "fr" ? `Ambulance ${c.name.fr} : prix, numéros, hôpitaux et sociétés` : `سيارة إسعاف ${c.name.ar}: الثمن والأرقام والمستشفيات والشركات`;
    out[l] = { ...a[l], title, updated: "2027-01-02", blocks, faq: [...a[l].faq, ...extra.faq] };
  }
  return out;
}
