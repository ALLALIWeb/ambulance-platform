import type { CityFacts } from "./build";

/** Faits vérifiés le 25 décembre 2026. Hôpitaux : liste du ministère de la Santé et presse. */
export const CITY_FACTS: Record<string, CityFacts> = {
  rabat: {
    name: {
      fr: "Rabat",
      ar: "الرباط"
    },
    intro: {
      fr: "À Rabat, les grands hôpitaux publics sont regroupés entre Agdal, Souissi et Hassan, et beaucoup de malades y arrivent de toute la région. Voici qui appeler, où aller et comment organiser un transport vers une clinique, vers Salé ou vers Casablanca.",
      ar: "في الرباط تتجمع المستشفيات العمومية الكبرى بين أكدال والسويسي وحسان، ويأتيها مرضى من الجهة كلها. هنا تجد بمن تتصل وإلى أين تذهب وكيف تنظم النقل إلى مصحة أو إلى سلا أو إلى الدار البيضاء."
    },
    hospitals: {
      fr: [
        "Hôpital des Spécialités et hôpital d'Enfants, dans l'arrondissement Agdal-Ryad.",
        "Maternité Souissi et maternité des Orangers, pour les accouchements et les urgences de grossesse.",
        "Hôpital Moulay Youssef, dans l'arrondissement Hassan."
      ],
      ar: [
        "مستشفى الاختصاصات ومستشفى الأطفال، في مقاطعة أكدال الرياض.",
        "مستشفى الولادة السويسي ومستشفى الولادة الليمون، للولادة ومستعجلات الحمل.",
        "مستشفى مولاي يوسف، في مقاطعة حسان."
      ]
    },
    hospitalNote: {
      fr: "Le nouvel hôpital Ibn Sina devait ouvrir en décembre 2026, selon le ministre de la Santé. Demandez au 141 ou à l'hôpital quel service reçoit les urgences avant de partir.",
      ar: "كان من المقرر أن يفتح مستشفى ابن سينا الجديد في دجنبر 2026 حسب وزير الصحة. اسأل 141 أو المستشفى عن المصلحة التي تستقبل المستعجلات قبل الانطلاق."
    },
    areas: {
      fr: "Agdal, Hassan, Hay Riad, Yacoub El Mansour",
      ar: "أكدال، حسان، حي الرياض، يعقوب المنصور"
    },
    areaTips: {
      fr: [
        "Agdal, Hassan et L'Océan : indiquez la rue et l'arrêt de tram le plus proche.",
        "Hay Riad et Souissi : donnez le secteur ou le numéro de villa, les avenues y sont longues.",
        "Yacoub El Mansour, Hay Nahda et Takaddoum : envoyez quelqu'un attendre l'ambulance sur l'avenue principale.",
        "Médina et Oudayas : le véhicule ne passe pas partout, fixez un point de rencontre devant une porte."
      ],
      ar: [
        "أكدال وحسان والمحيط: حدد الشارع وأقرب محطة ترام.",
        "حي الرياض والسويسي: أعط رقم القطاع أو الفيلا لأن الشوارع طويلة.",
        "يعقوب المنصور وحي النهضة والتقدم: اطلب من شخص أن ينتظر السيارة في الشارع الرئيسي.",
        "المدينة القديمة والأوداية: لا تمر السيارة في كل الأزقة، فحدد نقطة لقاء أمام أحد الأبواب."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 90
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 45
      },
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 145
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 205
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 245
      }
    ],
    tripNote: {
      fr: "Rabat, Salé et Témara se touchent : beaucoup de sociétés couvrent les trois villes. Pour un trajet plus long, réservez et demandez si le retour est facturé.",
      ar: "الرباط وسلا وتمارة متجاورة، وكثير من الشركات تغطي المدن الثلاث. وللمسافات الأطول احجز مسبقا واسأل هل يحسب الرجوع."
    },
    faq: [
      {
        q: {
          fr: "Une ambulance de Salé ou de Témara peut-elle venir à Rabat ?",
          ar: "هل يمكن لسيارة إسعاف من سلا أو تمارة أن تأتي إلى الرباط؟"
        },
        a: {
          fr: "Oui, plusieurs sociétés annoncent les trois villes. Demandez où se trouve la voiture au moment de l'appel, car le pont vers Salé peut être chargé.",
          ar: "نعم، تعلن عدة شركات أنها تغطي المدن الثلاث. اسأل أين توجد السيارة لحظة الاتصال، لأن الطريق نحو سلا قد تكون مزدحمة."
        }
      }
    ],
    image: "/images/ambulance-rabat.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la tour Hassan à Rabat",
      ar: "رسم لسيارة إسعاف أمام صومعة حسان بالرباط"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      },
      {
        label: "Nouvel hôpital Ibn Sina : Médias24, décembre 2026",
        url: "https://medias24.com/2026/12/09/le-nouvel-hopital-ibn-sina-et-le-chu-de-laayoune-ouvriront-en-decembre-1800437"
      }
    ]
  },
  marrakech: {
    name: {
      fr: "Marrakech",
      ar: "مراكش"
    },
    intro: {
      fr: "À Marrakech, une ambulance doit composer avec la médina, les grandes avenues de Guéliz et les hôtels éloignés du centre. Cette page vous aide à appeler le bon service et à donner une adresse facile à trouver, que vous habitiez la ville ou que vous y soyez en voyage.",
      ar: "في مراكش تتعامل سيارة الإسعاف مع أزقة المدينة القديمة وشوارع جليز الكبيرة والفنادق البعيدة عن الوسط. تساعدك هذه الصفحة على الاتصال بالمصلحة المناسبة وإعطاء عنوان سهل، سواء كنت من سكان المدينة أو زائرا لها."
    },
    hospitals: {
      fr: [
        "Hôpital Ibn Tofail, à Guéliz, rattaché au CHU Mohammed VI.",
        "Hôpital Mère-Enfant du CHU Mohammed VI, pour les enfants, les grossesses et les accouchements.",
        "Hôpital Ibn Zohr, côté médina.",
        "Hôpitaux de proximité Charifa (Sidi Youssef Ben Ali) et Mhamid (Ménara)."
      ],
      ar: [
        "مستشفى ابن طفيل بجليز، التابع للمركز الاستشفائي الجامعي محمد السادس.",
        "مستشفى الأم والطفل بالمركز الجامعي، للأطفال والحمل والولادة.",
        "مستشفى ابن زهر، من جهة المدينة القديمة.",
        "مستشفيا القرب الشريفة (سيدي يوسف بن علي) والمحاميد (المنارة)."
      ]
    },
    areas: {
      fr: "Guéliz, Médina, Massira, Daoudiate, Targa",
      ar: "جليز، المدينة القديمة، المسيرة، الداوديات، تاركة"
    },
    areaTips: {
      fr: [
        "Médina : donnez le nom de la porte la plus proche, par exemple Bab Doukkala ou Bab Aghmat. Un brancard finit souvent le chemin à pied.",
        "Riad ou hôtel : demandez à la réception de guider l'équipe et de garder l'entrée libre.",
        "Guéliz et Hivernage : indiquez l'avenue et un café ou une banque connus.",
        "Massira, Daoudiate, Mhamid et Targa : précisez l'unité, le bloc ou la résidence."
      ],
      ar: [
        "المدينة القديمة: أعط اسم أقرب باب مثل باب دكالة أو باب أغمات، فغالبا يكمل الطاقم الطريق مشيا بالنقالة.",
        "الرياض أو الفندق: اطلب من الاستقبال إرشاد الطاقم وترك المدخل خاليا.",
        "جليز والحي الشتوي: حدد الشارع ومقهى أو بنكا معروفا.",
        "المسيرة والداوديات والمحاميد وتاركة: حدد الوحدة أو البلوك أو الإقامة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 240
      },
      {
        to: {
          fr: "Agadir",
          ar: "أكادير"
        },
        km: 250
      },
      {
        to: {
          fr: "El Jadida",
          ar: "الجديدة"
        },
        km: 200
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 320
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 525
      }
    ],
    tripNote: {
      fr: "Depuis Marrakech, Casablanca et Agadir sont à peu près à la même distance. Pour un malade fragile, demandez à l'hôpital de départ s'il faut un médecin à bord.",
      ar: "من مراكش توجد الدار البيضاء وأكادير على مسافة متقاربة. إذا كان المريض في حالة حساسة، اسأل المستشفى هل يلزم طبيب في السيارة."
    },
    faq: [
      {
        q: {
          fr: "Je suis touriste à Marrakech, que faire en cas d'urgence ?",
          ar: "أنا سائح في مراكش، ماذا أفعل في حالة مستعجلة؟"
        },
        a: {
          fr: "Appelez le 15 ou le 141, puis prévenez votre hôtel et votre assurance voyage. L'assurance peut demander un accord avant un transfert ou une clinique privée.",
          ar: "اتصل بـ 15 أو 141 ثم أخبر الفندق وتأمين السفر. قد يطلب التأمين موافقة قبل النقل أو قبل دخول مصحة خاصة."
        }
      }
    ],
    image: "/images/ambulance-marrakech.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la Koutoubia et les palmiers de Marrakech",
      ar: "رسم لسيارة إسعاف أمام الكتبية ونخيل مراكش"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/marrakech-safi"
      }
    ]
  },
  fes: {
    name: {
      fr: "Fès",
      ar: "فاس"
    },
    intro: {
      fr: "Fès a une particularité : dans la médina, une ambulance s'arrête aux portes et l'équipe continue à pied. Savoir quelle porte donner fait gagner de précieuses minutes. Voici les numéros, les hôpitaux et les conseils par quartier.",
      ar: "لفاس خصوصية: في المدينة العتيقة تتوقف سيارة الإسعاف عند الأبواب ويكمل الطاقم مشيا. لذلك فإن معرفة الباب المناسب تربح وقتا ثمينا. إليك الأرقام والمستشفيات ونصائح حسب الأحياء."
    },
    hospitals: {
      fr: [
        "CHU Hassan II, à Saïss : hôpital des Spécialités, hôpital Mère-Enfant et hôpital d'Oncologie.",
        "Hôpital Al Ghassani, dans l'arrondissement Agdal.",
        "Hôpital Ibn Al Khatib, dans l'arrondissement El Mariniyine.",
        "Hôpital Omar Drissi, en médina, rattaché au CHU."
      ],
      ar: [
        "المركز الاستشفائي الجامعي الحسن الثاني بسايس: مستشفى الاختصاصات ومستشفى الأم والطفل ومستشفى الأنكولوجيا.",
        "مستشفى الغساني، في مقاطعة أكدال.",
        "مستشفى ابن الخطيب، في مقاطعة المرينيين.",
        "مستشفى عمر الإدريسي بالمدينة القديمة، التابع للمركز الجامعي."
      ]
    },
    areas: {
      fr: "Médina, Ville Nouvelle, Saïss, Narjis, Zouagha",
      ar: "المدينة القديمة، المدينة الجديدة، سايس، النرجس، زواغة"
    },
    areaTips: {
      fr: [
        "Médina : donnez la porte la plus proche (Bab Boujloud, Bab Ftouh, Bab Guissa) et envoyez quelqu'un y attendre l'équipe.",
        "Route de Sefrou, Narjis et Zohour : plusieurs sociétés de la liste ont leur adresse de ce côté.",
        "Ville Nouvelle : précisez l'avenue et l'immeuble.",
        "Zouagha, Bensouda et Sidi Boujida : indiquez une école, une mosquée ou une station-service."
      ],
      ar: [
        "المدينة القديمة: أعط أقرب باب (باب بوجلود، باب الفتوح، باب الكيسة) وأرسل شخصا ينتظر الطاقم هناك.",
        "طريق صفرو والنرجس والزهور: لعدة شركات في اللائحة عنوان في هذه الجهة.",
        "المدينة الجديدة: حدد الشارع والعمارة.",
        "زواغة وبنسودة وسيدي بوجيدة: أعط اسم مدرسة أو مسجد أو محطة وقود."
      ]
    },
    trips: [
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 70
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 205
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 295
      },
      {
        to: {
          fr: "Oujda",
          ar: "وجدة"
        },
        km: 330
      },
      {
        to: {
          fr: "Tétouan",
          ar: "تطوان"
        },
        km: 255
      }
    ],
    tripNote: {
      fr: "Le CHU de Fès reçoit des malades de toute la région, et des transferts partent aussi vers Meknès, Rabat ou Casablanca. Demandez une confirmation écrite du service d'accueil avant de prendre la route.",
      ar: "يستقبل المركز الجامعي بفاس مرضى من الجهة كلها، وتنطلق منه أيضا رحلات نحو مكناس والرباط والدار البيضاء. اطلب تأكيدا مكتوبا من المصلحة المستقبلة قبل السفر."
    },
    faq: [
      {
        q: {
          fr: "Une ambulance peut-elle entrer dans la médina de Fès ?",
          ar: "هل تدخل سيارة الإسعاف إلى المدينة القديمة بفاس؟"
        },
        a: {
          fr: "Pas dans la plupart des ruelles. Donnez la porte la plus proche et demandez à un voisin de guider l'équipe jusqu'à la maison.",
          ar: "لا تدخل إلى معظم الأزقة. أعط أقرب باب واطلب من أحد الجيران أن يرشد الطاقم إلى المنزل."
        }
      }
    ],
    image: "/images/ambulance-fes.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la porte Bab Boujloud à Fès",
      ar: "رسم لسيارة إسعاف أمام باب بوجلود بفاس"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/fes-meknes"
      }
    ]
  },
  tanger: {
    name: {
      fr: "Tanger",
      ar: "طنجة"
    },
    intro: {
      fr: "Tanger s'étire de la baie jusqu'à Gzenaya, où se trouve le CHU. Entre le centre et l'hôpital, le trajet peut être long aux heures de pointe : mieux vaut savoir à l'avance où aller. Voici les numéros utiles, les hôpitaux et les sociétés privées de la ville.",
      ar: "تمتد طنجة من الخليج إلى اكزناية حيث يوجد المركز الاستشفائي الجامعي. وقد يطول الطريق بين الوسط والمستشفى في أوقات الذروة، لذلك من الأفضل أن تعرف وجهتك مسبقا. إليك الأرقام والمستشفيات والشركات الخاصة بالمدينة."
    },
    hospitals: {
      fr: [
        "CHU Mohammed VI, à Gzenaya, route de Rabat au kilomètre 17 : spécialités et hôpital Mère-Enfant.",
        "Hôpital Mohammed V, plus proche du centre.",
        "Hôpitaux Duc de Tovar et Al Kortobi, en ville.",
        "Hôpital de proximité Mohammed VI, à Beni Makada."
      ],
      ar: [
        "المركز الاستشفائي الجامعي محمد السادس باكزناية، طريق الرباط الكيلومتر 17: الاختصاصات ومستشفى الأم والطفل.",
        "مستشفى محمد الخامس، الأقرب إلى الوسط.",
        "مستشفيا دوق دي طوفار والقرطبي، داخل المدينة.",
        "مستشفى القرب محمد السادس، ببني مكادة."
      ]
    },
    areas: {
      fr: "Centre, Malabata, Beni Makada, Boukhalef, Gzenaya",
      ar: "الوسط، مالاباطا، بني مكادة، بوخالف، اكزناية"
    },
    areaTips: {
      fr: [
        "Centre et médina : les rues montent et se croisent, donnez une place ou un hôtel connu.",
        "Malabata et front de mer : précisez le côté de l'avenue et le numéro d'immeuble.",
        "Beni Makada et Moghogha : indiquez l'avenue principale et un commerce connu.",
        "Boukhalef et Gzenaya : vous êtes déjà proche du CHU, dites-le au téléphone."
      ],
      ar: [
        "الوسط والمدينة القديمة: الأزقة صاعدة ومتشابكة، فأعط ساحة أو فندقا معروفا.",
        "مالاباطا والكورنيش: حدد جهة الشارع ورقم العمارة.",
        "بني مكادة ومغوغة: حدد الشارع الرئيسي ومحلا معروفا.",
        "بوخالف واكزناية: أنت قريب من المركز الجامعي، فاذكر ذلك في الهاتف."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 340
      },
      {
        to: {
          fr: "Tétouan",
          ar: "تطوان"
        },
        km: 60
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 245
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 195
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 400
      }
    ],
    tripNote: {
      fr: "Le port Tanger Med est à l'est de la ville, loin du centre. Pour un malade qui arrive par bateau, demandez à la société si elle peut entrer au port et quels papiers préparer.",
      ar: "يوجد ميناء طنجة المتوسط شرق المدينة وبعيدا عن الوسط. إذا كان المريض قادما بالباخرة، اسأل الشركة هل تستطيع دخول الميناء وما هي الوثائق المطلوبة."
    },
    faq: [
      {
        q: {
          fr: "Où se trouve le CHU de Tanger ?",
          ar: "أين يوجد المركز الاستشفائي الجامعي بطنجة؟"
        },
        a: {
          fr: "À Gzenaya, sur la route de Rabat, au kilomètre 17. Depuis l'est de la ville, prévoyez un trajet plus long aux heures de pointe.",
          ar: "في اكزناية على طريق الرباط، الكيلومتر 17. ومن شرق المدينة قد يطول الطريق في أوقات الذروة."
        }
      }
    ],
    image: "/images/ambulance-tanger.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant un phare au bord du détroit à Tanger",
      ar: "رسم لسيارة إسعاف أمام منارة على ضفة المضيق بطنجة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
      },
      {
        label: "CHU Mohammed VI : Commune de Tanger",
        url: "https://fr.tanger.ma/sites/centre-hospitalier-universitaire-mohammed-vi/"
      }
    ]
  },
  agadir: {
    name: {
      fr: "Agadir",
      ar: "أكادير"
    },
    intro: {
      fr: "À Agadir, l'adresse des urgences a changé en 2026 : l'hôpital Hassan II est fermé pour reconstruction et les urgences sont orientées vers le CHU Mohammed VI. Cette page rassemble les numéros, les hôpitaux et les sociétés d'ambulance du Grand Agadir, d'Anza à Aït Melloul.",
      ar: "في أكادير تغير مكان المستعجلات سنة 2026: مستشفى الحسن الثاني مغلق لإعادة البناء، والمستعجلات موجهة إلى المركز الاستشفائي الجامعي محمد السادس. تجمع هذه الصفحة الأرقام والمستشفيات وشركات الإسعاف في أكادير الكبير، من أنزا إلى آيت ملول."
    },
    hospitals: {
      fr: [
        "CHU Mohammed VI d'Agadir, ouvert en novembre 2025 : urgences adultes, enfants et gynécologie-obstétrique.",
        "Hôpital provincial d'Inezgane, pour Inezgane, Dcheira et Aït Melloul."
      ],
      ar: [
        "المركز الاستشفائي الجامعي محمد السادس بأكادير، افتتح في نونبر 2025: مستعجلات الكبار والأطفال والولادة.",
        "المستشفى الإقليمي بإنزكان، لسكان إنزكان والدشيرة وآيت ملول."
      ]
    },
    hospitalNote: {
      fr: "N'allez pas à l'ancien hôpital Hassan II : il a fermé fin mars 2026 pour des travaux. Vérifiez que l'ambulancier le sait bien.",
      ar: "لا تذهب إلى مستشفى الحسن الثاني القديم: فقد أغلق في نهاية مارس 2026 بسبب الأشغال. تأكد من أن سائق الإسعاف يعرف ذلك."
    },
    areas: {
      fr: "Talborjt, Hay Mohammadi, Tikiouine, Inezgane, Aït Melloul",
      ar: "تالبرجت، الحي المحمدي، تيكيوين، إنزكان، آيت ملول"
    },
    areaTips: {
      fr: [
        "Talborjt, Dakhla et Hay Mohammadi : indiquez l'avenue, le bloc et l'étage.",
        "Secteur touristique et Founty : donnez le nom de l'hôtel et l'entrée à utiliser.",
        "Inezgane, Dcheira et Aït Melloul : plusieurs sociétés de la liste y ont leur adresse, demandez la plus proche.",
        "Anza, Tikiouine et villages voisins : envoyez votre position par WhatsApp."
      ],
      ar: [
        "تالبرجت والداخلة والحي المحمدي: حدد الشارع والبلوك والطابق.",
        "المنطقة السياحية وفونتي: أعط اسم الفندق والمدخل المناسب.",
        "إنزكان والدشيرة وآيت ملول: لعدة شركات في اللائحة عنوان هناك، فاسأل عن الأقرب.",
        "أنزا وتيكيوين والدواوير القريبة: أرسل موقعك عبر واتساب."
      ]
    },
    trips: [
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 250
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 465
      },
      {
        to: {
          fr: "El Jadida",
          ar: "الجديدة"
        },
        km: 415
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 540
      }
    ],
    tripNote: {
      fr: "Agadir est loin des autres grandes villes : un transfert vers Marrakech ou Casablanca prend plusieurs heures. Prévoyez l'oxygène, les médicaments et les pauses avec la société avant le départ.",
      ar: "أكادير بعيدة عن المدن الكبرى الأخرى، والنقل إلى مراكش أو الدار البيضاء يستغرق عدة ساعات. اتفق مع الشركة على الأكسجين والأدوية والتوقفات قبل الانطلاق."
    },
    faq: [
      {
        q: {
          fr: "L'hôpital Hassan II d'Agadir reçoit-il encore les urgences ?",
          ar: "هل ما زال مستشفى الحسن الثاني بأكادير يستقبل المستعجلات؟"
        },
        a: {
          fr: "Non, il a fermé fin mars 2026 pour reconstruction. Les urgences sont orientées vers le CHU Mohammed VI.",
          ar: "لا، أغلق في نهاية مارس 2026 لإعادة البناء، والمستعجلات موجهة إلى المركز الجامعي محمد السادس."
        }
      }
    ],
    image: "/images/ambulance-agadir.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la baie d'Agadir et la colline de la Kasbah",
      ar: "رسم لسيارة إسعاف أمام خليج أكادير وتل القصبة"
    },
    sources: [
      {
        label: "Fermeture de l'hôpital Hassan II : Le Desk",
        url: "https://ledesk.ma/encontinu/agadir-lhopital-hassan-ii-ferme-fin-mars-pour-une-reconstruction-a-11-milliard-de-dirhams/"
      },
      {
        label: "CHU d'Agadir : Le Matin",
        url: "https://lematin.ma/regions/tout-savoir-sur-le-chu-mohammed-vi-dagadir/311937"
      },
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/souss-massa"
      }
    ]
  },
  meknes: {
    name: {
      fr: "Meknès",
      ar: "مكناس"
    },
    intro: {
      fr: "Meknès dispose de plusieurs hôpitaux publics, et le CHU de Fès n'est qu'à environ 70 km. Selon l'état du malade, le médecin peut donc choisir de le garder sur place ou de le transférer. Voici comment trouver une ambulance et préparer ce trajet.",
      ar: "في مكناس عدة مستشفيات عمومية، والمركز الجامعي بفاس لا يبعد إلا بحوالي 70 كلم. لذلك قد يقرر الطبيب إبقاء المريض في المدينة أو نقله حسب حالته. إليك كيف تجد سيارة إسعاف وتحضر لهذا المسار."
    },
    hospitals: {
      fr: [
        "Hôpital Mohammed V, hôpital provincial avec un service d'urgences.",
        "Hôpital Moulay Ismaïl.",
        "Hôpital Sidi Saïd.",
        "Hôpital Pagnon."
      ],
      ar: [
        "مستشفى محمد الخامس، مستشفى إقليمي فيه مصلحة للمستعجلات.",
        "مستشفى مولاي إسماعيل.",
        "مستشفى سيدي سعيد.",
        "مستشفى بانيو."
      ]
    },
    hospitalNote: {
      fr: "Ces hôpitaux n'ont pas tous les mêmes services. Demandez au 141 ou à votre médecin lequel convient.",
      ar: "لا تتوفر هذه المستشفيات كلها على المصالح نفسها. اسأل 141 أو طبيبك عن المستشفى المناسب."
    },
    areas: {
      fr: "Hamria, Médina, Marjane, Bassatine, Toulal",
      ar: "حمرية، المدينة القديمة، مرجان، البساتين، تولال"
    },
    areaTips: {
      fr: [
        "Hamria (ville nouvelle) : indiquez l'avenue et l'immeuble.",
        "Médina : donnez une porte ou la place El Hedim comme point de rencontre.",
        "Marjane, Bassatine et Bellevue : précisez le lotissement, le numéro et l'étage.",
        "Toulal, Sidi Baba et Ouislane : donnez un repère sur la route principale."
      ],
      ar: [
        "حمرية (المدينة الجديدة): حدد الشارع والعمارة.",
        "المدينة القديمة: اجعل أحد الأبواب أو ساحة الهديم نقطة لقاء.",
        "مرجان والبساتين وبيل فو: حدد التجزئة والرقم والطابق.",
        "تولال وسيدي بابا وويسلان: أعط مكانا معروفا على الطريق الرئيسية."
      ]
    },
    trips: [
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 70
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 145
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 240
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 145
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 255
      }
    ],
    tripNote: {
      fr: "Le transfert vers Fès est le plus court. Avant de partir, l'hôpital de Meknès doit confirmer que le service de Fès accepte le malade.",
      ar: "النقل إلى فاس هو الأقصر. قبل الانطلاق يجب أن يؤكد مستشفى مكناس أن المصلحة في فاس تقبل المريض."
    },
    faq: [
      {
        q: {
          fr: "Où trouver une ambulance médicalisée à Meknès ?",
          ar: "أين أجد سيارة إسعاف طبية في مكناس؟"
        },
        a: {
          fr: "Certaines sociétés de la liste utilisent ce terme dans leur nom. Demandez par téléphone si un infirmier ou un médecin sera vraiment à bord.",
          ar: "تستعمل بعض شركات اللائحة هذه الصفة في اسمها. اسأل في الهاتف هل سيكون ممرض أو طبيب فعلا في السيارة."
        }
      }
    ],
    image: "/images/ambulance-meknes.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la porte Bab Mansour à Meknès",
      ar: "رسم لسيارة إسعاف أمام باب منصور بمكناس"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/fes-meknes"
      }
    ]
  },
  oujda: {
    name: {
      fr: "Oujda",
      ar: "وجدة"
    },
    intro: {
      fr: "Oujda est la grande ville hospitalière de l'Oriental : le CHU Mohammed VI y reçoit des malades de Berkane, Jerada, Taourirt et au-delà. Voici les numéros à appeler, les hôpitaux et les sociétés privées, avec les distances pour un transfert vers Fès ou Rabat.",
      ar: "وجدة هي المدينة الاستشفائية الكبرى بجهة الشرق: يستقبل فيها المركز الجامعي محمد السادس مرضى من بركان وجرادة وتاوريرت وغيرها. إليك الأرقام والمستشفيات والشركات الخاصة والمسافات نحو فاس والرباط."
    },
    hospitals: {
      fr: [
        "CHU Mohammed VI : hôpital des Spécialités et hôpital Mère-Enfant.",
        "Hôpital régional Al Farabi, en ville.",
        "Centre d'oncologie Hassan II, pour les malades suivis pour un cancer."
      ],
      ar: [
        "المركز الاستشفائي الجامعي محمد السادس: مستشفى الاختصاصات ومستشفى الأم والطفل.",
        "المستشفى الجهوي الفارابي، داخل المدينة.",
        "مركز الأنكولوجيا الحسن الثاني، لمرضى السرطان المتابعين."
      ]
    },
    areas: {
      fr: "Centre, Médina, Hay Al Qods, Lazaret, Sidi Yahya",
      ar: "الوسط، المدينة القديمة، حي القدس، لازاري، سيدي يحيى"
    },
    areaTips: {
      fr: [
        "Centre et médina : prenez Bab Sidi Abdelwahab ou une place connue comme repère.",
        "Hay Al Qods et Lazaret : donnez le boulevard, la rue et le numéro.",
        "Sidi Yahya et quartiers périphériques : indiquez l'école ou la mosquée la plus proche.",
        "Villages autour d'Oujda : envoyez votre position et restez joignable, la route peut être longue."
      ],
      ar: [
        "الوسط والمدينة القديمة: اتخذ باب سيدي عبد الوهاب أو ساحة معروفة علامة.",
        "حي القدس ولازاري: أعط الشارع والزنقة والرقم.",
        "سيدي يحيى والأحياء البعيدة: حدد أقرب مدرسة أو مسجد.",
        "القرى حول وجدة: أرسل موقعك وابق قريبا من الهاتف لأن الطريق قد تطول."
      ]
    },
    trips: [
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 330
      },
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 385
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 520
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 615
      }
    ],
    tripNote: {
      fr: "Depuis Oujda, un transfert vers Fès ou Rabat est long. Demandez combien de conducteurs sont prévus et vérifiez l'oxygène avant de partir.",
      ar: "النقل من وجدة إلى فاس أو الرباط طويل. اسأل عن عدد السائقين وتأكد من الأكسجين قبل الانطلاق."
    },
    faq: [
      {
        q: {
          fr: "Faut-il quitter Oujda pour un spécialiste ?",
          ar: "هل يجب مغادرة وجدة لزيارة طبيب مختص؟"
        },
        a: {
          fr: "Pas toujours : le CHU Mohammed VI a un hôpital des Spécialités. Demandez l'avis du médecin avant d'organiser un long transfert.",
          ar: "ليس دائما: في المركز الجامعي محمد السادس مستشفى للاختصاصات. خذ رأي الطبيب قبل تنظيم نقل طويل."
        }
      }
    ],
    image: "/images/ambulance-oujda.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la porte Bab Sidi Abdelwahab à Oujda",
      ar: "رسم لسيارة إسعاف أمام باب سيدي عبد الوهاب بوجدة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
      }
    ]
  },
  sale: {
    name: {
      fr: "Salé",
      ar: "سلا"
    },
    intro: {
      fr: "À Salé, l'hôpital le plus proche n'est pas toujours celui de la ville : selon l'urgence, on peut être orienté vers Rabat, de l'autre côté du Bouregreg. Voici les bons numéros, l'hôpital de Salé et les sociétés d'ambulance qui y ont une adresse.",
      ar: "في سلا ليس أقرب مستشفى دائما داخل المدينة: حسب الحالة قد يتم توجيهك إلى الرباط في الضفة الأخرى لأبي رقراق. إليك الأرقام ومستشفى سلا وشركات الإسعاف التي لها عنوان في المدينة."
    },
    hospitals: {
      fr: [
        "Hôpital préfectoral Moulay Abdellah, dans l'arrondissement Hssaine.",
        "Hôpitaux de Rabat (Spécialités, Enfants, maternités), à quelques kilomètres, si le médecin vous y oriente."
      ],
      ar: [
        "المستشفى الإقليمي مولاي عبد الله، في مقاطعة احصين.",
        "مستشفيات الرباط (الاختصاصات والأطفال والولادة) على بعد كيلومترات قليلة، إذا وجهك الطبيب إليها."
      ]
    },
    areas: {
      fr: "Tabriquet, Hay Salam, Bettana, Hssaine, Sala Al Jadida",
      ar: "تابريكت، حي السلام، بطانة، احصين، سلا الجديدة"
    },
    areaTips: {
      fr: [
        "Tabriquet, Hay Salam et Hay Karima : donnez le secteur, le bloc et l'arrêt de tram.",
        "Médina de Salé : fixez un point de rencontre à une porte comme Bab Lamrissa.",
        "Hssaine et Laâyayda : précisez l'entrée du quartier.",
        "Sala Al Jadida : indiquez le quartier et le numéro d'immeuble."
      ],
      ar: [
        "تابريكت وحي السلام وحي كريمة: أعط القطاع والبلوك ومحطة الترام.",
        "مدينة سلا القديمة: حدد نقطة لقاء عند باب مثل باب المريسة.",
        "احصين والعيايدة: حدد مدخل الحي.",
        "سلا الجديدة: حدد الحي ورقم العمارة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 95
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 7
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 40
      },
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 140
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 235
      }
    ],
    tripNote: {
      fr: "Beaucoup de sociétés annoncent à la fois Rabat, Salé et Témara. Si celles de cette page ne répondent pas, regardez aussi la liste de Rabat.",
      ar: "تعلن شركات كثيرة أنها تغطي الرباط وسلا وتمارة معا. إذا لم تجب شركات هذه الصفحة، فانظر أيضا لائحة الرباط."
    },
    faq: [
      {
        q: {
          fr: "Quelle ambulance appeler si personne ne répond à Salé ?",
          ar: "بمن أتصل إذا لم يجب أحد في سلا؟"
        },
        a: {
          fr: "Pour une urgence, le 15 ou le 141. Pour un transport prévu, essayez les sociétés de la page Rabat : plusieurs couvrent aussi Salé.",
          ar: "في الحالة المستعجلة 15 أو 141. وللنقل المبرمج جرب شركات صفحة الرباط، فعدة منها تغطي سلا أيضا."
        }
      }
    ],
    image: "/images/ambulance-sale.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la porte Bab Lamrissa à Salé",
      ar: "رسم لسيارة إسعاف أمام باب المريسة بسلا"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      }
    ]
  },
  temara: {
    name: {
      fr: "Témara",
      ar: "تمارة"
    },
    intro: {
      fr: "Témara est entre Rabat et Casablanca, avec des quartiers denses, des résidences récentes et le littoral de Harhoura. Une ambulance peut venir de la ville ou de Rabat : l'important est de donner une adresse précise. Voici les numéros, l'hôpital et les sociétés à contacter.",
      ar: "تقع تمارة بين الرباط والدار البيضاء، وفيها أحياء كثيفة وإقامات حديثة وساحل الهرهورة. قد تأتي سيارة الإسعاف من المدينة أو من الرباط، والمهم أن تعطي عنوانا دقيقا. إليك الأرقام والمستشفى والشركات."
    },
    hospitals: {
      fr: [
        "Hôpital Princesse Lalla Aïcha, l'ancien hôpital Sidi Lahcen. Beaucoup d'habitants utilisent encore l'ancien nom.",
        "Hôpitaux de Rabat, à une quinzaine de kilomètres, pour les services qui n'existent pas à Témara."
      ],
      ar: [
        "مستشفى الأميرة للا عائشة، وهو مستشفى سيدي لحسن سابقا، وما زال كثير من السكان يستعملون الاسم القديم.",
        "مستشفيات الرباط على بعد حوالي 15 كلم، للمصالح غير الموجودة في تمارة."
      ]
    },
    areas: {
      fr: "Centre, Massira, Wifaq, Harhoura, Aïn Atiq",
      ar: "الوسط، المسيرة، الوفاق، الهرهورة، عين عتيق"
    },
    areaTips: {
      fr: [
        "Centre et avenue Hassan II : donnez le numéro et le commerce voisin.",
        "Massira et Wifaq : précisez le groupe, l'immeuble et l'entrée.",
        "Harhoura : indiquez la plage la plus proche, les rues se ressemblent.",
        "Aïn Atiq et Skhirat : demandez si le déplacement est facturé en plus."
      ],
      ar: [
        "الوسط وشارع الحسن الثاني: أعط الرقم والمحل المجاور.",
        "المسيرة والوفاق: حدد المجموعة والعمارة والمدخل.",
        "الهرهورة: حدد أقرب شاطئ لأن الأزقة متشابهة.",
        "عين عتيق والصخيرات: اسأل هل يحسب التنقل إضافيا."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 80
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 15
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 60
      },
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 155
      }
    ],
    tripNote: {
      fr: "Témara est bien placée pour rejoindre Rabat ou Casablanca par l'autoroute. Dites à la société vers quel hôpital vous allez pour qu'elle choisisse la bonne sortie.",
      ar: "موقع تمارة يسهل الوصول إلى الرباط أو الدار البيضاء عبر الطريق السيار. أخبر الشركة بالمستشفى الذي تقصده لتختار المخرج المناسب."
    },
    faq: [
      {
        q: {
          fr: "L'hôpital Sidi Lahcen de Témara existe-t-il toujours ?",
          ar: "هل ما زال مستشفى سيدي لحسن بتمارة موجودا؟"
        },
        a: {
          fr: "Oui, sous un autre nom : la liste du ministère l'appelle hôpital Princesse Lalla Aïcha.",
          ar: "نعم ولكن باسم آخر: تسميه لائحة الوزارة مستشفى الأميرة للا عائشة."
        }
      }
    ],
    image: "/images/ambulance-temara.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant le littoral de Témara",
      ar: "رسم لسيارة إسعاف أمام ساحل تمارة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      }
    ]
  },
  kenitra: {
    name: {
      fr: "Kénitra",
      ar: "القنيطرة"
    },
    intro: {
      fr: "Kénitra dessert toute la plaine du Gharb, de Mehdia à Sidi Yahya. Pour un malade qui vient de la campagne, le temps de route compte autant que le choix de l'ambulance. Voici les numéros, l'hôpital et les sociétés privées installées en ville.",
      ar: "تخدم القنيطرة سهل الغرب كله من المهدية إلى سيدي يحيى. وبالنسبة لمريض قادم من البادية، فإن مدة الطريق مهمة مثل اختيار السيارة. إليك الأرقام والمستشفى والشركات الخاصة في المدينة."
    },
    hospitals: {
      fr: [
        "Hôpital Al Idrissi, cité comme hôpital provincial dans la liste du ministère.",
        "Hôpitaux de Rabat, à environ 45 km, si le médecin demande un service spécialisé."
      ],
      ar: [
        "مستشفى الإدريسي، المذكور كمستشفى إقليمي في لائحة الوزارة.",
        "مستشفيات الرباط على بعد حوالي 45 كلم، إذا طلب الطبيب مصلحة متخصصة."
      ]
    },
    hospitalNote: {
      fr: "Des services hospitaliers peuvent changer d'adresse. Demandez au 141 où sont reçues les urgences avant de partir.",
      ar: "قد تنتقل بعض المصالح من مكان إلى آخر. اسأل 141 أين تستقبل المستعجلات قبل الانطلاق."
    },
    areas: {
      fr: "Ville Haute, Maamora, Ouled Oujih, Saknia, Mehdia",
      ar: "المدينة العليا، المعمورة، أولاد أوجيه، الساكنية، المهدية"
    },
    areaTips: {
      fr: [
        "Ville Haute et avenue Mohammed V : des sociétés de la liste y ont leur adresse.",
        "Maamora et Ouled Oujih : donnez la résidence, le bloc et l'étage.",
        "Saknia : fixez un repère sur l'avenue principale.",
        "Mehdia et villages du Gharb : envoyez votre position et indiquez l'état de la piste."
      ],
      ar: [
        "المدينة العليا وشارع محمد الخامس: لشركات من اللائحة عنوان هناك.",
        "المعمورة وأولاد أوجيه: أعط الإقامة والبلوك والطابق.",
        "الساكنية: حدد علامة على الشارع الرئيسي.",
        "المهدية ودواوير الغرب: أرسل موقعك واذكر حالة الطريق."
      ]
    },
    trips: [
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 45
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 140
      },
      {
        to: {
          fr: "Meknès",
          ar: "مكناس"
        },
        km: 145
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 200
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 205
      }
    ],
    tripNote: {
      fr: "Rabat est la destination la plus proche pour un service spécialisé. Partez avec le dossier médical et le nom du médecin qui attend le malade.",
      ar: "الرباط أقرب وجهة للمصالح المتخصصة. خذ معك الملف الطبي واسم الطبيب الذي ينتظر المريض."
    },
    faq: [
      {
        q: {
          fr: "Une ambulance de Kénitra peut-elle aller à Rabat ?",
          ar: "هل يمكن لسيارة إسعاف من القنيطرة أن تذهب إلى الرباط؟"
        },
        a: {
          fr: "Oui, demandez-le au téléphone. Le trajet fait environ 45 km ; vérifiez le prix aller et si l'attente sur place est comptée.",
          ar: "نعم، اطلب ذلك في الهاتف. المسافة حوالي 45 كلم، وتأكد من ثمن الذهاب وهل يحسب الانتظار."
        }
      }
    ],
    image: "/images/ambulance-kenitra.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant un pont sur l'oued Sebou à Kénitra",
      ar: "رسم لسيارة إسعاف أمام قنطرة على وادي سبو بالقنيطرة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      }
    ]
  },
  tetouan: {
    name: {
      fr: "Tétouan",
      ar: "تطوان"
    },
    intro: {
      fr: "À Tétouan, les services hospitaliers sont en train de changer d'adresse : un nouveau centre hospitalier régional a ouvert en 2026 et reçoit peu à peu les malades de l'hôpital Saniat Rmel. Voici comment ne pas vous tromper d'hôpital, qui appeler et quelles sociétés contacter.",
      ar: "في تطوان تنتقل المصالح الاستشفائية إلى عنوان جديد: افتتح مركز استشفائي جهوي سنة 2026 ويستقبل تدريجيا مرضى مستشفى سانية الرمل. إليك كيف تتجنب الخطأ في المستشفى وبمن تتصل وأي شركات تختار."
    },
    hospitals: {
      fr: [
        "Centre hospitalier régional des spécialités, lancé en juin 2026, avec un service d'urgences.",
        "Hôpital Saniat Rmel, l'hôpital civil historique, dont les malades sont transférés progressivement.",
        "CHU Mohammed VI de Tanger, à Gzenaya, pour certains cas orientés par un médecin."
      ],
      ar: [
        "المركز الاستشفائي الجهوي للاختصاصات، انطلق في يونيو 2026 وفيه مصلحة للمستعجلات.",
        "مستشفى سانية الرمل، المستشفى المدني التاريخي الذي ينقل مرضاه تدريجيا.",
        "المركز الجامعي محمد السادس بطنجة (اكزناية)، لبعض الحالات التي يوجهها الطبيب."
      ]
    },
    hospitalNote: {
      fr: "Avant de partir, demandez au 141 lequel des deux hôpitaux de Tétouan reçoit les urgences ce jour-là.",
      ar: "قبل الانطلاق اسأل 141 أي المستشفيين في تطوان يستقبل المستعجلات في ذلك اليوم."
    },
    areas: {
      fr: "Médina, Ensanche, Mhannech, Martil, M'diq",
      ar: "المدينة القديمة، الإنسانشي، المحنش، مرتيل، المضيق"
    },
    areaTips: {
      fr: [
        "Médina : les ruelles sont étroites, donnez une porte et envoyez quelqu'un guider l'équipe.",
        "Ensanche et avenue Mohammed V : indiquez la place la plus proche.",
        "Mhannech : une société de la liste y a son adresse.",
        "Martil et M'diq : en été, la route de la côte est chargée. Demandez un délai réaliste."
      ],
      ar: [
        "المدينة القديمة: الأزقة ضيقة، فأعط اسم باب وأرسل شخصا لإرشاد الطاقم.",
        "الإنسانشي وشارع محمد الخامس: حدد أقرب ساحة.",
        "المحنش: لإحدى شركات اللائحة عنوان هناك.",
        "مرتيل والمضيق: طريق الساحل مزدحمة في الصيف، فاسأل عن وقت واقعي للوصول."
      ]
    },
    trips: [
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 60
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 255
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 295
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 390
      }
    ],
    tripNote: {
      fr: "Tanger est à environ 60 km. Pour Rabat ou Casablanca, prévoyez une équipe adaptée à un long trajet.",
      ar: "تبعد طنجة حوالي 60 كلم. وللرباط أو الدار البيضاء اختر طاقما مناسبا لمسافة طويلة."
    },
    faq: [
      {
        q: {
          fr: "Faut-il aller à Saniat Rmel ou au nouvel hôpital de Tétouan ?",
          ar: "هل أذهب إلى سانية الرمل أم إلى المستشفى الجديد بتطوان؟"
        },
        a: {
          fr: "Le transfert des malades se fait par étapes depuis juin 2026. Appelez le 141 ou l'hôpital avant de partir.",
          ar: "ينقل المرضى على مراحل منذ يونيو 2026. اتصل بـ 141 أو بالمستشفى قبل الانطلاق."
        }
      }
    ],
    image: "/images/ambulance-tetouan.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant les maisons blanches de Tétouan devant le Rif",
      ar: "رسم لسيارة إسعاف أمام بيوت تطوان البيضاء أمام جبال الريف"
    },
    sources: [
      {
        label: "Centre hospitalier régional de Tétouan : Agadir Today, juin 2026",
        url: "https://agadirtoday.com/fr/2026/06/05/lancement-des-services-du-centre-hospitalier-regional-des-specialites-de-tetouan/"
      },
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
      }
    ]
  },
  "el-jadida": {
    name: {
      fr: "El Jadida",
      ar: "الجديدة"
    },
    intro: {
      fr: "El Jadida vit au rythme de la mer, du port de Jorf Lasfar et des estivants de Sidi Bouzid. Pour les cas graves, le transfert vers Casablanca, à environ 100 km, se prépare vite et bien. Voici les numéros, l'hôpital et les sociétés d'ambulance de la ville.",
      ar: "تعيش الجديدة على إيقاع البحر وميناء الجرف الأصفر ومصطافي سيدي بوزيد. وفي الحالات الصعبة يحتاج النقل إلى الدار البيضاء، على بعد حوالي 100 كلم، إلى تحضير سريع وجيد. إليك الأرقام والمستشفى وشركات الإسعاف."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Mohammed V d'El Jadida.",
        "Hôpital de proximité d'Azemmour, pour Azemmour et ses environs.",
        "CHU Ibn Rochd de Casablanca, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي محمد الخامس بالجديدة.",
        "مستشفى القرب بأزمور، لأزمور ونواحيها.",
        "المركز الجامعي ابن رشد بالدار البيضاء، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, Plateau, Cité portugaise, Sidi Bouzid, Azemmour",
      ar: "الوسط، البلاطو، الحي البرتغالي، سيدي بوزيد، أزمور"
    },
    areaTips: {
      fr: [
        "Centre et Plateau : donnez l'avenue, le numéro et l'étage.",
        "Cité portugaise : attendez l'équipe à l'entrée principale, les rues sont étroites.",
        "Sidi Bouzid et Moulay Abdellah : en été et pendant le moussem, demandez un délai réaliste.",
        "Jorf Lasfar : prévenez aussi le poste de sécurité de votre entreprise."
      ],
      ar: [
        "الوسط والبلاطو: أعط الشارع والرقم والطابق.",
        "الحي البرتغالي: انتظر الطاقم عند المدخل الرئيسي لأن الأزقة ضيقة.",
        "سيدي بوزيد ومولاي عبد الله: في الصيف وأيام الموسم اسأل عن وقت واقعي للوصول.",
        "الجرف الأصفر: أخبر أيضا حراسة الشركة التي تعمل فيها."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 100
      },
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 200
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 190
      },
      {
        to: {
          fr: "Agadir",
          ar: "أكادير"
        },
        km: 415
      }
    ],
    tripNote: {
      fr: "La route de Casablanca est la plus utilisée pour un service spécialisé. Demandez à la clinique ou au CHU une confirmation avant le départ.",
      ar: "طريق الدار البيضاء هي الأقرب نحو المصالح المتخصصة الكبرى. اطلب تأكيدا من المصحة أو المركز الجامعي قبل الانطلاق."
    },
    faq: [
      {
        q: {
          fr: "Combien de route entre El Jadida et le CHU de Casablanca ?",
          ar: "كم المسافة بين الجديدة والمركز الجامعي بالدار البيضاء؟"
        },
        a: {
          fr: "Environ 100 km. Le temps dépend surtout de l'entrée dans Casablanca : demandez à la société son heure d'arrivée prévue.",
          ar: "حوالي 100 كلم. ويتوقف الوقت خصوصا على الدخول إلى الدار البيضاء، فاسأل الشركة عن ساعة الوصول المتوقعة."
        }
      }
    ],
    image: "/images/ambulance-el-jadida.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant les remparts de la Cité portugaise d'El Jadida",
      ar: "رسم لسيارة إسعاف أمام أسوار الحي البرتغالي بالجديدة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  }
};
