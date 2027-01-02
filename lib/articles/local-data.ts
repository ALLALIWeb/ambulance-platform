import type { LocalFacts } from "./local";

/**
 * Villes sans guide complet. Faits relevés le 2 janvier 2027 : province, hôpitaux publics et sources.
 * Rien n'est inventé : un champ sans source reste vide.
 */
export const LOCAL_CITY_FACTS: Record<string, LocalFacts> = {
 "asilah": {
  "province": {
   "fr": "Préfecture de Tanger-Assilah",
   "ar": "عمالة طنجة أصيلة"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Asilah est une ville fortifiée et station balnéaire de la côte atlantique, à environ 31 km au sud de Tanger. C'est une commune urbaine de la préfecture de Tanger-Assilah.",
   "ar": "أصيلة مدينة محصّنة ومنتجع ساحلي على الساحل الأطلسي، على بعد نحو 31 كيلومترًا جنوب طنجة، وهي جماعة حضرية تابعة لعمالة طنجة أصيلة."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité d'Assilah (dans la ville)",
    "ar": "مستشفى القرب بأصيلة",
    "city": "Asilah"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Asilah (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Asilah"
   },
   {
    "label": "Préfecture de Tanger-Assilah (Wikipédia)",
    "url": "https://fr.wikipedia.org/wiki/Pr%C3%A9fecture_de_Tanger-Assilah"
   }
  ]
 },
 "chefchaouen": {
  "province": {
   "fr": "Province de Chefchaouen",
   "ar": "إقليم شفشاون"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Chefchaouen est une ville de montagne du Rif, située à 600 m d'altitude entre Tétouan et Ouezzane. Elle est le chef-lieu de la province de Chefchaouen.",
   "ar": "شفشاون مدينة جبلية في سلسلة الريف، تقع على ارتفاع 600 متر بين تطوان ووزان، وهي عاصمة إقليم شفشاون."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mohammed V (hôpital provincial, dans la ville)",
    "ar": "المستشفى الإقليمي محمد الخامس بشفشاون",
    "city": "Chefchaouen"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Chefchaouen (Wikipédia)",
    "url": "https://fr.wikipedia.org/wiki/Chaouen"
   }
  ]
 },
 "fnideq": {
  "province": {
   "fr": "Préfecture de M'diq-Fnideq",
   "ar": "عمالة المضيق الفنيدق"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Fnideq est une ville de la côte méditerranéenne, à 31 km au nord de Tétouan ; c'est la commune urbaine marocaine la plus proche de Ceuta. Elle fait partie de la préfecture de M'diq-Fnideq.",
   "ar": "الفنيدق مدينة على الساحل المتوسطي، على بعد 31 كيلومترًا شمال تطوان، وهي أقرب جماعة حضرية مغربية إلى سبتة، وتتبع عمالة المضيق الفنيدق."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité Hassan II (dans la ville)",
    "ar": "مستشفى القرب الحسن الثاني بالفنيدق",
    "city": "Fnideq"
   },
   {
    "fr": "Hôpital préfectoral Mohammed VI (hôpital de la préfecture de M'diq-Fnideq, à M'diq)",
    "ar": "المستشفى الإقليمي محمد السادس بالمضيق",
    "city": "M'diq"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Fnideq (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Fnideq"
   },
   {
    "label": "M'diq-Fnideq Prefecture (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/M%27diq-Fnideq_Prefecture"
   },
   {
    "label": "Route nationale 16 (Wikipédia)",
    "url": "https://fr.wikipedia.org/wiki/Route_nationale_16_(Maroc)"
   }
  ]
 },
 "mdiq": {
  "province": {
   "fr": "Préfecture de M'diq-Fnideq",
   "ar": "عمالة المضيق الفنيدق"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "M'diq est une ville méditerranéenne située entre Fnideq et Tétouan, avec un port de pêche et de plaisance. Elle est le chef-lieu de la préfecture de M'diq-Fnideq.",
   "ar": "المضيق مدينة متوسطية تقع بين الفنيدق وتطوان، وبها ميناء للصيد والترفيه، وهي مقر عمالة المضيق الفنيدق."
  },
  "hospitals": [
   {
    "fr": "Hôpital préfectoral Mohammed VI (hôpital de la préfecture, dans la ville)",
    "ar": "المستشفى الإقليمي محمد السادس بالمضيق",
    "city": "M'diq"
   },
   {
    "fr": "Hôpital civil de Tétouan (hôpital provincial à Tétouan)",
    "ar": "المستشفى المدني بتطوان",
    "city": "Tétouan"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "M'diq (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/M'Diq"
   },
   {
    "label": "M'diq-Fnideq Prefecture (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/M%27diq-Fnideq_Prefecture"
   }
  ]
 },
 "martil": {
  "province": {
   "fr": "Préfecture de M'diq-Fnideq",
   "ar": "عمالة المضيق الفنيدق"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Martil est une ville côtière de la Méditerranée, au nord-est de Tétouan. Rattachée à la préfecture de M'diq-Fnideq depuis 2010 (auparavant province de Tétouan).",
   "ar": "مرتيل مدينة ساحلية على البحر الأبيض المتوسط شمال شرق تطوان، أُلحقت بعمالة المضيق الفنيدق سنة 2010 بعدما كانت تابعة لإقليم تطوان."
  },
  "hospitals": [
   {
    "fr": "Hôpital préfectoral Mohammed VI (hôpital de la préfecture de M'diq-Fnideq, à M'diq)",
    "ar": "المستشفى الإقليمي محمد السادس بالمضيق",
    "city": "M'diq"
   },
   {
    "fr": "Hôpital civil de Tétouan (hôpital provincial à Tétouan)",
    "ar": "المستشفى المدني بتطوان",
    "city": "Tétouan"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Martil (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Martil"
   },
   {
    "label": "M'diq-Fnideq Prefecture (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/M%27diq-Fnideq_Prefecture"
   }
  ]
 },
 "oued-laou": {
  "province": {
   "fr": "Province de Tétouan",
   "ar": "إقليم تطوان"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Oued Laou est une petite ville côtière de la Méditerranée, dans la province de Tétouan ; les grandes villes proches sont Tétouan au nord-ouest et Chefchaouen au sud-ouest. Elle se trouve sur la route nationale 16 (tronçon Tétouan–Ajdir).",
   "ar": "واد لاو مدينة ساحلية صغيرة على البحر الأبيض المتوسط في إقليم تطوان، وأقرب المدن الكبرى إليها تطوان في الشمال الغربي وشفشاون في الجنوب الغربي، وتقع على الطريق الوطنية رقم 16 (مقطع تطوان–أجدير)."
  },
  "hospitals": [
   {
    "fr": "Hôpital civil de Tétouan (hôpital provincial à Tétouan)",
    "ar": "المستشفى المدني بتطوان",
    "city": "Tétouan"
   },
   {
    "fr": "Hôpital provincial Mohammed V (hôpital provincial à Chefchaouen)",
    "ar": "المستشفى الإقليمي محمد الخامس بشفشاون",
    "city": "Chefchaouen"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Oued Laou (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Oued_Laou"
   },
   {
    "label": "Route nationale 16 (Wikipédia)",
    "url": "https://fr.wikipedia.org/wiki/Route_nationale_16_(Maroc)"
   }
  ]
 },
 "ouezzane": {
  "province": {
   "fr": "Province d'Ouezzane",
   "ar": "إقليم وزان"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Ouezzane est une ville du nord du Maroc, à environ 614 m d'altitude, chef-lieu de la province d'Ouezzane, une province surtout rurale.",
   "ar": "وزان مدينة في شمال المغرب، على ارتفاع نحو 614 مترًا، وهي عاصمة إقليم وزان ذي الطابع القروي في الغالب."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Abou Kacem Zahraoui (hôpital provincial, dans la ville)",
    "ar": "المستشفى الإقليمي أبو القاسم الزهراوي بوزان",
    "city": "Ouezzane"
   },
   {
    "fr": "Hôpital régional Mohammed V (hôpital régional à Tanger)",
    "ar": "المستشفى الجهوي محمد الخامس بطنجة",
    "city": "Tanger"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Ouazzane (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Ouazzane"
   },
   {
    "label": "Ouezzane Province (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Ouezzane_Province"
   }
  ]
 },
 "imzouren": {
  "province": {
   "fr": "Province d'Al Hoceïma",
   "ar": "إقليم الحسيمة"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Imzouren est une ville de la province d'Al Hoceïma, située près de la ville d'Al Hoceïma ; son tissu urbain s'étend presque jusqu'à Bni Bouayach.",
   "ar": "إمزورن مدينة في إقليم الحسيمة، تقع قرب مدينة الحسيمة، ويمتد عمرانها تقريبًا حتى بلدة بني بوعياش."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité d'Imzouren (dans la ville)",
    "ar": "مستشفى القرب بإمزورن",
    "city": "Imzouren"
   },
   {
    "fr": "Hôpital provincial Mohammed V (hôpital provincial à Al Hoceïma)",
    "ar": "المستشفى الإقليمي محمد الخامس بالحسيمة",
    "city": "Al Hoceïma"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Imzouren (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Imzouren"
   }
  ]
 },
 "targuist": {
  "province": {
   "fr": "Province d'Al Hoceïma",
   "ar": "إقليم الحسيمة"
  },
  "region": {
   "fr": "Tanger-Tétouan-Al Hoceïma",
   "ar": "جهة طنجة تطوان الحسيمة"
  },
  "about": {
   "fr": "Targuist est une ville de montagne du Rif, à environ 1 100 m d'altitude, dans la province d'Al Hoceïma.",
   "ar": "تارجيست مدينة جبلية في الريف، على ارتفاع نحو 1100 متر، تابعة لإقليم الحسيمة."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Targuist (dans la ville)",
    "ar": "مستشفى القرب بتارجيست",
    "city": "Targuist"
   },
   {
    "fr": "Hôpital provincial Mohammed V (hôpital provincial à Al Hoceïma)",
    "ar": "المستشفى الإقليمي محمد الخامس بالحسيمة",
    "city": "Al Hoceïma"
   },
   {
    "fr": "CHU Mohammed VI de Tanger (centre hospitalier universitaire à Tanger, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بطنجة",
    "city": "Tanger"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Tanger-Tétouan-Al Hoceïma (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
   },
   {
    "label": "Le Roi inaugure le CHU Mohammed VI de Tanger (Médias24, 2023)",
    "url": "https://medias24.com/2023/04/28/le-roi-inaugure-le-chu-mohammed-vi-de-tanger/"
   },
   {
    "label": "Targuist (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Targuist"
   }
  ]
 },
 "ahfir": {
  "province": {
   "fr": "Province de Berkane",
   "ar": "إقليم بركان"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Ahfir est une ville de la province de Berkane, sur la rive gauche de l'oued Kiss, à la frontière algérienne. Elle est reliée à Oujda par une voie express de 35 km et à Berkane par une route nationale.",
   "ar": "أحفير مدينة في إقليم بركان، على الضفة اليسرى لوادي كيس بمحاذاة الحدود الجزائرية، وترتبط بوجدة بطريق سريع طوله 35 كيلومترًا وببركان بطريق وطنية."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Edderak (hôpital provincial à Berkane)",
    "ar": "المستشفى الإقليمي الدراق ببركان",
    "city": "Berkane"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Ahfir (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Ahfir"
   }
  ]
 },
 "ain-bni-mathar": {
  "province": {
   "fr": "Province de Jerada",
   "ar": "إقليم جرادة"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Aïn Bni Mathar est une ville de la province de Jerada, à 81 km au sud d'Oujda et à 36 km de la frontière algérienne.",
   "ar": "عين بني مطهر مدينة في إقليم جرادة، تقع على بعد 81 كيلومترًا جنوب وجدة و36 كيلومترًا من الحدود الجزائرية."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Jerada (hôpital provincial, situé dans la commune de Laaouinate selon la liste du ministère)",
    "ar": "المستشفى الإقليمي لجرادة (بجماعة لعوينات حسب لائحة الوزارة)",
    "city": "Laaouinate"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Ain Bni Mathar (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Ain_Bni_Mathar"
   }
  ]
 },
 "al-aaroui": {
  "province": {
   "fr": "Province de Nador",
   "ar": "إقليم الناظور"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Al Aaroui est une ville de la province de Nador, dans la région de l'Oriental.",
   "ar": "العروي مدينة في إقليم الناظور بجهة الشرق."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité Mohammed VI (dans la ville)",
    "ar": "مستشفى القرب محمد السادس بالعروي",
    "city": "Al Aaroui"
   },
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Al Aaroui (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Al_Aaroui"
   }
  ]
 },
 "beni-ansar": {
  "province": {
   "fr": "Province de Nador",
   "ar": "إقليم الناظور"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Beni Ansar est une ville de la province de Nador, à 12 km au nord de Nador, limitrophe de Melilla. Son port est l'un des principaux ports du Maroc et dessert Nador.",
   "ar": "بني أنصار مدينة في إقليم الناظور، على بعد 12 كيلومترًا شمال الناظور، وتحدها مليلية شمالًا، وميناؤها من أهم موانئ المغرب ويخدم مدينة الناظور."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Beni Ansar (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Beni_Ansar"
   }
  ]
 },
 "bouarfa": {
  "province": {
   "fr": "Province de Figuig",
   "ar": "إقليم فكيك"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Bouarfa est une ville de l'Oriental, à environ 1 174 m d'altitude, chef-lieu de la province de Figuig.",
   "ar": "بوعرفة مدينة في جهة الشرق، على ارتفاع نحو 1174 مترًا، وهي عاصمة إقليم فكيك."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassan II (hôpital provincial de Figuig, dans la ville)",
    "ar": "المستشفى الإقليمي الحسن الثاني ببوعرفة",
    "city": "Bouarfa"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Bouarfa, Morocco (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Bouarfa,_Morocco"
   }
  ]
 },
 "driouch": {
  "province": {
   "fr": "Province de Driouch",
   "ar": "إقليم الدريوش"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Driouch est une ville de l'Oriental, chef-lieu de la province de Driouch.",
   "ar": "الدريوش مدينة في جهة الشرق، وهي عاصمة إقليم الدريوش."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Driouch (hôpital provincial, dans la ville)",
    "ar": "المستشفى الإقليمي بالدريوش",
    "city": "Driouch"
   },
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Driouch (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Driouch"
   }
  ]
 },
 "el-aioun-sidi-mellouk": {
  "province": {
   "fr": "Province de Taourirt",
   "ar": "إقليم تاوريرت"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "El Aïoun Sidi Mellouk est une ville de la province de Taourirt, sur la route nationale 6, à environ 50 km au nord-est de Taourirt et 59 km au sud-ouest d'Oujda.",
   "ar": "العيون سيدي ملوك مدينة في إقليم تاوريرت، تقع على الطريق الوطنية رقم 6، على بعد نحو 50 كيلومترًا شمال شرق تاوريرت و59 كيلومترًا جنوب غرب وجدة."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité d'El Aïoun Sidi Mellouk (dans la ville)",
    "ar": "مستشفى القرب بالعيون سيدي ملوك",
    "city": "El Aïoun Sidi Mellouk"
   },
   {
    "fr": "Hôpital provincial de Taourirt (hôpital provincial à Taourirt)",
    "ar": "المستشفى الإقليمي بتاوريرت",
    "city": "Taourirt"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "El Aioun Sidi Mellouk (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/El_Aioun_Sidi_Mellouk"
   }
  ]
 },
 "figuig": {
  "province": {
   "fr": "Province de Figuig",
   "ar": "إقليم فكيك"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Figuig est une ville-oasis de palmiers dattiers dans l'est du Maroc, à la frontière algérienne, entourée de montagnes. Elle fait partie de la province de Figuig, dont le chef-lieu est Bouarfa.",
   "ar": "فكيك مدينة واحية تحيط بها أشجار النخيل في شرق المغرب على الحدود الجزائرية، وتحيط بها الجبال، وتتبع إقليم فكيك الذي عاصمته بوعرفة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassan II (hôpital provincial de Figuig, à Bouarfa)",
    "ar": "المستشفى الإقليمي الحسن الثاني ببوعرفة",
    "city": "Bouarfa"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Figuig (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Figuig"
   },
   {
    "label": "Bouarfa, Morocco (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Bouarfa,_Morocco"
   }
  ]
 },
 "guercif": {
  "province": {
   "fr": "Province de Guercif",
   "ar": "إقليم جرسيف"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Guercif est le chef-lieu de la province de Guercif, à environ 65 km à l'est de Taza, sur la route nationale 15 ; l'autoroute Oujda–Casablanca passe à environ 18 km et la ville a une gare ferroviaire.",
   "ar": "جرسيف عاصمة إقليم جرسيف، تقع على بعد نحو 65 كيلومترًا شرق تازة على الطريق الوطنية رقم 15، وتمر الطريق السيارة وجدة–الدار البيضاء على بعد نحو 18 كيلومترًا منها، وبها محطة للقطار."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Guercif (hôpital provincial, dans la ville)",
    "ar": "المستشفى الإقليمي بجرسيف",
    "city": "Guercif"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Guercif (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Guercif"
   }
  ]
 },
 "jerada": {
  "province": {
   "fr": "Province de Jerada",
   "ar": "إقليم جرادة"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Jerada est une ville de l'Oriental, proche de la frontière algérienne, chef-lieu de la province de Jerada.",
   "ar": "جرادة مدينة في جهة الشرق قريبة من الحدود الجزائرية، وهي عاصمة إقليم جرادة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Jerada (hôpital provincial, situé dans la commune de Laaouinate selon la liste du ministère)",
    "ar": "المستشفى الإقليمي لجرادة (بجماعة لعوينات حسب لائحة الوزارة)",
    "city": "Laaouinate"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Jerada (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Jerada"
   }
  ]
 },
 "midar": {
  "province": {
   "fr": "Province de Driouch",
   "ar": "إقليم الدريوش"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Midar est une commune urbaine de la province de Driouch, dans la région de l'Oriental.",
   "ar": "ميضار جماعة حضرية في إقليم الدريوش بجهة الشرق."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Driouch (hôpital provincial à Driouch)",
    "ar": "المستشفى الإقليمي بالدريوش",
    "city": "Driouch"
   },
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Midar (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Midar"
   }
  ]
 },
 "saidia": {
  "province": {
   "fr": "Province de Berkane",
   "ar": "إقليم بركان"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Saïdia est une station balnéaire de la côte méditerranéenne, au nord de Berkane, à la frontière algérienne. Elle est le terminus de la route nationale 16.",
   "ar": "السعيدية منتجع ساحلي على البحر الأبيض المتوسط شمال بركان، عند الحدود الجزائرية، وهي نهاية الطريق الوطنية رقم 16."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Saïdia (dans la ville)",
    "ar": "مستشفى القرب بالسعيدية",
    "city": "Saïdia"
   },
   {
    "fr": "Hôpital provincial Edderak (hôpital provincial à Berkane)",
    "ar": "المستشفى الإقليمي الدراق ببركان",
    "city": "Berkane"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Saïdia (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Sa%C3%AFdia"
   },
   {
    "label": "Route nationale 16 (Wikipédia)",
    "url": "https://fr.wikipedia.org/wiki/Route_nationale_16_(Maroc)"
   }
  ]
 },
 "selouane": {
  "province": {
   "fr": "Province de Nador",
   "ar": "إقليم الناظور"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Selouane est une ville de la province de Nador, dans la région de l'Oriental.",
   "ar": "سلوان مدينة في إقليم الناظور بجهة الشرق."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Selouane (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Selouane"
   }
  ]
 },
 "taourirt": {
  "province": {
   "fr": "Province de Taourirt",
   "ar": "إقليم تاوريرت"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Taourirt est le chef-lieu de la province de Taourirt, à environ 100 km à l'ouest d'Oujda. La ligne ferroviaire Casablanca–Fès–Oujda y passe, ainsi qu'une ligne vers Nador ouverte en 2009.",
   "ar": "تاوريرت عاصمة إقليم تاوريرت، تقع على بعد نحو 100 كيلومتر غرب وجدة، ويمر بها خط السكة الحديدية الدار البيضاء–فاس–وجدة، إضافة إلى خط نحو الناظور افتُتح سنة 2009."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Taourirt (hôpital provincial, dans la ville)",
    "ar": "المستشفى الإقليمي بتاوريرت",
    "city": "Taourirt"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Taourirt, Morocco (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Taourirt,_Morocco"
   },
   {
    "label": "Taourirt Province (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Taourirt_Province"
   }
  ]
 },
 "zaio": {
  "province": {
   "fr": "Province de Nador",
   "ar": "إقليم الناظور"
  },
  "region": {
   "fr": "Oriental",
   "ar": "جهة الشرق"
  },
  "about": {
   "fr": "Zaïo est une commune urbaine de la province de Nador, dans le nord-est du Maroc.",
   "ar": "زايو جماعة حضرية في إقليم الناظور بشمال شرق المغرب."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Zaïo (dans la ville)",
    "ar": "مستشفى القرب بزايو",
    "city": "Zaïo"
   },
   {
    "fr": "Hôpital provincial Hassani (hôpital provincial à Nador)",
    "ar": "المستشفى الإقليمي الحسني بالناظور",
    "city": "Nador"
   },
   {
    "fr": "Hôpital régional Al Farabi (hôpital régional à Oujda)",
    "ar": "المستشفى الجهوي الفارابي بوجدة",
    "city": "Oujda"
   },
   {
    "fr": "CHU Mohammed VI d'Oujda (centre hospitalier universitaire à Oujda, avec urgences)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بوجدة",
    "city": "Oujda"
   }
  ],
  "sources": [
   {
    "label": "Établissements de santé publics, région Oriental (wadifa-info)",
    "url": "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
   },
   {
    "label": "Les urgences du CHU Mohammed VI d'Oujda (Le Matin, 2016)",
    "url": "https://lematin.ma/journal/2016/les-urgences-du-chu-mohammed-vi-ont-accueilli-plus-de-32000-cas-en-2015/245119.html"
   },
   {
    "label": "Zaio (Wikipedia)",
    "url": "https://en.wikipedia.org/wiki/Zaio"
   }
  ]
 },
 "ain-taoujdate": {
  "province": {
   "fr": "Province d'El Hajeb",
   "ar": "إقليم الحاجب"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Aïn Taoujdate est une ville de la province d'El Hajeb, située à peu près à mi-chemin entre Fès et Meknès et desservie par la ligne ferroviaire de l'ONCF.",
   "ar": "عين تاوجطات مدينة تابعة لإقليم الحاجب، تقع تقريبا في منتصف الطريق بين فاس ومكناس، ويمر بها خط السكك الحديدية للمكتب الوطني للسكك الحديدية."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Héritier Moulay El Hassan (hôpital provincial, à El Hajeb)",
    "ar": "المستشفى الإقليمي ولي العهد مولاي الحسن بالحاجب",
    "city": "El Hajeb"
   },
   {
    "fr": "Hôpital Mohammed V de Meknès (hôpital public, à Meknès)",
    "ar": "مستشفى محمد الخامس بمكناس",
    "city": "Meknès"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Ain Taoujdate",
    "url": "https://en.wikipedia.org/wiki/Ain_Taoujdate"
   },
   {
    "label": "TelQuel – hôpital d'El Hajeb, transfert vers Meknès",
    "url": "https://telquel.ma/instant-t/2026/06/12/el-hajeb-des-ong-denoncent-les-defaillances-de-lhopital-apres-un-cas-urgent-transfere-a-meknes_1993941/"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "azrou": {
  "province": {
   "fr": "Province d'Ifrane",
   "ar": "إقليم إفران"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Azrou est une ville du Moyen Atlas, à environ 1 250 m d'altitude et à quelque 89 km au sud de Fès, au carrefour des routes nationales N13 (Meknès–Midelt) et N8 (Fès–Khénifra).",
   "ar": "أزرو مدينة في الأطلس المتوسط على ارتفاع يقارب 1250 مترا، وتبعد نحو 89 كيلومترا جنوب فاس، وتقع عند ملتقى الطريقين الوطنيتين رقم 13 (مكناس–ميدلت) ورقم 8 (فاس–خنيفرة)."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial 20 Août (hôpital provincial de la province d'Ifrane, à Azrou)",
    "ar": "المستشفى الإقليمي 20 غشت بأزرو",
    "city": "Azrou"
   },
   {
    "fr": "Hôpital de proximité d'Ifrane (avec urgences, à Ifrane)",
    "ar": "مستشفى القرب بإفران",
    "city": "Ifrane"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Azrou",
    "url": "https://en.wikipedia.org/wiki/Azrou"
   },
   {
    "label": "Le360 – hôpital 20 Août d'Azrou",
    "url": "https://fr.le360.ma/societe/ifrane-lhopital-20-aout-signe-une-premiere-en-chirurgie-traumatologique_JPPXV6IITJA35MPZLWXSKVPUY4/"
   },
   {
    "label": "Maroc.ma – hôpital de proximité d'Ifrane",
    "url": "https://www.maroc.ma/fr/actualites/fes-meknes-le-ministre-de-la-sante-lance-les-services-de-lhopital-de-proximite-difrane-et-de-30"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "boulemane": {
  "province": {
   "fr": "Province de Boulemane",
   "ar": "إقليم بولمان"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Boulemane est une ville de montagne du nord du Moyen Atlas, à environ 2 000 m d'altitude, située à environ 102 km de Fès.",
   "ar": "بولمان مدينة جبلية في شمال الأطلس المتوسط، على ارتفاع يقارب 2000 متر، وتبعد نحو 102 كيلومتر عن فاس."
  },
  "hospitals": [
   {
    "fr": "Hôpital Al Massira Al Khadra (hôpital provincial de la province de Boulemane, à Missour)",
    "ar": "مستشفى المسيرة الخضراء، المستشفى الإقليمي بميسور",
    "city": "Missour"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Boulemane",
    "url": "https://en.wikipedia.org/wiki/Boulemane"
   },
   {
    "label": "Hespress FR – hôpital La Marche verte, Missour",
    "url": "https://fr.hespress.com/163486-premiere-un-equipe-medicale-a-missour-reussit-une-cesarienne-complexe.html"
   },
   {
    "label": "Hespress AR – المستشفى الإقليمي بميسور",
    "url": "https://www.hespress.com/912812-912812.html"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "el-hajeb": {
  "province": {
   "fr": "Province d'El Hajeb",
   "ar": "إقليم الحاجب"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "El Hajeb est le chef-lieu de la province d'El Hajeb, à environ 1 045 m d'altitude et à quelque 29 km de Meknès, sur la route qui mène vers Azrou et Ifrane.",
   "ar": "الحاجب عاصمة إقليم الحاجب، تقع على ارتفاع يقارب 1045 مترا وعلى بعد حوالي 29 كيلومترا من مكناس، على الطريق المؤدية إلى أزرو وإفران."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Héritier Moulay El Hassan (hôpital provincial, à El Hajeb)",
    "ar": "المستشفى الإقليمي ولي العهد مولاي الحسن بالحاجب",
    "city": "El Hajeb"
   },
   {
    "fr": "Hôpital Mohammed V de Meknès (hôpital public, à Meknès)",
    "ar": "مستشفى محمد الخامس بمكناس",
    "city": "Meknès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – El Hajeb",
    "url": "https://en.wikipedia.org/wiki/El_Hajeb"
   },
   {
    "label": "TelQuel – hôpital d'El Hajeb, transfert vers Meknès",
    "url": "https://telquel.ma/instant-t/2026/06/12/el-hajeb-des-ong-denoncent-les-defaillances-de-lhopital-apres-un-cas-urgent-transfere-a-meknes_1993941/"
   }
  ]
 },
 "ifrane": {
  "province": {
   "fr": "Province d'Ifrane",
   "ar": "إقليم إفران"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Ifrane est le chef-lieu de la province d'Ifrane, une ville du Moyen Atlas située à plus de 1 650 m d'altitude, non loin d'Azrou.",
   "ar": "إفران عاصمة إقليم إفران، مدينة في الأطلس المتوسط تقع على ارتفاع يفوق 1650 مترا، غير بعيد عن أزرو."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité d'Ifrane (avec urgences, à Ifrane)",
    "ar": "مستشفى القرب بإفران",
    "city": "Ifrane"
   },
   {
    "fr": "Hôpital provincial 20 Août (hôpital provincial de la province d'Ifrane, à Azrou)",
    "ar": "المستشفى الإقليمي 20 غشت بأزرو",
    "city": "Azrou"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Ifrane",
    "url": "https://en.wikipedia.org/wiki/Ifrane"
   },
   {
    "label": "Maroc.ma – hôpital de proximité d'Ifrane",
    "url": "https://www.maroc.ma/fr/actualites/fes-meknes-le-ministre-de-la-sante-lance-les-services-de-lhopital-de-proximite-difrane-et-de-30"
   },
   {
    "label": "Le360 – hôpital 20 Août d'Azrou",
    "url": "https://fr.le360.ma/societe/ifrane-lhopital-20-aout-signe-une-premiere-en-chirurgie-traumatologique_JPPXV6IITJA35MPZLWXSKVPUY4/"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "missour": {
  "province": {
   "fr": "Province de Boulemane",
   "ar": "إقليم بولمان"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Missour est la plus grande ville de la province de Boulemane, à environ 895 m d'altitude ; elle accueille l'hôpital provincial Al Massira Al Khadra.",
   "ar": "ميسور أكبر مدن إقليم بولمان، تقع على ارتفاع يقارب 895 مترا، وبها المستشفى الإقليمي المسيرة الخضراء."
  },
  "hospitals": [
   {
    "fr": "Hôpital Al Massira Al Khadra (hôpital provincial de la province de Boulemane, à Missour)",
    "ar": "مستشفى المسيرة الخضراء، المستشفى الإقليمي بميسور",
    "city": "Missour"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Missour",
    "url": "https://en.wikipedia.org/wiki/Missour"
   },
   {
    "label": "Hespress FR – hôpital La Marche verte, Missour",
    "url": "https://fr.hespress.com/163486-premiere-un-equipe-medicale-a-missour-reussit-une-cesarienne-complexe.html"
   },
   {
    "label": "Hespress AR – المستشفى الإقليمي بميسور",
    "url": "https://www.hespress.com/912812-912812.html"
   },
   {
    "label": "Fes News – hôpital Al Massira Al Khadra, Missour",
    "url": "https://fesnews.media/?p=315439"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "moulay-yacoub": {
  "province": {
   "fr": "Province de Moulay Yacoub",
   "ar": "إقليم مولاي يعقوب"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Moulay Yacoub est une ville thermale, chef-lieu de la province de Moulay Yacoub, située à 21 km au nord-ouest de Fès.",
   "ar": "مولاي يعقوب مدينة حمامات معدنية حارة وعاصمة إقليم مولاي يعقوب، تقع على بعد 21 كيلومترا شمال غرب فاس."
  },
  "hospitals": [
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Moulay Yacoub",
    "url": "https://en.wikipedia.org/wiki/Moulay_Yacoub"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "sefrou": {
  "province": {
   "fr": "Province de Sefrou",
   "ar": "إقليم صفرو"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Sefrou est le chef-lieu de la province de Sefrou, au pied du Moyen Atlas, à environ 850 m d'altitude et à une trentaine de kilomètres au sud-est de Fès.",
   "ar": "صفرو عاصمة إقليم صفرو، تقع عند سفوح الأطلس المتوسط على ارتفاع يقارب 850 مترا، وعلى بعد نحو 30 كيلومترا جنوب شرق فاس."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier Mohammed V de Sefrou (à Sefrou)",
    "ar": "المركز الاستشفائي محمد الخامس بصفرو",
    "city": "Sefrou"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sefrou",
    "url": "https://en.wikipedia.org/wiki/Sefrou"
   },
   {
    "label": "Fes News – CH Mohammed V de Sefrou",
    "url": "https://fesnews.media/?p=319461"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "tahla": {
  "province": {
   "fr": "Province de Taza",
   "ar": "إقليم تازة"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Tahla est une ville de la province de Taza, dans la région Fès-Meknès.",
   "ar": "تاهلة مدينة تابعة لإقليم تازة في جهة فاس مكناس."
  },
  "hospitals": [
   {
    "fr": "Hôpital Ibn Baja de Taza (centre hospitalier avec service des urgences, à Taza)",
    "ar": "مستشفى ابن باجة بتازة",
    "city": "Taza"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tahla, Morocco",
    "url": "https://en.wikipedia.org/wiki/Tahla,_Morocco"
   },
   {
    "label": "Maroc Diplomatique – hôpital provincial Ibn Baja",
    "url": "https://maroc-diplomatique.net/taza-le-ministre-de-la-sante-visite-lhopital-provincial-ibn-baja-apres-sa-rehabilitation/"
   },
   {
    "label": "Fes News – urgences de l'hôpital Ibn Bajja",
    "url": "https://fesnews.media/?p=319034"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "taounate": {
  "province": {
   "fr": "Province de Taounate",
   "ar": "إقليم تاونات"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Taounate est le chef-lieu de la province de Taounate, dans le sud du Rif, sur un plateau dominant la vallée de l'oued Sra, à environ 566 m d'altitude.",
   "ar": "تاونات عاصمة إقليم تاونات، تقع في جنوب جبال الريف فوق هضبة تطل على وادي سرا، على ارتفاع يقارب 566 مترا."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Taounate (à Taounate)",
    "ar": "المستشفى الإقليمي بتاونات",
    "city": "Taounate"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Taounate",
    "url": "https://en.wikipedia.org/wiki/Taounate"
   },
   {
    "label": "Maroc.ma – offre de soins à Taounate",
    "url": "https://www.maroc.ma/fr/actualites/taounate-plus-de-15-mmdh-dinvestissements-pour-renforcer-loffre-de-soins-lhorizon-2028"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "taza": {
  "province": {
   "fr": "Province de Taza",
   "ar": "إقليم تازة"
  },
  "region": {
   "fr": "Fès-Meknès",
   "ar": "جهة فاس مكناس"
  },
  "about": {
   "fr": "Taza est le chef-lieu de la province de Taza, dans le couloir entre le Rif et le Moyen Atlas, à environ 120 km à l'est de Fès, sur la route nationale N6 Fès–Oujda.",
   "ar": "تازة عاصمة إقليم تازة، تقع في الممر الفاصل بين جبال الريف والأطلس المتوسط، على بعد نحو 120 كيلومترا شرق فاس، على الطريق الوطنية رقم 6 بين فاس ووجدة."
  },
  "hospitals": [
   {
    "fr": "Hôpital Ibn Baja de Taza (centre hospitalier avec service des urgences, à Taza)",
    "ar": "مستشفى ابن باجة بتازة",
    "city": "Taza"
   },
   {
    "fr": "CHU Hassan II de Fès (centre hospitalier universitaire, à Fès)",
    "ar": "المركز الاستشفائي الجامعي الحسن الثاني بفاس",
    "city": "Fès"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Taza",
    "url": "https://en.wikipedia.org/wiki/Taza"
   },
   {
    "label": "Maroc Diplomatique – hôpital provincial Ibn Baja",
    "url": "https://maroc-diplomatique.net/taza-le-ministre-de-la-sante-visite-lhopital-provincial-ibn-baja-apres-sa-rehabilitation/"
   },
   {
    "label": "Fes News – urgences de l'hôpital Ibn Bajja",
    "url": "https://fesnews.media/?p=319034"
   },
   {
    "label": "TelQuel – CHU Hassan II de Fès",
    "url": "https://telquel.ma/instant-t/2026/06/24/lhopital-hassan-ii-de-fes-dement-avoir-refuse-la-prise-en-charge-dun-enfant-victime-dun-accident-de-la-route-a-taza_1995845/"
   }
  ]
 },
 "ain-aouda": {
  "province": {
   "fr": "Préfecture de Skhirate-Témara",
   "ar": "عمالة الصخيرات تمارة"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Aïn Aouda est une ville de la préfecture de Skhirate-Témara, dans la région Rabat-Salé-Kénitra.",
   "ar": "عين عودة مدينة تابعة لعمالة الصخيرات تمارة في جهة الرباط سلا القنيطرة."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial Lalla Aïcha (avec service des urgences, à Témara)",
    "ar": "المركز الاستشفائي الإقليمي للا عائشة بتمارة",
    "city": "Témara"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Aïn El Aouda",
    "url": "https://en.wikipedia.org/wiki/A%C3%AFn_El_Aouda"
   },
   {
    "label": "Le360 – CHP Lalla Aïcha de Témara",
    "url": "https://fr.le360.ma/societe/temara-le-centre-hospitalier-provincial-lalla-aicha-ouvre-ses-portes-ce-vendredi-4-mars-255913/"
   }
  ]
 },
 "mechra-bel-ksiri": {
  "province": {
   "fr": "Province de Sidi Kacem",
   "ar": "إقليم سيدي قاسم"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Mechra Bel Ksiri est une ville de la province de Sidi Kacem, dans la région Rabat-Salé-Kénitra.",
   "ar": "مشرع بلقصيري مدينة تابعة لإقليم سيدي قاسم في جهة الرباط سلا القنيطرة."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Sidi Kacem (à Sidi Kacem)",
    "ar": "المركز الاستشفائي الإقليمي بسيدي قاسم",
    "city": "Sidi Kacem"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Mechra Bel Ksiri",
    "url": "https://en.wikipedia.org/wiki/Mechra_Bel_Ksiri"
   },
   {
    "label": "Medias24 – offre de santé, province de Sidi Kacem",
    "url": "https://medias24.com/2019/05/27/loffre-de-sante-se-renforce-dans-la-province-de-sidi-kacem/"
   },
   {
    "label": "Hespress FR – CHP de Sidi Kacem",
    "url": "https://fr.hespress.com/73861-sidi-kacem-mise-en-service-dune-unite-de-radiologie-au-centre-hospitalier-provincial.html"
   }
  ]
 },
 "moulay-bousselham": {
  "province": {
   "fr": "Province de Kénitra",
   "ar": "إقليم القنيطرة"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Moulay Bousselham est une ville côtière de la province de Kénitra, dans la région Rabat-Salé-Kénitra.",
   "ar": "مولاي بوسلهام مدينة ساحلية تابعة لإقليم القنيطرة في جهة الرباط سلا القنيطرة."
  },
  "hospitals": [
   {
    "fr": "Hôpital El Idrissi de Kénitra (hôpital public de référence, à Kénitra)",
    "ar": "مستشفى الإدريسي بالقنيطرة",
    "city": "Kénitra"
   },
   {
    "fr": "Centre hospitalier Zemmouri (450 lits, province de Kénitra)",
    "ar": "المركز الاستشفائي الزموري بالقنيطرة",
    "city": "Kénitra"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Moulay Bousselham",
    "url": "https://en.wikipedia.org/wiki/Moulay_Bousselham"
   },
   {
    "label": "La Vie Éco – hôpital El Idrissi à Kénitra",
    "url": "https://www.lavieeco.com/au-royaume/sante-une-operation-complexe-sur-la-colonne-vertebrale-realisee-a-kenitra/"
   },
   {
    "label": "Hespress FR – centre hospitalier Zemmouri",
    "url": "https://fr.hespress.com/376868-le-roi-ordonne-la-mise-en-service-de-lhopital-mohammed-vi-a-al-hoceima-et-de-lhopital-zemmouri-a-kenitra.html"
   }
  ]
 },
 "oulmes": {
  "province": {
   "fr": "Province de Khémisset",
   "ar": "إقليم الخميسات"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Oulmès est une ville et commune rurale de la province de Khémisset, dans la région Rabat-Salé-Kénitra.",
   "ar": "والماس مدينة وجماعة قروية تابعة لإقليم الخميسات في جهة الرباط سلا القنيطرة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Khémisset (avec service des urgences, à Khémisset)",
    "ar": "المستشفى الإقليمي بالخميسات",
    "city": "Khémisset"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Oulmes, Morocco",
    "url": "https://en.wikipedia.org/wiki/Oulmes,_Morocco"
   },
   {
    "label": "Cour des comptes – hôpitaux de la province de Khémisset",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/CH-Provincial-Khemisset.pdf"
   }
  ]
 },
 "rommani": {
  "province": {
   "fr": "Province de Khémisset",
   "ar": "إقليم الخميسات"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Rommani est une ville de la province de Khémisset, située à environ 60 km au sud-est de Rabat.",
   "ar": "الرماني مدينة تابعة لإقليم الخميسات، تقع على بعد نحو 60 كيلومترا جنوب شرق الرباط."
  },
  "hospitals": [
   {
    "fr": "Hôpital local de Rommani (avec service des urgences, à Rommani)",
    "ar": "المستشفى المحلي بالرماني",
    "city": "Rommani"
   },
   {
    "fr": "Hôpital provincial de Khémisset (avec service des urgences, à Khémisset)",
    "ar": "المستشفى الإقليمي بالخميسات",
    "city": "Khémisset"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Rommani",
    "url": "https://en.wikipedia.org/wiki/Rommani"
   },
   {
    "label": "Cour des comptes – hôpitaux de la province de Khémisset",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/CH-Provincial-Khemisset.pdf"
   }
  ]
 },
 "sidi-kacem": {
  "province": {
   "fr": "Province de Sidi Kacem",
   "ar": "إقليم سيدي قاسم"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Sidi Kacem est le chef-lieu de la province de Sidi Kacem ; la ville est desservie par la ligne ferroviaire de l'ONCF et se trouve non loin du site de Volubilis.",
   "ar": "سيدي قاسم عاصمة إقليم سيدي قاسم، ويمر بها خط السكك الحديدية للمكتب الوطني للسكك الحديدية، وتقع غير بعيد عن موقع وليلي الأثري."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Sidi Kacem (à Sidi Kacem)",
    "ar": "المركز الاستشفائي الإقليمي بسيدي قاسم",
    "city": "Sidi Kacem"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sidi Kacem",
    "url": "https://en.wikipedia.org/wiki/Sidi_Kacem"
   },
   {
    "label": "Medias24 – offre de santé, province de Sidi Kacem",
    "url": "https://medias24.com/2019/05/27/loffre-de-sante-se-renforce-dans-la-province-de-sidi-kacem/"
   },
   {
    "label": "Hespress FR – CHP de Sidi Kacem",
    "url": "https://fr.hespress.com/73861-sidi-kacem-mise-en-service-dune-unite-de-radiologie-au-centre-hospitalier-provincial.html"
   }
  ]
 },
 "sidi-slimane": {
  "province": {
   "fr": "Province de Sidi Slimane",
   "ar": "إقليم سيدي سليمان"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Sidi Slimane est le chef-lieu de la province de Sidi Slimane, située entre Kénitra et Meknès.",
   "ar": "سيدي سليمان عاصمة إقليم سيدي سليمان، تقع بين مدينتي القنيطرة ومكناس."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Sidi Slimane (avec service des urgences, à Sidi Slimane)",
    "ar": "المركز الاستشفائي الإقليمي بسيدي سليمان",
    "city": "Sidi Slimane"
   },
   {
    "fr": "Hôpital El Idrissi de Kénitra (hôpital public de référence, à Kénitra)",
    "ar": "مستشفى الإدريسي بالقنيطرة",
    "city": "Kénitra"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sidi Slimane, Morocco",
    "url": "https://en.wikipedia.org/wiki/Sidi_Slimane,_Morocco"
   },
   {
    "label": "Cour des comptes – CHP de Sidi Slimane",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/21_Le-centre-hospitalier-provincial-de-Sidi-Slimane.pdf"
   },
   {
    "label": "La Vie Éco – hôpital El Idrissi à Kénitra",
    "url": "https://www.lavieeco.com/au-royaume/sante-une-operation-complexe-sur-la-colonne-vertebrale-realisee-a-kenitra/"
   }
  ]
 },
 "sidi-yahya-el-gharb": {
  "province": {
   "fr": "Province de Sidi Slimane",
   "ar": "إقليم سيدي سليمان"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Sidi Yahya El Gharb est une ville de la province de Sidi Slimane (elle relevait de la province de Kénitra jusqu'en 2010).",
   "ar": "سيدي يحيى الغرب مدينة تابعة لإقليم سيدي سليمان (كانت تابعة لإقليم القنيطرة حتى سنة 2010)."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Sidi Slimane (avec service des urgences, à Sidi Slimane)",
    "ar": "المركز الاستشفائي الإقليمي بسيدي سليمان",
    "city": "Sidi Slimane"
   },
   {
    "fr": "Hôpital El Idrissi de Kénitra (hôpital public de référence, à Kénitra)",
    "ar": "مستشفى الإدريسي بالقنيطرة",
    "city": "Kénitra"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sidi Yahya El Gharb",
    "url": "https://en.wikipedia.org/wiki/Sidi_Yahya_El_Gharb"
   },
   {
    "label": "Cour des comptes – CHP de Sidi Slimane",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/21_Le-centre-hospitalier-provincial-de-Sidi-Slimane.pdf"
   },
   {
    "label": "La Vie Éco – hôpital El Idrissi à Kénitra",
    "url": "https://www.lavieeco.com/au-royaume/sante-une-operation-complexe-sur-la-colonne-vertebrale-realisee-a-kenitra/"
   }
  ]
 },
 "skhirat": {
  "province": {
   "fr": "Préfecture de Skhirate-Témara",
   "ar": "عمالة الصخيرات تمارة"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Skhirat est une ville côtière de la préfecture de Skhirate-Témara, située entre Rabat et Casablanca.",
   "ar": "الصخيرات مدينة ساحلية تابعة لعمالة الصخيرات تمارة، تقع بين الرباط والدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial Lalla Aïcha (avec service des urgences, à Témara)",
    "ar": "المركز الاستشفائي الإقليمي للا عائشة بتمارة",
    "city": "Témara"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Skhirat",
    "url": "https://en.wikipedia.org/wiki/Skhirat"
   },
   {
    "label": "Le360 – CHP Lalla Aïcha de Témara",
    "url": "https://fr.le360.ma/societe/temara-le-centre-hospitalier-provincial-lalla-aicha-ouvre-ses-portes-ce-vendredi-4-mars-255913/"
   }
  ]
 },
 "souk-el-arbaa": {
  "province": {
   "fr": "Province de Kénitra",
   "ar": "إقليم القنيطرة"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Souk El Arbaa est une ville de la province de Kénitra ; le site antique de Banasa se trouve à 13 km au sud-ouest de la ville.",
   "ar": "سوق الأربعاء الغرب مدينة تابعة لإقليم القنيطرة، ويقع موقع بناصا الأثري على بعد 13 كيلومترا جنوب غربها."
  },
  "hospitals": [
   {
    "fr": "Hôpital El Idrissi de Kénitra (hôpital public de référence, à Kénitra)",
    "ar": "مستشفى الإدريسي بالقنيطرة",
    "city": "Kénitra"
   },
   {
    "fr": "Centre hospitalier Zemmouri (450 lits, province de Kénitra)",
    "ar": "المركز الاستشفائي الزموري بالقنيطرة",
    "city": "Kénitra"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Souk El Arbaa",
    "url": "https://en.wikipedia.org/wiki/Souk_El_Arbaa"
   },
   {
    "label": "La Vie Éco – hôpital El Idrissi à Kénitra",
    "url": "https://www.lavieeco.com/au-royaume/sante-une-operation-complexe-sur-la-colonne-vertebrale-realisee-a-kenitra/"
   },
   {
    "label": "Hespress FR – centre hospitalier Zemmouri",
    "url": "https://fr.hespress.com/376868-le-roi-ordonne-la-mise-en-service-de-lhopital-mohammed-vi-a-al-hoceima-et-de-lhopital-zemmouri-a-kenitra.html"
   }
  ]
 },
 "tamesna": {
  "province": {
   "fr": "Préfecture de Skhirate-Témara",
   "ar": "عمالة الصخيرات تمارة"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Tamesna est une ville nouvelle créée près de Rabat, dans la commune de Sidi Yahya Zaer (préfecture de Skhirate-Témara).",
   "ar": "تامسنا مدينة جديدة أُنشئت قرب الرباط، في جماعة سيدي يحيى زعير التابعة لعمالة الصخيرات تمارة."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial Lalla Aïcha (avec service des urgences, à Témara)",
    "ar": "المركز الاستشفائي الإقليمي للا عائشة بتمارة",
    "city": "Témara"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tamesna, Rabat",
    "url": "https://en.wikipedia.org/wiki/Tamesna,_Rabat"
   },
   {
    "label": "Le360 – CHP Lalla Aïcha de Témara",
    "url": "https://fr.le360.ma/societe/temara-le-centre-hospitalier-provincial-lalla-aicha-ouvre-ses-portes-ce-vendredi-4-mars-255913/"
   }
  ]
 },
 "tiflet": {
  "province": {
   "fr": "Province de Khémisset",
   "ar": "إقليم الخميسات"
  },
  "region": {
   "fr": "Rabat-Salé-Kénitra",
   "ar": "جهة الرباط سلا القنيطرة"
  },
  "about": {
   "fr": "Tiflet est une ville de la province de Khémisset, située entre Rabat (à l'ouest) et Khémisset (à l'est).",
   "ar": "تيفلت مدينة تابعة لإقليم الخميسات، تقع بين الرباط غربا والخميسات شرقا."
  },
  "hospitals": [
   {
    "fr": "Hôpital local de Tiflet (avec service des urgences, à Tiflet)",
    "ar": "المستشفى المحلي بتيفلت",
    "city": "Tiflet"
   },
   {
    "fr": "Hôpital provincial de Khémisset (avec service des urgences, à Khémisset)",
    "ar": "المستشفى الإقليمي بالخميسات",
    "city": "Khémisset"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tiflet",
    "url": "https://en.wikipedia.org/wiki/Tiflet"
   },
   {
    "label": "Cour des comptes – hôpitaux de la province de Khémisset",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/CH-Provincial-Khemisset.pdf"
   }
  ]
 },
 "azilal": {
  "province": {
   "fr": "Province d'Azilal",
   "ar": "إقليم أزيلال"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Azilal est le chef-lieu de la province d'Azilal, dans le Haut Atlas, à environ 1 377 m d'altitude ; les cascades d'Ouzoud sont à 27 km par la route.",
   "ar": "أزيلال هي عاصمة إقليم أزيلال، وتقع في الأطلس الكبير على ارتفاع يقارب 1377 مترًا، وتبعد شلالات أوزود عنها نحو 27 كيلومترًا عبر الطريق."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial d'Azilal (un nouveau centre hospitalier provincial de 120 lits est en construction depuis 2024)",
    "ar": "المستشفى الإقليمي بأزيلال",
    "city": "Azilal"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Azilal",
    "url": "https://en.wikipedia.org/wiki/Azilal"
   },
   {
    "label": "TelQuel – nouvel hôpital provincial d'Azilal (2024)",
    "url": "https://telquel.ma/instant-t/2024/03/12/azilal-coup-denvoi-des-travaux-de-construction-du-nouvel-hopital-provincial_1861330/"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "boujad": {
  "province": {
   "fr": "Province de Khouribga",
   "ar": "إقليم خريبكة"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Boujad (Bejaâd) est une ville du centre du Maroc, dans la province de Khouribga.",
   "ar": "أبي الجعد مدينة في وسط المغرب تابعة لإقليم خريبكة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassan II de Khouribga",
    "ar": "المستشفى الإقليمي الحسن الثاني بخريبكة",
    "city": "Khouribga"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Bejaâd",
    "url": "https://en.wikipedia.org/wiki/Beja%C3%A2d"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي الحسن الثاني بخريبكة (2025)",
    "url": "https://al3omk.com/1103105.html"
   },
   {
    "label": "Le Matin – hôpital provincial Hassan II de Khouribga (2015)",
    "url": "https://lematin.ma/express/2015/politique-de-proximite_l-offre-sanitaire-se-renforce-a-khouribga/221167/amp"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "demnate": {
  "province": {
   "fr": "Province d'Azilal",
   "ar": "إقليم أزيلال"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Demnate est une ville de la province d'Azilal, au pied du Haut Atlas, à environ 110 km à l'est de Marrakech.",
   "ar": "دمنات مدينة تابعة لإقليم أزيلال، تقع عند سفح الأطلس الكبير على بعد نحو 110 كيلومترات شرق مراكش."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Demnate (45 lits, inauguré en 2018, dans la ville)",
    "ar": "مستشفى القرب بدمنات",
    "city": "Demnate"
   },
   {
    "fr": "Hôpital provincial d'Azilal (un nouveau centre hospitalier provincial de 120 lits est en construction depuis 2024)",
    "ar": "المستشفى الإقليمي بأزيلال",
    "city": "Azilal"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Demnate",
    "url": "https://en.wikipedia.org/wiki/Demnate"
   },
   {
    "label": "Le Matin – hôpital de proximité de Demnate (2018)",
    "url": "https://lematin.ma/journal/2018/nouveau-centre-hospitalier-proximite-voit-jour-demnate/294216.html"
   },
   {
    "label": "TelQuel – nouvel hôpital provincial d'Azilal (2024)",
    "url": "https://telquel.ma/instant-t/2024/03/12/azilal-coup-denvoi-des-travaux-de-construction-du-nouvel-hopital-provincial_1861330/"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "fquih-ben-salah": {
  "province": {
   "fr": "Province de Fquih Ben Salah",
   "ar": "إقليم الفقيه بن صالح"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Fquih Ben Salah est le chef-lieu de la province du même nom, dans la région du Tadla au centre du Maroc.",
   "ar": "الفقيه بن صالح هي عاصمة الإقليم الذي يحمل اسمها، وتقع في منطقة تادلة بوسط المغرب."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier de Fquih Ben Salah (250 lits, mis en service en décembre 2025, dans la ville)",
    "ar": "المركز الاستشفائي بالفقيه بن صالح",
    "city": "Fquih Ben Salah"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Fquih Ben Salah",
    "url": "https://en.wikipedia.org/wiki/Fquih_Ben_Salah"
   },
   {
    "label": "EcoActu – Centre hospitalier de Fquih Ben Salah (déc. 2025)",
    "url": "https://ecoactu.ma/lancement-des-services-du-centre-hospitalier-regional-de-fquih-ben-salah-et-de-14-centres-de-sante-dans-la-province-dazilal/"
   },
   {
    "label": "Al3omk – المركز الاستشفائي بالفقيه بن صالح (2025)",
    "url": "https://al3omk.com/1126599.html"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "kasba-tadla": {
  "province": {
   "fr": "Province de Béni Mellal",
   "ar": "إقليم بني ملال"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Kasba Tadla est une ville de la province de Béni Mellal, dans la région de Béni Mellal-Khénifra.",
   "ar": "قصبة تادلة مدينة تابعة لإقليم بني ملال في جهة بني ملال خنيفرة."
  },
  "hospitals": [
   {
    "fr": "Hôpital local Moulay Ismaïl de Kasba Tadla (dans la ville)",
    "ar": "المستشفى المحلي مولاي إسماعيل بقصبة تادلة",
    "city": "Kasba Tadla"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Kasba Tadla",
    "url": "https://en.wikipedia.org/wiki/Kasba_Tadla"
   },
   {
    "label": "Al3omk – المستشفى المحلي مولاي إسماعيل بقصبة تادلة",
    "url": "https://al3omk.com/1128217.html"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "khenifra": {
  "province": {
   "fr": "Province de Khénifra",
   "ar": "إقليم خنيفرة"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Khénifra est une ville entourée par les montagnes de l'Atlas, sur l'oued Oum Er-Rbia ; la route nationale 8, qui relie Marrakech à Fès, traverse la ville.",
   "ar": "خنيفرة مدينة تحيط بها جبال الأطلس وتقع على نهر أم الربيع، ويعبرها الطريق الوطني رقم 8 الرابط بين مراكش وفاس."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Khénifra",
    "ar": "المستشفى الإقليمي بخنيفرة",
    "city": "Khénifra"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Khenifra",
    "url": "https://en.wikipedia.org/wiki/Khenifra"
   },
   {
    "label": "Hespress FR – hôpital provincial de Khénifra",
    "url": "https://fr.hespress.com/502006-khenifra-apres-un-rendez-vous-fixe-en-2028-pour-une-septuagenaire-lhopital-promet-une-prise-en-charge-des-lundi.html"
   },
   {
    "label": "Hespress – المستشفى الإقليمي بخنيفرة (2025)",
    "url": "https://www.hespress.com/1531873-1531873.html"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "mrirt": {
  "province": {
   "fr": "Province de Khénifra",
   "ar": "إقليم خنيفرة"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "M'rirt est une ville de la province de Khénifra, dans la région de Béni Mellal-Khénifra.",
   "ar": "مريرت مدينة تابعة لإقليم خنيفرة في جهة بني ملال خنيفرة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Khénifra",
    "ar": "المستشفى الإقليمي بخنيفرة",
    "city": "Khénifra"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – M'rirt",
    "url": "https://en.wikipedia.org/wiki/M%27rirt"
   },
   {
    "label": "Hespress FR – hôpital provincial de Khénifra",
    "url": "https://fr.hespress.com/502006-khenifra-apres-un-rendez-vous-fixe-en-2028-pour-une-septuagenaire-lhopital-promet-une-prise-en-charge-des-lundi.html"
   },
   {
    "label": "Hespress – المستشفى الإقليمي بخنيفرة (2025)",
    "url": "https://www.hespress.com/1531873-1531873.html"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "oued-zem": {
  "province": {
   "fr": "Province de Khouribga",
   "ar": "إقليم خريبكة"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Oued Zem est une ville de la province de Khouribga, au centre du Maroc, située entre l'axe Casablanca–Béni Mellal et l'axe Rabat–Marrakech.",
   "ar": "وادي زم مدينة تابعة لإقليم خريبكة بوسط المغرب، تقع بين محور الدار البيضاء–بني ملال ومحور الرباط–مراكش."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité Mohammed V d'Oued Zem (dans la ville)",
    "ar": "مستشفى القرب محمد الخامس بوادي زم",
    "city": "Oued Zem"
   },
   {
    "fr": "Hôpital provincial Hassan II de Khouribga",
    "ar": "المستشفى الإقليمي الحسن الثاني بخريبكة",
    "city": "Khouribga"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Oued Zem",
    "url": "https://en.wikipedia.org/wiki/Oued_Zem"
   },
   {
    "label": "Al3omk – مستشفى القرب محمد الخامس بوادي زم (2025)",
    "url": "https://al3omk.com/1109864.html"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي الحسن الثاني بخريبكة (2025)",
    "url": "https://al3omk.com/1103105.html"
   },
   {
    "label": "Medias24 – hôpital régional de Béni Mellal (2021)",
    "url": "https://medias24.com/2021/05/06/beni-mellal-une-operation-complexe-en-urologie-realisee-avec-succes-a-lhopital-regional/"
   }
  ]
 },
 "souk-sebt-oulad-nemma": {
  "province": {
   "fr": "Province de Fquih Ben Salah",
   "ar": "إقليم الفقيه بن صالح"
  },
  "region": {
   "fr": "Béni Mellal-Khénifra",
   "ar": "جهة بني ملال خنيفرة"
  },
  "about": {
   "fr": "Souk Sebt Oulad Nemma est une ville de la province de Fquih Ben Salah, dans la région de Béni Mellal-Khénifra.",
   "ar": "سوق السبت أولاد النمة مدينة تابعة لإقليم الفقيه بن صالح في جهة بني ملال خنيفرة."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Souk Sebt Oulad Nemma (dans la ville)",
    "ar": "مستشفى القرب بسوق السبت أولاد النمة",
    "city": "Souk Sebt Oulad Nemma"
   },
   {
    "fr": "Centre hospitalier de Fquih Ben Salah (250 lits, mis en service en décembre 2025, dans la ville)",
    "ar": "المركز الاستشفائي بالفقيه بن صالح",
    "city": "Fquih Ben Salah"
   },
   {
    "fr": "Centre hospitalier régional de Béni Mellal (hôpital régional, à Béni Mellal)",
    "ar": "المستشفى الجهوي ببني ملال (المركز الاستشفائي الجهوي)",
    "city": "Béni Mellal"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Souk Sebt Ouled Nemma",
    "url": "https://en.wikipedia.org/wiki/Souk_Sebt_Ouled_Nemma"
   },
   {
    "label": "Hespress – مستشفى القرب بسوق السبت وتحويلات إلى الفقيه بن صالح وبني ملال (2024)",
    "url": "https://www.hespress.com/1448727-1448727.html"
   },
   {
    "label": "EcoActu – Centre hospitalier de Fquih Ben Salah (déc. 2025)",
    "url": "https://ecoactu.ma/lancement-des-services-du-centre-hospitalier-regional-de-fquih-ben-salah-et-de-14-centres-de-sante-dans-la-province-dazilal/"
   }
  ]
 },
 "ain-harrouda": {
  "province": {
   "fr": "Préfecture de Mohammédia",
   "ar": "عمالة المحمدية"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Aïn Harrouda est une ville de la préfecture de Mohammédia, à environ 17 km au nord-est de Casablanca.",
   "ar": "عين حرودة مدينة تابعة لعمالة المحمدية، وتقع على بعد نحو 17 كيلومترًا شمال شرق الدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier préfectoral Moulay Abdellah de Mohammédia",
    "ar": "المركز الاستشفائي مولاي عبد الله بالمحمدية",
    "city": "Mohammédia"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Aïn Harrouda",
    "url": "https://en.wikipedia.org/wiki/A%C3%AFn_Harrouda"
   },
   {
    "label": "Cour des comptes – Centre hospitalier préfectoral Moulay Abdellah de Mohammédia",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/19_Le-Centre-hospitalier-prefectoral-Moulay-Abdellah-de-Mohammedia.pdf"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "azemmour": {
  "province": {
   "fr": "Province d'El Jadida",
   "ar": "إقليم الجديدة"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Azemmour est une ville côtière de la province d'El Jadida, sur la rive gauche de l'Oum Er-Rbia, à environ 75 km de Casablanca.",
   "ar": "أزمور مدينة ساحلية تابعة لإقليم الجديدة، تقع على الضفة اليسرى لنهر أم الربيع على بعد نحو 75 كيلومترًا من الدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Hôpital local d'Azemmour (rattaché au Centre hospitalier provincial d'El Jadida, dans la ville)",
    "ar": "المستشفى المحلي بأزمور",
    "city": "Azemmour"
   },
   {
    "fr": "Hôpital provincial Mohammed V d'El Jadida (Centre hospitalier provincial d'El Jadida)",
    "ar": "المستشفى الإقليمي محمد الخامس بالجديدة",
    "city": "El Jadida"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Azemmour",
    "url": "https://en.wikipedia.org/wiki/Azemmour"
   },
   {
    "label": "Cour des comptes – Centre hospitalier provincial d'El Jadida",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/21.-Hopital-provincial-Eljadida.pdf"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "bir-jdid": {
  "province": {
   "fr": "Province d'El Jadida",
   "ar": "إقليم الجديدة"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Bir Jdid est une ville de la côte atlantique, dans la province d'El Jadida, entre El Jadida et Casablanca.",
   "ar": "البئر الجديد مدينة على الساحل الأطلسي تابعة لإقليم الجديدة، تقع بين الجديدة والدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mohammed V d'El Jadida (Centre hospitalier provincial d'El Jadida)",
    "ar": "المستشفى الإقليمي محمد الخامس بالجديدة",
    "city": "El Jadida"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Bir Jdid",
    "url": "https://en.wikipedia.org/wiki/Bir_Jdid"
   },
   {
    "label": "Cour des comptes – Centre hospitalier provincial d'El Jadida",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/21.-Hopital-provincial-Eljadida.pdf"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "dar-bouazza": {
  "province": {
   "fr": "Province de Nouaceur",
   "ar": "إقليم النواصر"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Dar Bouazza est une commune côtière de la province de Nouaceur, sur l'Atlantique, à environ 20 km à l'ouest de Casablanca.",
   "ar": "دار بوعزة جماعة ساحلية على المحيط الأطلسي تابعة لإقليم النواصر، وتقع على بعد نحو 20 كيلومترًا غرب الدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Bouskoura (province de Nouaceur)",
    "ar": "مستشفى القرب ببوسكورة",
    "city": "Bouskoura"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Dar Bouazza",
    "url": "https://en.wikipedia.org/wiki/Dar_Bouazza"
   },
   {
    "label": "PAM – مستشفى القرب ببوسكورة (2020)",
    "url": "https://pam.ma/en/بكوري-يطلع-على-تجهيزات-مستشفى-القرب-بب/"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "had-soualem": {
  "province": {
   "fr": "Province de Berrechid",
   "ar": "إقليم برشيد"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Had Soualem est une commune urbaine de la province de Berrechid, dans la région de Casablanca-Settat.",
   "ar": "حد السوالم جماعة حضرية تابعة لإقليم برشيد في جهة الدار البيضاء سطات."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Berrechid",
    "ar": "المستشفى الإقليمي ببرشيد",
    "city": "Berrechid"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Soualem",
    "url": "https://en.wikipedia.org/wiki/Soualem"
   },
   {
    "label": "CityPopulation – Had Soualem",
    "url": "https://citypopulation.de/en/morocco/grandcasablancasettat/berrechid/11701090__had_soualem"
   },
   {
    "label": "Hespress – المستشفى الإقليمي ببرشيد (2023)",
    "url": "https://www.hespress.com/1210945-1210945.html"
   },
   {
    "label": "Le360 – hôpital public de Berrechid (2025)",
    "url": "https://fr.le360.ma/societe/nouvelle-crise-sanitaire-a-berrechid-un-hopital-sous-tension-et-un-projet-abandonne_XBLCU5ATFRC57CM4ITBRYP53IQ/"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "mediouna": {
  "province": {
   "fr": "Province de Médiouna",
   "ar": "إقليم مديونة"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Médiouna est le chef-lieu de la province de Médiouna, en banlieue de Casablanca, sur la route nationale 9, à environ 18,6 km au sud-est du centre de Casablanca.",
   "ar": "مديونة هي مقر إقليم مديونة، وتقع في ضاحية الدار البيضاء على الطريق الوطنية رقم 9، على بعد نحو 18,6 كيلومترًا جنوب شرق وسط الدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Médiouna",
    "ar": "المستشفى الإقليمي بمديونة",
    "city": "Médiouna"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Mediouna",
    "url": "https://en.wikipedia.org/wiki/Mediouna,_Morocco"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "sidi-bennour": {
  "province": {
   "fr": "Province de Sidi Bennour",
   "ar": "إقليم سيدي بنور"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Sidi Bennour est une ville de la province de Sidi Bennour, dans le Doukkala, à environ 67 km d'El Jadida.",
   "ar": "سيدي بنور مدينة تابعة لإقليم سيدي بنور في منطقة دكالة، وتقع على بعد نحو 67 كيلومترًا من الجديدة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Sidi Bennour",
    "ar": "المستشفى الإقليمي بسيدي بنور",
    "city": "Sidi Bennour"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sidi Bennour",
    "url": "https://en.wikipedia.org/wiki/Sidi_Bennour"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي لسيدي بنور (2023)",
    "url": "https://al3omk.com/?p=839956"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "tit-mellil": {
  "province": {
   "fr": "Province de Médiouna",
   "ar": "إقليم مديونة"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Tit Mellil est une banlieue au sud-est de Casablanca, dans la province de Médiouna, sur la route nationale 9, à environ 16 km du centre de Casablanca.",
   "ar": "تيط مليل ضاحية جنوب شرق الدار البيضاء تابعة لإقليم مديونة، تقع على الطريق الوطنية رقم 9 على بعد نحو 16 كيلومترًا من وسط الدار البيضاء."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Médiouna",
    "ar": "المستشفى الإقليمي بمديونة",
    "city": "Médiouna"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tit Mellil",
    "url": "https://en.wikipedia.org/wiki/Tit_Mellil"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "zemamra": {
  "province": {
   "fr": "Province de Sidi Bennour",
   "ar": "إقليم سيدي بنور"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Zemamra est une ville de la province de Sidi Bennour, dans la région de Casablanca-Settat.",
   "ar": "الزمامرة مدينة تابعة لإقليم سيدي بنور في جهة الدار البيضاء سطات."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Sidi Bennour",
    "ar": "المستشفى الإقليمي بسيدي بنور",
    "city": "Sidi Bennour"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Zemamra",
    "url": "https://en.wikipedia.org/wiki/Zemamra"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي لسيدي بنور (2023)",
    "url": "https://al3omk.com/?p=839956"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "oualidia": {
  "province": {
   "fr": "Province de Sidi Bennour",
   "ar": "إقليم سيدي بنور"
  },
  "region": {
   "fr": "Casablanca-Settat",
   "ar": "جهة الدار البيضاء سطات"
  },
  "about": {
   "fr": "Oualidia est une localité de la côte atlantique, au bord d'une lagune protégée, entre El Jadida et Safi, dans la province de Sidi Bennour, à la limite de la région de Marrakech-Safi.",
   "ar": "الوليدية بلدة على الساحل الأطلسي بجوار بحيرة محمية، تقع بين الجديدة وآسفي في إقليم سيدي بنور عند حدود جهة مراكش آسفي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Sidi Bennour",
    "ar": "المستشفى الإقليمي بسيدي بنور",
    "city": "Sidi Bennour"
   },
   {
    "fr": "CHU Ibn Rochd de Casablanca (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي ابن رشد بالدار البيضاء",
    "city": "Casablanca"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Oualidia",
    "url": "https://en.wikipedia.org/wiki/Oualidia"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي لسيدي بنور (2023)",
    "url": "https://al3omk.com/?p=839956"
   },
   {
    "label": "Al3omk – hôpital de Médiouna et CHU Ibn Rochd (2025)",
    "url": "https://al3omk.com/1111717.html"
   }
  ]
 },
 "ait-ourir": {
  "province": {
   "fr": "Province d'Al Haouz",
   "ar": "إقليم الحوز"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Aït Ourir est la plus grande ville de la province d'Al Haouz, sur la rive nord de l'oued Zat, à environ 33 km à l'est de Marrakech.",
   "ar": "أيت أورير أكبر مدن إقليم الحوز، تقع على الضفة الشمالية لوادي الزات على بعد نحو 33 كيلومترًا شرق مراكش."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité d'Aït Ourir (45 lits, avec urgences, ouvert en avril 2026, dans la ville)",
    "ar": "مستشفى القرب بأيت أورير",
    "city": "Aït Ourir"
   },
   {
    "fr": "Centre hospitalier régional de Marrakech",
    "ar": "المركز الاستشفائي الجهوي بمراكش",
    "city": "Marrakech"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Ait Ourir",
    "url": "https://en.wikipedia.org/wiki/Ait_Ourir"
   },
   {
    "label": "H24info – hôpital de proximité d'Aït Ourir (2026)",
    "url": "https://h24info.ma/?p=991872"
   },
   {
    "label": "La Vie éco – hôpital de proximité d'Aït Ourir (2026)",
    "url": "https://www.lavieeco.com/au-royaume/tehraoui-270-000-beneficiaires-de-lhopital-de-proximite-dait-ourir/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "ben-guerir": {
  "province": {
   "fr": "Province de Rehamna",
   "ar": "إقليم الرحامنة"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Ben Guerir est une ville de la province de Rehamna, sur la route nationale 9 entre Casablanca et Marrakech, à un carrefour vers Settat, Youssoufia et El Kelâa des Sraghna.",
   "ar": "ابن جرير مدينة تابعة لإقليم الرحامنة، تقع على الطريق الوطنية رقم 9 بين الدار البيضاء ومراكش، وعند ملتقى طرق نحو سطات واليوسفية وقلعة السراغنة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Ben Guerir (établissement de référence de la province de Rehamna)",
    "ar": "المستشفى الإقليمي بابن جرير",
    "city": "Ben Guerir"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Ben Guerir",
    "url": "https://en.wikipedia.org/wiki/Ben_Guerir"
   },
   {
    "label": "PAM – المستشفى الإقليمي ابن جرير (2025)",
    "url": "https://pam.ma/en/الزعيم-ينقل-لوزير-الصحة-الوضعية-الحرج/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "chichaoua": {
  "province": {
   "fr": "Province de Chichaoua",
   "ar": "إقليم شيشاوة"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Chichaoua est le chef-lieu de la province de Chichaoua, dans la région de Marrakech-Safi.",
   "ar": "شيشاوة هي عاصمة إقليم شيشاوة في جهة مراكش آسفي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mohammed VI de Chichaoua",
    "ar": "المستشفى الإقليمي محمد السادس بشيشاوة",
    "city": "Chichaoua"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Chichaoua",
    "url": "https://en.wikipedia.org/wiki/Chichaoua"
   },
   {
    "label": "Maroc Diplomatique – hôpital provincial de Chichaoua (2023)",
    "url": "https://maroc-diplomatique.net/seisme-dal-haouz-les-dernieres-victimes-sappretent-a-quitter-lhopital-provincial-de-chichaoua/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "el-kelaa-des-sraghna": {
  "province": {
   "fr": "Province d'El Kelâa des Sraghna",
   "ar": "إقليم قلعة السراغنة"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "El Kelâa des Sraghna est le chef-lieu de la province du même nom, au centre du Maroc, à environ 400 m d'altitude.",
   "ar": "قلعة السراغنة هي عاصمة الإقليم الذي يحمل اسمها، وتقع في وسط المغرب على ارتفاع يقارب 400 متر."
  },
  "hospitals": [
   {
    "fr": "Hôpital Essalama (Centre hospitalier provincial d'El Kelâa des Sraghna)",
    "ar": "مستشفى السلامة (المركز الاستشفائي الإقليمي بقلعة السراغنة)",
    "city": "El Kelâa des Sraghna"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Kalaat Sraghna",
    "url": "https://en.wikipedia.org/wiki/Kalaat_Sraghna"
   },
   {
    "label": "Cour des comptes – Centre hospitalier provincial d'El Kelâa des Sraghna",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/20_Le-centre-hospitalier-provincial-de-Kelaa-de-Sraghna.pdf"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "essaouira": {
  "province": {
   "fr": "Province d'Essaouira",
   "ar": "إقليم الصويرة"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Essaouira est une ville portuaire de la côte atlantique, dans l'ouest du Maroc, reliée à Marrakech par une route directe.",
   "ar": "الصويرة مدينة ساحلية ومينائية على المحيط الأطلسي غرب المغرب، يربطها بمراكش طريق مباشر."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Sidi Mohammed Ben Abdallah d'Essaouira",
    "ar": "المستشفى الإقليمي سيدي محمد بن عبد الله بالصويرة",
    "city": "Essaouira"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikiwand (Wikipedia) – Essaouira",
    "url": "https://www.wikiwand.com/en/Essaouira"
   },
   {
    "label": "TelQuel – hôpital provincial Sidi Mohammed Ben Abdallah (2025)",
    "url": "https://telquel.ma/instant-t/2025/09/22/essaouira-10-arrestations-lors-dune-protestation-devant-lhopital-provincial_1951718/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "sebt-gzoula": {
  "province": {
   "fr": "Province de Safi",
   "ar": "إقليم آسفي"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Sebt Gzoula est une ville de la province de Safi, dans la région de Marrakech-Safi.",
   "ar": "سبت جزولة مدينة تابعة لإقليم آسفي في جهة مراكش آسفي."
  },
  "hospitals": [
   {
    "fr": "Hôpital Mohammed V de Safi",
    "ar": "مستشفى محمد الخامس بآسفي",
    "city": "Safi"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sebt Gzoula",
    "url": "https://en.wikipedia.org/wiki/Sebt_Gzoula"
   },
   {
    "label": "Hespress FR – hôpital Mohammed V de Safi (déc. 2025)",
    "url": "https://fr.hespress.com/454176-454176.html"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "tamansourt": {
  "province": {
   "fr": "Préfecture de Marrakech",
   "ar": "عمالة مراكش"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Tamansourt est une ville nouvelle satellite de Marrakech, rattachée à la préfecture de Marrakech.",
   "ar": "تامنصورت مدينة جديدة تابعة لمراكش، وتنتمي إلى عمالة مراكش."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier régional de Marrakech",
    "ar": "المركز الاستشفائي الجهوي بمراكش",
    "city": "Marrakech"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "CityPopulation – Tamansourt",
    "url": "https://citypopulation.de/en/morocco/marrakechsafi/marrakech/35103033__tamansourt/"
   },
   {
    "label": "Le360 – Tamansourt, ville nouvelle (2015)",
    "url": "https://fr.le360.ma/societe/tamansourt-la-ville-nouvelle-peine-a-se-remplir-29879/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "youssoufia": {
  "province": {
   "fr": "Province de Youssoufia",
   "ar": "إقليم اليوسفية"
  },
  "region": {
   "fr": "Marrakech-Safi",
   "ar": "جهة مراكش آسفي"
  },
  "about": {
   "fr": "Youssoufia est le chef-lieu de la province de Youssoufia ; la ville, connue pour ses phosphates, a été fondée en 1931 pour exploiter le bassin des Gantour.",
   "ar": "اليوسفية هي عاصمة إقليم اليوسفية، وهي مدينة معروفة بالفوسفاط أُسست سنة 1931 لاستغلال حوض الكنتور."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial Princesse Lalla Hasnaa de Youssoufia",
    "ar": "المركز الاستشفائي الإقليمي الأميرة للا حسناء باليوسفية",
    "city": "Youssoufia"
   },
   {
    "fr": "CHU Mohammed VI de Marrakech (centre hospitalier universitaire)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بمراكش",
    "city": "Marrakech"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Youssoufia",
    "url": "https://en.wikipedia.org/wiki/Youssoufia,_Morocco"
   },
   {
    "label": "Le360 – CHP Princesse Lalla Hasnaa de Youssoufia (2023)",
    "url": "https://fr.le360.ma/societe/youssoufia-le-directeur-du-centre-hospitalier-provincial-limoge-apres-un-accouchement-dans-le-jardin_MWQIBBP2MZAC7MY6AZDW4UQQTI/"
   },
   {
    "label": "Cour des comptes – CHR de Marrakech (mentions du CHU Mohammed VI)",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/15.-Hopital-regional-Marrakech.pdf"
   }
  ]
 },
 "boumalne-dades": {
  "province": {
   "fr": "Province de Tinghir",
   "ar": "إقليم تنغير"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Boumalne Dadès est une ville de la province de Tinghir, située à environ 1 560 m d'altitude au débouché de la haute vallée du Dadès, au bord d'un plateau désertique.",
   "ar": "بومالن دادس مدينة تابعة لإقليم تنغير، تقع على ارتفاع يقارب 1560 مترًا عند مخرج وادي دادس الأعلى، على حافة هضبة صحراوية."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Boumalne Dadès (dans la ville, 45 lits)",
    "ar": "مستشفى القرب بومالن دادس (في المدينة، 45 سريرًا)",
    "city": "Boumalne Dadès"
   },
   {
    "fr": "Centre hospitalier provincial de Tinghir (hôpital provincial à Tinghir)",
    "ar": "المركز الاستشفائي الإقليمي لتنغير (المستشفى الإقليمي بتنغير)",
    "city": "Tinghir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Boumalne Dades",
    "url": "https://en.wikipedia.org/wiki/Boumalne_Dades"
   },
   {
    "label": "Hespress FR – hôpital de proximité Boumalne Dadès",
    "url": "https://fr.hespress.com/470305-mise-en-service-de-19-infrastructures-de-sante-reparties-sur-quatre-regions.html"
   },
   {
    "label": "Al3omk – المركز الاستشفائي الإقليمي لتنغير (2025)",
    "url": "https://al3omk.com/?p=1088298"
   }
  ]
 },
 "erfoud": {
  "province": {
   "fr": "Province d'Errachidia",
   "ar": "إقليم الرشيدية"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Erfoud est une ville-oasis de la province d'Errachidia, dans le Tafilalet, au sud-est du Maroc, à 807 m d'altitude, au nord de Rissani et près des dunes de l'Erg Chebbi (Merzouga).",
   "ar": "أرفود مدينة واحية تابعة لإقليم الرشيدية في منطقة تافيلالت جنوب شرق المغرب، على ارتفاع 807 أمتار، شمال الريصاني وقرب كثبان عرق الشبي (مرزوكة)."
  },
  "hospitals": [
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Erfoud (en)",
    "url": "https://en.wikipedia.org/wiki/Erfoud"
   },
   {
    "label": "Wikipedia – Erfoud (fr)",
    "url": "https://fr.wikipedia.org/wiki/Erfoud"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "errachidia": {
  "province": {
   "fr": "Province d'Errachidia",
   "ar": "إقليم الرشيدية"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Errachidia est le chef-lieu de la province d'Errachidia et la capitale de la région Drâa-Tafilalet. La ville est située sur l'oued Ziz, desservie par la route nationale 10 et par l'aéroport Moulay Ali Chérif.",
   "ar": "الرشيدية عاصمة إقليم الرشيدية وعاصمة جهة درعة تافيلالت، تقع على وادي زيز، ويخدمها الطريق الوطنية رقم 10 ومطار مولاي علي الشريف."
  },
  "hospitals": [
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional dans la ville)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي في المدينة)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Errachidia (fr)",
    "url": "https://fr.wikipedia.org/wiki/Errachidia"
   },
   {
    "label": "Wikipédia – Drâa-Tafilalet",
    "url": "https://fr.wikipedia.org/wiki/Dr%C3%A2a-Tafilalet"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "goulmima": {
  "province": {
   "fr": "Province d'Errachidia",
   "ar": "إقليم الرشيدية"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Goulmima est une oasis agricole de la province d'Errachidia, à environ 1 018 m d'altitude, arrosée par l'oued Ghéris ; elle se trouve à une soixantaine de kilomètres d'Errachidia.",
   "ar": "كلميمة واحة فلاحية تابعة لإقليم الرشيدية، على ارتفاع يقارب 1018 مترًا، يرويها وادي غريس، وتبعد نحو 60 كيلومترًا عن مدينة الرشيدية."
  },
  "hospitals": [
   {
    "fr": "Hôpital local « 20 Août » de Goulmima (dans la ville)",
    "ar": "المستشفى المحلي 20 غشت بكلميمة (في المدينة)",
    "city": "Goulmima"
   },
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Goulmima (en)",
    "url": "https://en.wikipedia.org/wiki/Goulmima"
   },
   {
    "label": "Wikipedia – Goulmima (fr)",
    "url": "https://fr.wikipedia.org/wiki/Goulmima"
   },
   {
    "label": "Hespress – مدينة كلميمة",
    "url": "https://www.hespress.com/369909-369909.html"
   }
  ]
 },
 "kelaat-mgouna": {
  "province": {
   "fr": "Province de Tinghir",
   "ar": "إقليم تنغير"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Kelâat M'Gouna est une ville de la province de Tinghir, connue comme « la vallée des roses », entre les vallées du Dadès et du M'Goun.",
   "ar": "قلعة مكونة مدينة تابعة لإقليم تنغير، تُعرف بـ«وادي الورود»، وتقع بين واديي دادس ومكون."
  },
  "hospitals": [
   {
    "fr": "Hôpital de proximité de Kelâat M'Gouna (dans la ville, 45 lits)",
    "ar": "مستشفى القرب بقلعة مكونة (في المدينة، 45 سريرًا)",
    "city": "Kelâat M'Gouna"
   },
   {
    "fr": "Centre hospitalier provincial de Tinghir (hôpital provincial à Tinghir)",
    "ar": "المركز الاستشفائي الإقليمي لتنغير (المستشفى الإقليمي بتنغير)",
    "city": "Tinghir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Kalaat M'Gouna",
    "url": "https://en.wikipedia.org/wiki/Kalaat_M%27Gouna"
   },
   {
    "label": "Médias24 – hôpital de proximité de Kelâat M'Gouna (2016)",
    "url": "https://medias24.com/2016/03/16/nouvel-hopital-de-proximite-a-kelaat-mgouna/"
   },
   {
    "label": "Al3omk – المركز الاستشفائي الإقليمي لتنغير (2025)",
    "url": "https://al3omk.com/?p=1088298"
   }
  ]
 },
 "midelt": {
  "province": {
   "fr": "Province de Midelt",
   "ar": "إقليم ميدلت"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Midelt est le chef-lieu de la province de Midelt, à environ 1 500 m d'altitude entre le Moyen Atlas et le Haut Atlas oriental, sur la route nationale 13 qui relie Fès et Meknès à Errachidia. Les hivers y sont souvent enneigés.",
   "ar": "ميدلت عاصمة إقليم ميدلت، تقع على ارتفاع يقارب 1500 متر بين الأطلس المتوسط والأطلس الكبير الشرقي، على الطريق الوطنية رقم 13 التي تربط فاس ومكناس بالرشيدية، وغالبًا ما تتساقط فيها الثلوج شتاءً."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial Hassan II de Midelt (hôpital provincial dans la ville)",
    "ar": "المركز الاستشفائي الإقليمي الحسن الثاني بميدلت (المستشفى الإقليمي في المدينة)",
    "city": "Midelt"
   },
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Midelt (en)",
    "url": "https://en.wikipedia.org/wiki/Midelt"
   },
   {
    "label": "Wikipedia – Midelt (fr)",
    "url": "https://fr.wikipedia.org/wiki/Midelt"
   },
   {
    "label": "Hespress – المركز الاستشفائي الإقليمي الحسن الثاني بميدلت",
    "url": "https://www.hespress.com/1139712-1139712.html"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "ouarzazate": {
  "province": {
   "fr": "Province de Ouarzazate",
   "ar": "إقليم ورزازات"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Ouarzazate, « la porte du désert », est le chef-lieu de la province de Ouarzazate, à environ 1 150 m d'altitude au pied du Haut Atlas. Carrefour routier vers Marrakech (col du Tizi n'Tichka), le Tafilalet et la vallée du Drâa, elle dispose d'un aéroport international.",
   "ar": "ورزازات، «باب الصحراء»، عاصمة إقليم ورزازات، تقع على ارتفاع يقارب 1150 مترًا عند سفوح الأطلس الكبير. وهي ملتقى طرق نحو مراكش عبر ممر تيزي نتيشكا ونحو تافيلالت ووادي درعة، وتتوفر على مطار دولي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Sidi Hssain (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي سيدي حساين (المستشفى الإقليمي في المدينة)",
    "city": "Ouarzazate"
   },
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Ouarzazate (fr)",
    "url": "https://fr.wikipedia.org/wiki/Ouarzazate"
   },
   {
    "label": "Hespress FR – hôpital provincial Sidi Hssain, Ouarzazate",
    "url": "https://fr.hespress.com/501017-ouarzazate-deux-responsables-de-la-sante-revoques-sur-fond-de-dysfonctionnements-dans-les-hopitaux.html"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "rissani": {
  "province": {
   "fr": "Province d'Errachidia",
   "ar": "إقليم الرشيدية"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Rissani est une ville de la province d'Errachidia, proche d'Erfoud ; c'est la ville importante la plus proche de l'Erg Chebbi. Elle est située à environ 760 m d'altitude, près du site historique de Sijilmassa.",
   "ar": "الريصاني مدينة تابعة لإقليم الرشيدية قرب أرفود، وهي أقرب مدينة كبيرة إلى عرق الشبي، تقع على ارتفاع يقارب 760 مترًا قرب موقع سجلماسة التاريخي."
  },
  "hospitals": [
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Rissani",
    "url": "https://en.wikipedia.org/wiki/Rissani"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "tinejdad": {
  "province": {
   "fr": "Province d'Errachidia",
   "ar": "إقليم الرشيدية"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Tinejdad est une ville de la province d'Errachidia, dans la région Drâa-Tafilalet.",
   "ar": "تنجداد مدينة تابعة لإقليم الرشيدية في جهة درعة تافيلالت."
  },
  "hospitals": [
   {
    "fr": "Centre de santé urbain de niveau 2 de Tinejdad (dans la ville)",
    "ar": "المركز الصحي الحضري من المستوى الثاني بتنجداد (في المدينة)",
    "city": "Tinejdad"
   },
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tinejdad",
    "url": "https://en.wikipedia.org/wiki/Tinejdad"
   },
   {
    "label": "Le360 EN – centre de santé urbain de Tinejdad",
    "url": "https://en.le360.ma/society/more-than-2000-people-benefit-from-multidisciplinary-medical-caravan-in-tinejdad_IKPDD6XVXRGTJG347ZOPMKTYDQ/"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "tinghir": {
  "province": {
   "fr": "Province de Tinghir",
   "ar": "إقليم تنغير"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Tinghir est le chef-lieu de la province de Tinghir, une oasis à environ 1 430 m d'altitude entre le Haut Atlas et l'Anti-Atlas, traversée par l'oued Todgha en aval des gorges du Todgha.",
   "ar": "تنغير عاصمة إقليم تنغير، واحة على ارتفاع يقارب 1430 مترًا بين الأطلس الكبير والأطلس الصغير، يخترقها وادي تودغى أسفل مضايق تودغى."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Tinghir (hôpital provincial dans la ville)",
    "ar": "المركز الاستشفائي الإقليمي لتنغير (المستشفى الإقليمي في المدينة)",
    "city": "Tinghir"
   },
   {
    "fr": "Hôpital régional Moulay Ali Cherif (hôpital régional à Errachidia)",
    "ar": "المستشفى الجهوي مولاي علي الشريف (المستشفى الجهوي بالرشيدية)",
    "city": "Errachidia"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tinghir",
    "url": "https://en.wikipedia.org/wiki/Tinghir"
   },
   {
    "label": "Al3omk – المركز الاستشفائي الإقليمي لتنغير (2025)",
    "url": "https://al3omk.com/?p=1088298"
   },
   {
    "label": "Médias24 – hôpitaux Erfoud, Rissani et hôpital régional Moulay Ali Cherif (2019)",
    "url": "https://medias24.com/2019/01/15/deux-nouveaux-hopitaux-annonces-pour-2021-a-erfoud-et-rissani/"
   }
  ]
 },
 "zagora": {
  "province": {
   "fr": "Province de Zagora",
   "ar": "إقليم زاكورة"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Zagora est le chef-lieu de la province de Zagora, dans la vallée du Drâa, au pied du djebel Zagora.",
   "ar": "زاكورة عاصمة إقليم زاكورة، تقع في وادي درعة عند سفح جبل زاكورة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Zagora (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي لزاكورة (المستشفى الإقليمي في المدينة)",
    "city": "Zagora"
   },
   {
    "fr": "Hôpital provincial Sidi Hssain (hôpital provincial à Ouarzazate)",
    "ar": "المستشفى الإقليمي سيدي حساين (المستشفى الإقليمي بورزازات)",
    "city": "Ouarzazate"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Zagora",
    "url": "https://en.wikipedia.org/wiki/Zagora,_Morocco"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي لزاكورة",
    "url": "https://al3omk.com/434105.html"
   },
   {
    "label": "SNRT News – المستشفى الإقليمي لزاكورة",
    "url": "https://snrtnews.com/ar/article/77349"
   },
   {
    "label": "Hespress FR – hôpital provincial Sidi Hssain, Ouarzazate",
    "url": "https://fr.hespress.com/501017-ouarzazate-deux-responsables-de-la-sante-revoques-sur-fond-de-dysfonctionnements-dans-les-hopitaux.html"
   }
  ]
 },
 "agdz": {
  "province": {
   "fr": "Province de Zagora",
   "ar": "إقليم زاكورة"
  },
  "region": {
   "fr": "Drâa-Tafilalet",
   "ar": "جهة درعة تافيلالت"
  },
  "about": {
   "fr": "Agdz est une municipalité de la province de Zagora, au pied du djebel Kissane, au bord de l'oued Drâa, à environ 65 km au sud de Ouarzazate et 92 km au nord de Zagora.",
   "ar": "أكدز جماعة حضرية تابعة لإقليم زاكورة، تقع عند سفح جبل كيسان على ضفاف وادي درعة، على بعد نحو 65 كيلومترًا جنوب ورزازات و92 كيلومترًا شمال زاكورة."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Sidi Hssain (hôpital provincial à Ouarzazate)",
    "ar": "المستشفى الإقليمي سيدي حساين (المستشفى الإقليمي بورزازات)",
    "city": "Ouarzazate"
   },
   {
    "fr": "Hôpital provincial de Zagora (hôpital provincial à Zagora)",
    "ar": "المستشفى الإقليمي لزاكورة (المستشفى الإقليمي بزاكورة)",
    "city": "Zagora"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Agdz",
    "url": "https://en.wikipedia.org/wiki/Agdz"
   },
   {
    "label": "Wikipedia – Zagora Province",
    "url": "https://en.wikipedia.org/wiki/Zagora_Province"
   },
   {
    "label": "Hespress FR – hôpital provincial Sidi Hssain, Ouarzazate",
    "url": "https://fr.hespress.com/501017-ouarzazate-deux-responsables-de-la-sante-revoques-sur-fond-de-dysfonctionnements-dans-les-hopitaux.html"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي لزاكورة",
    "url": "https://al3omk.com/434105.html"
   }
  ]
 },
 "ait-melloul": {
  "province": {
   "fr": "Préfecture d'Inezgane-Aït Melloul",
   "ar": "عمالة إنزكان أيت ملول"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Aït Melloul est la ville la plus peuplée de la préfecture d'Inezgane-Aït Melloul, dans l'agglomération d'Agadir, sur la rive sud de l'oued Souss, reliée à Inezgane par la route nationale 1. L'aéroport international Agadir Al Massira se trouve sur son territoire.",
   "ar": "أيت ملول أكبر مدن عمالة إنزكان أيت ملول من حيث عدد السكان، ضمن التجمع الحضري لأكادير، على الضفة الجنوبية لوادي سوس، وتربطها بإنزكان الطريق الوطنية رقم 1. ويقع بها مطار أكادير المسيرة الدولي."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial d'Inezgane (hôpital provincial à Inezgane)",
    "ar": "المركز الاستشفائي الإقليمي بإنزكان (المستشفى الإقليمي بإنزكان)",
    "city": "Inezgane"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Aït Melloul",
    "url": "https://en.wikipedia.org/wiki/A%C3%AFt_Melloul"
   },
   {
    "label": "Hespress FR – centre hospitalier provincial d'Inezgane",
    "url": "https://fr.hespress.com/19945-19945.html"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   },
   {
    "label": "Le360 – fermeture progressive de l'hôpital régional d'Agadir, urgences transférées au CHU (mars 2026)",
    "url": "https://fr.le360.ma/societe/fermeture-de-lhopital-regional-dagadir-la-colere-gronde-chez-les-professionnels-de-sante_YEJWYFV3ZZE63KXWRHTBKB2W6A/"
   }
  ]
 },
 "biougra": {
  "province": {
   "fr": "Province de Chtouka-Aït Baha",
   "ar": "إقليم اشتوكة أيت باها"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Biougra est le chef-lieu de la province de Chtouka-Aït Baha, à environ 37 km d'Agadir et 17 km d'Aït Melloul.",
   "ar": "بيوكرى عاصمة إقليم اشتوكة أيت باها، تبعد نحو 37 كيلومترًا عن أكادير و17 كيلومترًا عن أيت ملول."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Chtouka-Aït Baha (hôpital provincial à Biougra)",
    "ar": "المستشفى الإقليمي لاشتوكة أيت باها (المستشفى الإقليمي ببيوكرى)",
    "city": "Biougra"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Biougra",
    "url": "https://en.wikipedia.org/wiki/Biougra"
   },
   {
    "label": "Hespress – المستشفى الإقليمي لاشتوكة آيت باها ببيوكرى",
    "url": "https://www.hespress.com/1702736-1702736.html"
   },
   {
    "label": "Médias24 – offre hospitalière Souss-Massa par province (2024)",
    "url": "https://medias24.com/2025/09/16/souss-massa-panorama-de-loffre-hospitaliere-par-province-en-2024/"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   }
  ]
 },
 "dcheira": {
  "province": {
   "fr": "Préfecture d'Inezgane-Aït Melloul",
   "ar": "عمالة إنزكان أيت ملول"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Dcheira El Jihadia est une ville de la préfecture d'Inezgane-Aït Melloul, à environ 10 km au sud d'Agadir.",
   "ar": "الدشيرة الجهادية مدينة تابعة لعمالة إنزكان أيت ملول، تقع على بعد نحو 10 كيلومترات جنوب أكادير."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial d'Inezgane (hôpital provincial à Inezgane)",
    "ar": "المركز الاستشفائي الإقليمي بإنزكان (المستشفى الإقليمي بإنزكان)",
    "city": "Inezgane"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Dcheira El Jihadia",
    "url": "https://en.wikipedia.org/wiki/Dcheira_El_Jihadia"
   },
   {
    "label": "Hespress FR – centre hospitalier provincial d'Inezgane",
    "url": "https://fr.hespress.com/19945-19945.html"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   },
   {
    "label": "Le360 – fermeture progressive de l'hôpital régional d'Agadir, urgences transférées au CHU (mars 2026)",
    "url": "https://fr.le360.ma/societe/fermeture-de-lhopital-regional-dagadir-la-colere-gronde-chez-les-professionnels-de-sante_YEJWYFV3ZZE63KXWRHTBKB2W6A/"
   }
  ]
 },
 "inezgane": {
  "province": {
   "fr": "Préfecture d'Inezgane-Aït Melloul",
   "ar": "عمالة إنزكان أيت ملول"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Inezgane est le chef-lieu de la préfecture d'Inezgane-Aït Melloul, sur la rive nord de l'oued Souss, à environ 11,5 km au sud d'Agadir. Carrefour des routes nationales N1, N8 et N10.",
   "ar": "إنزكان عاصمة عمالة إنزكان أيت ملول، تقع على الضفة الشمالية لوادي سوس على بعد نحو 11,5 كيلومترًا جنوب أكادير، وهي ملتقى الطرق الوطنية 1 و8 و10."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial d'Inezgane (hôpital provincial dans la ville)",
    "ar": "المركز الاستشفائي الإقليمي بإنزكان (المستشفى الإقليمي في المدينة)",
    "city": "Inezgane"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Inezgane",
    "url": "https://en.wikipedia.org/wiki/Inezgane"
   },
   {
    "label": "Hespress FR – centre hospitalier provincial d'Inezgane",
    "url": "https://fr.hespress.com/19945-19945.html"
   },
   {
    "label": "Médias24 – offre hospitalière Souss-Massa par province (2024)",
    "url": "https://medias24.com/2025/09/16/souss-massa-panorama-de-loffre-hospitaliere-par-province-en-2024/"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   },
   {
    "label": "Le360 – fermeture progressive de l'hôpital régional d'Agadir, urgences transférées au CHU (mars 2026)",
    "url": "https://fr.le360.ma/societe/fermeture-de-lhopital-regional-dagadir-la-colere-gronde-chez-les-professionnels-de-sante_YEJWYFV3ZZE63KXWRHTBKB2W6A/"
   }
  ]
 },
 "ouled-teima": {
  "province": {
   "fr": "Province de Taroudant",
   "ar": "إقليم تارودانت"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Ouled Teïma (ou Houara) est une ville de la province de Taroudant, entourée de terres agricoles et d'une ceinture d'arganiers.",
   "ar": "أولاد تايمة (هوارة) مدينة تابعة لإقليم تارودانت، تحيط بها أراضٍ فلاحية وحزام من غابات الأركان."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mokhtar Soussi (hôpital provincial à Taroudant)",
    "ar": "المستشفى الإقليمي المختار السوسي (المستشفى الإقليمي بتارودانت)",
    "city": "Taroudant"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Oulad Teima",
    "url": "https://en.wikipedia.org/wiki/Oulad_Teima"
   },
   {
    "label": "PAM – المستشفى الإقليمي المختار السوسي بتارودانت",
    "url": "https://pam.ma/en/بلكرموس-يتفقد-المستشفى-الإقليمي-المخ/"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   }
  ]
 },
 "taliouine": {
  "province": {
   "fr": "Province de Taroudant",
   "ar": "إقليم تارودانت"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Taliouine est une ville de la province de Taroudant, célèbre pour sa production de safran et son festival annuel du safran.",
   "ar": "تالوين مدينة تابعة لإقليم تارودانت، تشتهر بإنتاج الزعفران ومهرجانه السنوي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mokhtar Soussi (hôpital provincial à Taroudant)",
    "ar": "المستشفى الإقليمي المختار السوسي (المستشفى الإقليمي بتارودانت)",
    "city": "Taroudant"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Taliouine",
    "url": "https://en.wikipedia.org/wiki/Taliouine"
   },
   {
    "label": "PAM – المستشفى الإقليمي المختار السوسي بتارودانت",
    "url": "https://pam.ma/en/بلكرموس-يتفقد-المستشفى-الإقليمي-المخ/"
   }
  ]
 },
 "taroudant": {
  "province": {
   "fr": "Province de Taroudant",
   "ar": "إقليم تارودانت"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Taroudant est le chef-lieu de la province de Taroudant, à l'est d'Agadir sur la route de Ouarzazate, et au sud de Marrakech.",
   "ar": "تارودانت عاصمة إقليم تارودانت، تقع شرق أكادير على الطريق المؤدية إلى ورزازات، وجنوب مراكش."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Mokhtar Soussi (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي المختار السوسي (المستشفى الإقليمي في المدينة)",
    "city": "Taroudant"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Taroudant",
    "url": "https://en.wikipedia.org/wiki/Taroudant"
   },
   {
    "label": "PAM – المستشفى الإقليمي المختار السوسي بتارودانت",
    "url": "https://pam.ma/en/بلكرموس-يتفقد-المستشفى-الإقليمي-المخ/"
   },
   {
    "label": "Médias24 – offre hospitalière Souss-Massa par province (2024)",
    "url": "https://medias24.com/2025/09/16/souss-massa-panorama-de-loffre-hospitaliere-par-province-en-2024/"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   }
  ]
 },
 "tata": {
  "province": {
   "fr": "Province de Tata",
   "ar": "إقليم طاطا"
  },
  "region": {
   "fr": "Souss-Massa",
   "ar": "جهة سوس ماسة"
  },
  "about": {
   "fr": "Tata est la plus grande ville de la province de Tata, sur une plaine désertique au pied du Jbel Bani, près de l'Anti-Atlas et de la frontière algérienne, sur la route nationale 12. Agadir se trouve à environ 300 km.",
   "ar": "طاطا أكبر مدن إقليم طاطا، تقع في سهل صحراوي عند سفح جبل باني قرب الأطلس الصغير والحدود الجزائرية، على الطريق الوطنية رقم 12، وتبعد نحو 300 كيلومتر عن أكادير."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Tata (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي بطاطا (المستشفى الإقليمي في المدينة)",
    "city": "Tata"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tata",
    "url": "https://en.wikipedia.org/wiki/Tata,_Morocco"
   },
   {
    "label": "Al3omk – المستشفى الإقليمي بطاطا",
    "url": "https://al3omk.com/1133409.html"
   },
   {
    "label": "Médias24 – offre hospitalière Souss-Massa par province (2024)",
    "url": "https://medias24.com/2025/09/16/souss-massa-panorama-de-loffre-hospitaliere-par-province-en-2024/"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   }
  ]
 },
 "assa": {
  "province": {
   "fr": "Province d'Assa-Zag",
   "ar": "إقليم أسا الزاك"
  },
  "region": {
   "fr": "Guelmim-Oued Noun",
   "ar": "جهة كلميم واد نون"
  },
  "about": {
   "fr": "Assa est le chef-lieu de la province d'Assa-Zag, une ville du désert au nord du Jbel Ouarkziz, à environ 100 km au sud-est de Guelmim, traversée par la route nationale 12.",
   "ar": "أسا عاصمة إقليم أسا الزاك، مدينة صحراوية شمال جبل واركزيز، على بعد نحو 100 كيلومتر جنوب شرق كلميم، وتعبرها الطريق الوطنية رقم 12."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial d'Assa (hôpital provincial dans la ville)",
    "ar": "المركز الاستشفائي الإقليمي بأسا (المستشفى الإقليمي في المدينة)",
    "city": "Assa"
   },
   {
    "fr": "Centre hospitalier régional de Guelmim (hôpital régional à Guelmim)",
    "ar": "المركز الاستشفائي الجهوي لكلميم (المستشفى الجهوي بكلميم)",
    "city": "Guelmim"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Assa",
    "url": "https://en.wikipedia.org/wiki/Assa,_Morocco"
   },
   {
    "label": "Maroc.ma – centre hospitalier provincial d'Assa",
    "url": "https://www.maroc.ma/fr/actualites/assa-zag-dar-al-oumouma-dassa-un-espace-de-vie-au-service-de-la-sante-de-la-mere-et-de-lenfant"
   },
   {
    "label": "Hespress – المركز الاستشفائي الجهوي لكلميم",
    "url": "https://www.hespress.com/756604-756604.html"
   }
  ]
 },
 "guelmim": {
  "province": {
   "fr": "Province de Guelmim",
   "ar": "إقليم كلميم"
  },
  "region": {
   "fr": "Guelmim-Oued Noun",
   "ar": "جهة كلميم واد نون"
  },
  "about": {
   "fr": "Guelmim, surnommée « la porte du désert », est la capitale de la région Guelmim-Oued Noun. Elle se trouve au croisement des routes nationales N1 et N12, à environ 200 km d'Agadir.",
   "ar": "كلميم، الملقبة بـ«باب الصحراء»، عاصمة جهة كلميم واد نون، تقع عند ملتقى الطريقين الوطنيتين 1 و12، على بعد نحو 200 كيلومتر من أكادير."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier régional de Guelmim (hôpital régional dans la ville)",
    "ar": "المركز الاستشفائي الجهوي لكلميم (المستشفى الجهوي في المدينة)",
    "city": "Guelmim"
   },
   {
    "fr": "CHU Mohammed VI d'Agadir (centre hospitalier universitaire à Agadir)",
    "ar": "المركز الاستشفائي الجامعي محمد السادس بأكادير (مستشفى جامعي بأكادير)",
    "city": "Agadir"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Guelmim",
    "url": "https://en.wikipedia.org/wiki/Guelmim"
   },
   {
    "label": "Hespress – المركز الاستشفائي الجهوي لكلميم",
    "url": "https://www.hespress.com/756604-756604.html"
   },
   {
    "label": "Al3omk – Guelmim à environ 200 km d'Agadir",
    "url": "https://al3omk.com/808525.html"
   },
   {
    "label": "Le360 – ouverture du CHU Mohammed VI d'Agadir (nov. 2025)",
    "url": "https://fr.le360.ma/societe/ouverture-du-chu-mohammed-vi-dagadir-un-hopital-de-pointe-au-service-de-plus-de-3-millions-de_PHPGZPDJQNH6TDEWMOIUD6MBDU/"
   }
  ]
 },
 "sidi-ifni": {
  "province": {
   "fr": "Province de Sidi Ifni",
   "ar": "إقليم سيدي إفني"
  },
  "region": {
   "fr": "Guelmim-Oued Noun",
   "ar": "جهة كلميم واد نون"
  },
  "about": {
   "fr": "Sidi Ifni est le chef-lieu de la province de Sidi Ifni, une ville côtière sur l'océan Atlantique.",
   "ar": "سيدي إفني عاصمة إقليم سيدي إفني، مدينة ساحلية على المحيط الأطلسي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Sidi Ifni (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي لسيدي إفني (المستشفى الإقليمي في المدينة)",
    "city": "Sidi Ifni"
   },
   {
    "fr": "Centre hospitalier régional de Guelmim (hôpital régional à Guelmim)",
    "ar": "المركز الاستشفائي الجهوي لكلميم (المستشفى الجهوي بكلميم)",
    "city": "Guelmim"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Sidi Ifni",
    "url": "https://en.wikipedia.org/wiki/Sidi_Ifni"
   },
   {
    "label": "Akhbarona – المستشفى الإقليمي لسيدي إفني",
    "url": "https://www.akhbarona.com/politic/9331.html"
   },
   {
    "label": "Hespress – المركز الاستشفائي الجهوي لكلميم",
    "url": "https://www.hespress.com/756604-756604.html"
   }
  ]
 },
 "tan-tan": {
  "province": {
   "fr": "Province de Tan-Tan",
   "ar": "إقليم طانطان"
  },
  "region": {
   "fr": "Guelmim-Oued Noun",
   "ar": "جهة كلميم واد نون"
  },
  "about": {
   "fr": "Tan-Tan est la plus grande ville de la province de Tan-Tan, une ville du désert sur l'oued Ben Khelil, sur la route nationale 1 ; son port, Tan-Tan Plage, est à environ 25 km à l'ouest sur l'Atlantique.",
   "ar": "طانطان أكبر مدن إقليم طانطان، مدينة صحراوية على وادي بن خليل، على الطريق الوطنية رقم 1، ويقع ميناؤها «طانطان الشاطئ» على بعد نحو 25 كيلومترًا غربًا على المحيط الأطلسي."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial Hassan II de Tan-Tan (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي الحسن الثاني بطانطان (المستشفى الإقليمي في المدينة)",
    "city": "Tan-Tan"
   },
   {
    "fr": "Centre hospitalier régional de Guelmim (hôpital régional à Guelmim)",
    "ar": "المركز الاستشفائي الجهوي لكلميم (المستشفى الجهوي بكلميم)",
    "city": "Guelmim"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tan-Tan",
    "url": "https://en.wikipedia.org/wiki/Tan-Tan"
   },
   {
    "label": "Hespress – المستشفى الإقليمي الحسن الثاني بطانطان",
    "url": "https://www.hespress.com/1511500-1511500.html"
   },
   {
    "label": "Hespress – المركز الاستشفائي الجهوي لكلميم",
    "url": "https://www.hespress.com/756604-756604.html"
   }
  ]
 },
 "boujdour": {
  "province": {
   "fr": "Province de Boujdour",
   "ar": "إقليم بوجدور"
  },
  "region": {
   "fr": "Laâyoune-Sakia El Hamra",
   "ar": "جهة العيون الساقية الحمراء"
  },
  "about": {
   "fr": "Boujdour est une ville côtière de la province de Boujdour, près du cap Boujdour, à environ 200 km de Laâyoune.",
   "ar": "بوجدور مدينة ساحلية تابعة لإقليم بوجدور، قرب رأس بوجدور، على بعد نحو 200 كيلومتر من العيون."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier provincial de Boujdour (hôpital provincial dans la ville)",
    "ar": "المركز الاستشفائي الإقليمي لبوجدور (المستشفى الإقليمي في المدينة)",
    "city": "Boujdour"
   },
   {
    "fr": "Centre hospitalier régional Moulay Hassan Ben El Mehdi (hôpital régional à Laâyoune)",
    "ar": "المركز الاستشفائي الجهوي مولاي الحسن بن المهدي (المستشفى الجهوي بالعيون)",
    "city": "Laâyoune"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Boujdour",
    "url": "https://en.wikipedia.org/wiki/Boujdour"
   },
   {
    "label": "Cour des comptes – المركز الاستشفائي الإقليمي لبوجدور",
    "url": "https://www.courdescomptes.ma/wp-content/uploads/2023/01/المركز-الاستشفائي-الإقليمي-لبوجدور.pdf"
   },
   {
    "label": "Hespress FR – CHR Moulay Hassan Ben El Mehdi, futur CHU de Laâyoune (nov. 2026)",
    "url": "https://fr.hespress.com/497067-laayoune-youns-bjijou-sinforme-de-lavancement-du-futur-chu-et-du-chr.html"
   }
  ]
 },
 "laayoune": {
  "province": {
   "fr": "Province de Laâyoune",
   "ar": "إقليم العيون"
  },
  "region": {
   "fr": "Laâyoune-Sakia El Hamra",
   "ar": "جهة العيون الساقية الحمراء"
  },
  "about": {
   "fr": "Laâyoune est la capitale de la région Laâyoune-Sakia El Hamra, au sud de la Saguia el-Hamra, desservie par l'aéroport international Hassan Ier.",
   "ar": "العيون عاصمة جهة العيون الساقية الحمراء، تقع جنوب الساقية الحمراء، ويخدمها مطار الحسن الأول الدولي."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier régional Moulay Hassan Ben El Mehdi (hôpital régional dans la ville)",
    "ar": "المركز الاستشفائي الجهوي مولاي الحسن بن المهدي (المستشفى الجهوي في المدينة)",
    "city": "Laâyoune"
   },
   {
    "fr": "Hôpital des spécialités Hassan II (dans la ville)",
    "ar": "مستشفى التخصصات الحسن الثاني (في المدينة)",
    "city": "Laâyoune"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Laayoune",
    "url": "https://en.wikipedia.org/wiki/Laayoune"
   },
   {
    "label": "Hespress FR – CHR Moulay Hassan Ben El Mehdi, futur CHU de Laâyoune (nov. 2026)",
    "url": "https://fr.hespress.com/497067-laayoune-youns-bjijou-sinforme-de-lavancement-du-futur-chu-et-du-chr.html"
   },
   {
    "label": "La Vie éco – hôpitaux des provinces du Sud (nov. 2025)",
    "url": "https://www.lavieeco.com/au-royaume/hopitaux-chu-et-cliniques-le-boom-sanitaire-des-provinces-du-sud/"
   }
  ]
 },
 "smara": {
  "province": {
   "fr": "Province d'Es-Semara",
   "ar": "إقليم السمارة"
  },
  "region": {
   "fr": "Laâyoune-Sakia El Hamra",
   "ar": "جهة العيون الساقية الحمراء"
  },
  "about": {
   "fr": "Smara est la plus grande ville de la province d'Es-Semara, dans le Sahara ; elle est desservie par un aéroport et des lignes d'autocars vers Laâyoune, Agadir et Marrakech.",
   "ar": "السمارة أكبر مدن إقليم السمارة في الصحراء، ويخدمها مطار وخطوط حافلات نحو العيون وأكادير ومراكش."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial d'Es-Smara (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي بالسمارة (المستشفى الإقليمي في المدينة)",
    "city": "Smara"
   },
   {
    "fr": "Centre hospitalier régional Moulay Hassan Ben El Mehdi (hôpital régional à Laâyoune)",
    "ar": "المركز الاستشفائي الجهوي مولاي الحسن بن المهدي (المستشفى الجهوي بالعيون)",
    "city": "Laâyoune"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Smara",
    "url": "https://en.wikipedia.org/wiki/Smara"
   },
   {
    "label": "Hespress FR – hôpital provincial de Es-Smara (2025)",
    "url": "https://fr.hespress.com/452642-la-fm5-solidarite-organise-une-importante-campagne-medico-chirurgicale-a-es-smara.html"
   },
   {
    "label": "Hespress FR – CHR Moulay Hassan Ben El Mehdi, futur CHU de Laâyoune (nov. 2026)",
    "url": "https://fr.hespress.com/497067-laayoune-youns-bjijou-sinforme-de-lavancement-du-futur-chu-et-du-chr.html"
   }
  ]
 },
 "tarfaya": {
  "province": {
   "fr": "Province de Tarfaya",
   "ar": "إقليم طرفاية"
  },
  "region": {
   "fr": "Laâyoune-Sakia El Hamra",
   "ar": "جهة العيون الساقية الحمراء"
  },
  "about": {
   "fr": "Tarfaya est le chef-lieu de la province de Tarfaya, une ville côtière sur l'Atlantique au niveau du cap Juby, à environ 100 km de Laâyoune.",
   "ar": "طرفاية عاصمة إقليم طرفاية، مدينة ساحلية على المحيط الأطلسي قبالة رأس جوبي، على بعد نحو 100 كيلومتر من العيون."
  },
  "hospitals": [
   {
    "fr": "Hôpital provincial de Tarfaya (hôpital provincial dans la ville)",
    "ar": "المستشفى الإقليمي لطرفاية (المستشفى الإقليمي في المدينة)",
    "city": "Tarfaya"
   },
   {
    "fr": "Centre hospitalier régional Moulay Hassan Ben El Mehdi (hôpital régional à Laâyoune)",
    "ar": "المركز الاستشفائي الجهوي مولاي الحسن بن المهدي (المستشفى الجهوي بالعيون)",
    "city": "Laâyoune"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Tarfaya",
    "url": "https://en.wikipedia.org/wiki/Tarfaya"
   },
   {
    "label": "Le360 – hôpital provincial de Tarfaya (avr. 2026)",
    "url": "https://fr.le360.ma/societe/tarfaya-un-hopital-provincial-qui-redessine-la-carte-sanitaire-dans-le-sud_MW4OVWRQKNAE5NAZJDX64QS36I/"
   },
   {
    "label": "Hespress FR – CHR Moulay Hassan Ben El Mehdi, futur CHU de Laâyoune (nov. 2026)",
    "url": "https://fr.hespress.com/497067-laayoune-youns-bjijou-sinforme-de-lavancement-du-futur-chu-et-du-chr.html"
   }
  ]
 },
 "dakhla": {
  "province": {
   "fr": "Province d'Oued Ed-Dahab",
   "ar": "إقليم وادي الذهب"
  },
  "region": {
   "fr": "Dakhla-Oued Ed-Dahab",
   "ar": "جهة الداخلة وادي الذهب"
  },
  "about": {
   "fr": "Dakhla est la capitale de la région Dakhla-Oued Ed-Dahab, située sur une étroite presqu'île de la côte atlantique, à environ 550 km au sud de Laâyoune ; elle dispose d'un aéroport.",
   "ar": "الداخلة عاصمة جهة الداخلة وادي الذهب، تقع على شبه جزيرة ضيقة على ساحل المحيط الأطلسي، على بعد نحو 550 كيلومترًا جنوب العيون، وتتوفر على مطار."
  },
  "hospitals": [
   {
    "fr": "Centre hospitalier régional Oued Eddahab (hôpital régional dans la ville, en service depuis décembre 2026)",
    "ar": "المركز الاستشفائي الجهوي وادي الذهب (المستشفى الجهوي في المدينة، دخل الخدمة في دجنبر 2026)",
    "city": "Dakhla"
   }
  ],
  "sources": [
   {
    "label": "Wikipedia – Dakhla",
    "url": "https://en.wikipedia.org/wiki/Dakhla,_Western_Sahara"
   },
   {
    "label": "SNRT News – Centre hospitalier régional Oued Eddahab en service (déc. 2026)",
    "url": "https://snrtnews.com/fr/article/dakhla-un-nouvel-hopital-regional-de-3049-millions-de-dh-entre-en-service-164768"
   },
   {
    "label": "Le360 – le nouveau CHR Oued Eddahab ouvre ses portes",
    "url": "https://fr.le360.ma/societe/dakhla-le-nouveau-centre-hospitalier-regional-oued-eddahab-ouvre-ses-portes_MZL7HLLUZBESLET74K6JXOQNEQ/"
   }
  ]
 }
};
