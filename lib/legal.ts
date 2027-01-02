// Modèles de textes juridiques — À FAIRE VALIDER PAR UN JURISTE avant mise en ligne.
import type { Locale } from "./constants";

type S = { h: string; p: string }[];

export const TERMS: Record<Locale, S> = {
  fr: [
    { h: "1. Objet", p: "La plateforme est un annuaire qui met en relation le public avec des sociétés privées de transport sanitaire. L'éditeur n'est pas une société d'ambulance et ne réalise aucun transport." },
    { h: "2. Rôle d'intermédiaire", p: "Les appels, messages WhatsApp et demandes d'ambulance sont adressés directement aux sociétés listées. L'éditeur transmet les demandes sans les traiter, ne fixe pas les prix et ne perçoit aucune commission sur les courses. Chaque société est seule responsable de ses prestations, de ses tarifs, de ses véhicules et de son personnel." },
    { h: "3. Urgences vitales", p: "En cas d'urgence vitale, appelez en priorité la Protection Civile (15). La disponibilité des sociétés listées n'est pas garantie." },
    { h: "4. Sociétés inscrites", p: "Les sociétés s'engagent à détenir les autorisations requises pour le transport sanitaire et à fournir des informations exactes. L'éditeur peut suspendre toute fiche en cas d'information inexacte ou de plainte." },
    { h: "5. Abonnements", p: "La présence dans l'annuaire et les outils de gestion sont proposés aux sociétés sous forme d'abonnement mensuel. Les conditions tarifaires sont communiquées lors de l'inscription." },
    { h: "6. Contact", p: "Pour toute question : {email}." },
  ],
  ar: [
    { h: "1. الموضوع", p: "المنصة هي دليل كيربط العموم مع شركات خاصة للنقل الصحي. الناشر ماشي شركة إسعاف وما كيقوم بحتى نقل." },
    { h: "2. دور الوسيط", p: "المكالمات ورسائل الواتساب وطلبات الإسعاف كتمشي نيشان للشركات المعروضة. الناشر كيوصل الطلبات بلا ما يعالجها، ما كيحددش الأثمنة وما كياخدش حتى عمولة على الرحلات. كل شركة هي المسؤولة الوحيدة على الخدمات ديالها، الأثمنة، السيارات والمستخدمين." },
    { h: "3. الحالات الخطيرة", p: "فحالة الخطر على الحياة، عيط أولا للوقاية المدنية (15). توفر الشركات المعروضة ماشي مضمون." },
    { h: "4. الشركات المسجلة", p: "الشركات كتلتزم بأن عندها الرخص اللازمة للنقل الصحي وأن المعلومات ديالها صحيحة. الناشر يقدر يوقف أي شركة إلا كانت المعلومات غالطة ولا كاينة شكاية." },
    { h: "5. الاشتراكات", p: "الظهور فالدليل وأدوات التسيير كيتقدمو للشركات باشتراك شهري. الأثمنة كتعطى عند التسجيل." },
    { h: "6. التواصل", p: "لأي سؤال: {email}." },
  ],
};

export const PRIVACY: Record<Locale, S> = {
  fr: [
    { h: "Visiteurs", p: "Votre position GPS est utilisée uniquement dans votre navigateur et dans la requête de recherche, pour trier les sociétés par distance. Elle n'est pas enregistrée, sauf si vous demandez une ambulance. Nous comptabilisons de façon anonyme les clics « Appeler » et « WhatsApp » pour fournir des statistiques aux sociétés." },
    { h: "Demandes d'ambulance", p: "Quand vous demandez une ambulance, votre téléphone, votre position, votre nom et votre destination (si vous les indiquez) sont transmis à la société choisie et à son chauffeur. Sur la plateforme, la demande est rendue anonyme après 30 jours ; la société garde la course dans son propre registre. Votre note est publique sous forme de moyenne ; votre commentaire n'est lu que par la société et l'administrateur." },
    { h: "Position des ambulances", p: "La position du chauffeur n'est envoyée que lorsqu'il se met en ligne. Seule la dernière position est gardée, sans historique. Le public voit une position arrondie ; seul le client dont la demande est acceptée voit la position exacte." },
    { h: "Signalements", p: "Si vous signalez une fiche ou demandez son retrait, votre nom, votre téléphone et votre message ne sont lus que par l'administrateur, pour traiter la demande." },
    { h: "Sociétés", p: "Les données des sociétés (coordonnées, flotte, documents, clients, factures) sont stockées pour fournir le service et ne sont accessibles qu'à la société concernée et à l'administrateur de la plateforme." },
    { h: "Chauffeurs", p: "Les photos de la carte nationale et du permis servent uniquement à vérifier l'identité et le droit de conduire du chauffeur. Elles sont stockées dans un espace privé, accessibles au chauffeur, à sa société et à l'administrateur, et supprimées avec le compte du chauffeur." },
    { h: "Loi 09-08", p: "Conformément à la loi 09-08, vous disposez d'un droit d'accès, de rectification et d'opposition. Traitement à déclarer auprès de la CNDP. Contact : {email}." },
  ],
  ar: [
    { h: "الزوار", p: "الموقع ديالك كيتستعمل غير فالمتصفح وفطلب البحث باش نرتبو الشركات حسب المسافة، وما كيتسجلش، إلا إلا طلبتي سيارة إسعاف. كنحسبو بلا ما نعرفو شكون الضغطات على «عيط» و«واتساب» باش نعطيو إحصائيات للشركات." },
    { h: "طلبات الإسعاف", p: "ملي كتطلب سيارة إسعاف، الرقم والموقع والسمية والوجهة ديالك (إلا كتبتيهم) كيمشيو للشركة اللي ختاريتي وللسائق ديالها. فالمنصة، الطلب كيولي بلا هوية من بعد 30 يوم، والشركة كتحتفظ بالرحلة فالسجل ديالها. النقطة كتبان للعموم غير كمعدل، والتعليق كتقراه غير الشركة والمدير." },
    { h: "موقع سيارات الإسعاف", p: "الموقع ديال السائق كيتصيفط غير ملي كيولي أونلاين. كنخليو غير آخر موقع، بلا تاريخ. العموم كيشوفو موقع تقريبي، والموقع المضبوط كيشوفو غير الزبون اللي تقبل الطلب ديالو." },
    { h: "البلاغات", p: "إلا بلغتي على شي صفحة ولا طلبتي تتحيد، السمية والرقم والرسالة ديالك كيقراهم غير المدير، باش يعالج الطلب." },
    { h: "الشركات", p: "معلومات الشركات (التواصل، السيارات، الوثائق، الزبناء، الفاتورات) كتتسجل باش نقدمو الخدمة، وما كيشوفها غير الشركة المعنية ومدير المنصة." },
    { h: "السائقين", p: "صور البطاقة الوطنية ورخصة السياقة كيتستعملو غير باش نتأكدو من الهوية ومن الحق فالسياقة. كيتخزنو فبلاصة خاصة، وكيشوفهم غير السائق والشركة ديالو والمدير، وكيتمسحو مع حساب السائق." },
    { h: "القانون 09-08", p: "طبقا للقانون 09-08، عندك الحق فالاطلاع والتصحيح والتعرض. المعالجة خاصها تتصرح عند CNDP. التواصل: {email}." },
  ],
};

/**
 * Remplace {email} par l'email de contact (Admin > Paramètres du site, sinon NEXT_PUBLIC_CONTACT_EMAIL).
 * Sans email configuré : la section « Contact » est retirée et la phrase de contact est supprimée,
 * pour ne jamais afficher de texte provisoire en ligne.
 */
export function withContact(sections: S, email: string): S {
  if (email) return sections.map((s) => ({ ...s, p: s.p.replaceAll("{email}", email) }));
  return sections
    .filter((s) => !/^[^.!?]*\{email\}\.?\s*$/.test(s.p))
    .map((s) => ({ ...s, p: s.p.replace(/\s*(Contact :|التواصل:)\s*\{email\}\.?/, "").trim() }));
}
