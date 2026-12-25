import type { CityFacts } from "./build";

/** Villes moyennes. Faits relevés le 25 décembre 2026. Hôpitaux : liste du ministère de la Santé. */
export const MEDIUM_CITY_FACTS: Record<string, CityFacts> = {
  mohammedia: {
    name: {
      fr: "Mohammedia",
      ar: "المحمدية"
    },
    intro: {
      fr: "Mohammedia est à environ 25 km de Casablanca, avec son port, sa zone industrielle et des plages très fréquentées en été. Beaucoup de malades y sont soignés sur place, d'autres partent vers le CHU de Casablanca. Cette page réunit les numéros, l'hôpital et les sociétés d'ambulance de la ville.",
      ar: "تقع المحمدية على بعد حوالي 25 كلم من الدار البيضاء، وفيها ميناء ومنطقة صناعية وشواطئ يقصدها كثير من الناس في الصيف. يعالج عدد من المرضى في المدينة، وينقل آخرون إلى المركز الجامعي بالدار البيضاء. هنا تجد الأرقام والمستشفى وشركات الإسعاف."
    },
    hospitals: {
      fr: [
        "Hôpital Moulay Abdellah, l'hôpital préfectoral de Mohammedia.",
        "CHU Ibn Rochd de Casablanca, si le médecin demande un transfert.",
        "Hôpital Hassan II de Benslimane, pour les communes situées de ce côté."
      ],
      ar: [
        "مستشفى مولاي عبد الله، وهو مستشفى العمالة بالمحمدية.",
        "المركز الجامعي ابن رشد بالدار البيضاء، إذا طلب الطبيب النقل.",
        "مستشفى الحسن الثاني ببنسليمان، للجماعات القريبة من تلك الجهة."
      ]
    },
    areas: {
      fr: "El Alia, Kasbah, Parc, Monica, Mansouria",
      ar: "العالية، القصبة، البارك، مونيكا، المنصورية"
    },
    areaTips: {
      fr: [
        "El Alia : le quartier est grand, donnez le nom du lotissement et le numéro d'immeuble.",
        "Kasbah : attendez l'équipe devant une porte des remparts, les ruelles sont étroites.",
        "Corniche, Monica et Les Sablettes : indiquez l'accès à la plage le plus proche.",
        "Port et zone industrielle : prévenez le poste de garde pour que l'ambulance entre sans attendre.",
        "Mansouria : précisez la résidence et la sortie de route, car plusieurs résidences se ressemblent."
      ],
      ar: [
        "العالية: الحي كبير، فأعط اسم التجزئة ورقم العمارة.",
        "القصبة: انتظر الطاقم أمام أحد أبواب السور لأن الأزقة ضيقة.",
        "الكورنيش ومونيكا والصابليت: حدد أقرب مدخل إلى الشاطئ.",
        "الميناء والمنطقة الصناعية: أخبر الحراسة لتدخل السيارة دون انتظار.",
        "المنصورية: حدد اسم الإقامة ومخرج الطريق لأن الإقامات متشابهة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 25
      },
      {
        to: {
          fr: "Benslimane",
          ar: "بنسليمان"
        },
        km: 30
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 65
      },
      {
        to: {
          fr: "Berrechid",
          ar: "برشيد"
        },
        km: 65
      }
    ],
    tripNote: {
      fr: "Le trajet vers Casablanca est court, mais l'arrivée en ville peut être lente aux heures de pointe. Demandez à l'équipe quel itinéraire elle compte prendre.",
      ar: "الطريق إلى الدار البيضاء قصيرة، لكن الدخول إلى المدينة قد يكون بطيئا في أوقات الذروة. اسأل الطاقم عن الطريق التي سيسلكها."
    },
    faq: [
      {
        q: {
          fr: "Faut-il appeler une ambulance de Mohammedia ou de Casablanca ?",
          ar: "هل أتصل بسيارة إسعاف من المحمدية أم من الدار البيضاء؟"
        },
        a: {
          fr: "Commencez par une société de Mohammedia, plus proche au départ. Si aucune n'est libre, une société de Casablanca peut venir : demandez d'où part la voiture.",
          ar: "ابدأ بشركة من المحمدية لأنها أقرب. وإذا لم تكن أي سيارة متوفرة، يمكن لشركة من الدار البيضاء أن تأتي، فاسأل من أين تنطلق السيارة."
        }
      }
    ],
    image: "/images/ambulance-mohammedia.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant le bord de mer et le port de Mohammedia",
      ar: "رسم لسيارة إسعاف أمام شاطئ وميناء المحمدية"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  },
  khouribga: {
    name: {
      fr: "Khouribga",
      ar: "خريبكة"
    },
    intro: {
      fr: "Khouribga est la grande ville du phosphate, avec des quartiers étendus et des sites miniers autour. L'hôpital provincial Hassan II reçoit aussi les habitants d'Oued Zem, de Bejaâd et des douars voisins. Voici qui appeler et comment préparer un transport.",
      ar: "خريبكة هي مدينة الفوسفاط الكبرى، بأحياء واسعة ومواقع منجمية حولها. ويستقبل المستشفى الإقليمي الحسن الثاني أيضا سكان وادي زم وأبي الجعد والدواوير المجاورة. هنا تعرف بمن تتصل وكيف تحضر النقل."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassan II de Khouribga.",
        "Hôpital de proximité d'Oued Zem.",
        "Hôpital de proximité Mohamed VI de Bejaâd."
      ],
      ar: [
        "المستشفى الإقليمي الحسن الثاني بخريبكة.",
        "مستشفى القرب بوادي زم.",
        "مستشفى القرب محمد السادس بأبي الجعد."
      ]
    },
    areas: {
      fr: "Centre, Nahda, Zitouna, El Bouchra, Oued Zem, Bejaâd",
      ar: "الوسط، النهضة، الزيتونة، البشرى، وادي زم، أبي الجعد"
    },
    areaTips: {
      fr: [
        "Centre-ville : donnez le nom de l'avenue et un commerce connu.",
        "Nahda, Zitouna et El Bouchra : indiquez le bloc et le numéro, car les rues se ressemblent.",
        "Sites miniers et usines : prévenez la sécurité du site et attendez l'ambulance à l'entrée.",
        "Oued Zem et Bejaâd : demandez s'il existe une voiture plus proche que Khouribga."
      ],
      ar: [
        "الوسط: أعط اسم الشارع ومحلا معروفا.",
        "النهضة والزيتونة والبشرى: حدد البلوك والرقم لأن الأزقة متشابهة.",
        "المواقع المنجمية والمعامل: أخبر حراسة الموقع وانتظر السيارة عند المدخل.",
        "وادي زم وأبي الجعد: اسأل هل توجد سيارة أقرب من خريبكة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Béni Mellal",
          ar: "بني ملال"
        },
        km: 85
      },
      {
        to: {
          fr: "Settat",
          ar: "سطات"
        },
        km: 120
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 120
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 200
      }
    ],
    tripNote: {
      fr: "Pour un service spécialisé, les familles partent souvent vers Casablanca ou Béni Mellal. Faites confirmer la place par l'hôpital d'arrivée avant de prendre la route.",
      ar: "للعلاجات المتخصصة يمكن التوجه إلى الدار البيضاء أو بني ملال. اطلب من المستشفى المستقبل أن يؤكد وجود مكان قبل السفر."
    },
    faq: [
      {
        q: {
          fr: "Une ambulance de Khouribga peut-elle aller chercher un malade à Oued Zem ou à Bejaâd ?",
          ar: "هل يمكن لسيارة إسعاف من خريبكة أن تنقل مريضا من وادي زم أو أبي الجعد؟"
        },
        a: {
          fr: "C'est à demander à chaque société au téléphone. Donnez le lieu exact et l'hôpital d'arrivée pour obtenir une réponse claire.",
          ar: "اسأل كل شركة في الهاتف. أعط المكان بالضبط والمستشفى المقصود لتحصل على جواب واضح."
        }
      }
    ],
    image: "/images/ambulance-khouribga.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant une installation minière près de Khouribga",
      ar: "رسم لسيارة إسعاف أمام منشأة منجمية قرب خريبكة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/beni-mellal-khenifra"
      }
    ]
  },
  berrechid: {
    name: {
      fr: "Berrechid",
      ar: "برشيد"
    },
    intro: {
      fr: "Berrechid est un carrefour entre Casablanca et Settat, avec des usines, une gare et beaucoup de camions sur les routes. Les accidents de la route et du travail y demandent une adresse précise. Trouvez ici les bons numéros, les hôpitaux et les sociétés privées.",
      ar: "برشيد ملتقى طرق بين الدار البيضاء وسطات، وفيها معامل ومحطة قطار وحركة كبيرة للشاحنات. لذلك يجب إعطاء عنوان دقيق عند حوادث السير والشغل. هنا تجد الأرقام المناسبة والمستشفيات والشركات الخاصة."
    },
    hospitals: {
      fr: [
        "Hôpital provincial de Berrechid.",
        "Hôpital Errazi de Berrechid, spécialisé en psychiatrie.",
        "CHU Ibn Rochd de Casablanca, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي ببرشيد.",
        "مستشفى الرازي ببرشيد، المتخصص في الطب النفسي.",
        "المركز الجامعي ابن رشد بالدار البيضاء، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, boulevard Mohammed V, Hay El Mona, zone industrielle, Had Soualem",
      ar: "الوسط، شارع محمد الخامس، حي المنى، المنطقة الصناعية، حد السوالم"
    },
    areaTips: {
      fr: [
        "Centre et boulevard Mohammed V : donnez le numéro et le côté de la rue.",
        "Hay El Mona et nouveaux lotissements : envoyez votre position, certaines rues ne sont pas encore sur les cartes.",
        "Zone industrielle : indiquez l'usine, la porte et un responsable à appeler.",
        "Autoroute et route nationale : donnez le sens de circulation et la borne la plus proche."
      ],
      ar: [
        "الوسط وشارع محمد الخامس: أعط الرقم وجهة الشارع.",
        "حي المنى والتجزئات الجديدة: أرسل موقعك لأن بعض الأزقة لا تظهر في الخرائط.",
        "المنطقة الصناعية: حدد المعمل والباب ورقم مسؤول يمكن الاتصال به.",
        "الطريق السيار والطريق الوطنية: حدد الاتجاه وأقرب علامة كيلومترية."
      ]
    },
    trips: [
      {
        to: {
          fr: "Settat",
          ar: "سطات"
        },
        km: 35
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 40
      },
      {
        to: {
          fr: "El Jadida",
          ar: "الجديدة"
        },
        km: 100
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 125
      }
    ],
    tripNote: {
      fr: "Settat et Casablanca sont à peu près à la même distance. Le choix dépend du service demandé et de la place disponible, pas seulement de la route.",
      ar: "سطات والدار البيضاء على مسافة متقاربة. الاختيار يتوقف على المصلحة المطلوبة ووجود مكان، وليس على الطريق فقط."
    },
    faq: [
      {
        q: {
          fr: "Que faire après un accident sur l'autoroute près de Berrechid ?",
          ar: "ماذا أفعل بعد حادثة في الطريق السيار قرب برشيد؟"
        },
        a: {
          fr: "Mettez-vous à l'abri derrière la glissière et appelez le 15 ou le 177. Donnez le sens de circulation, la borne et le nombre de blessés.",
          ar: "ابتعد إلى مكان آمن خلف الحاجز واتصل بالرقم 15 أو 177. حدد الاتجاه والعلامة الكيلومترية وعدد الجرحى."
        }
      }
    ],
    image: "/images/ambulance-berrechid.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la zone industrielle de Berrechid",
      ar: "رسم لسيارة إسعاف أمام المنطقة الصناعية ببرشيد"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  },
  safi: {
    name: {
      fr: "Safi",
      ar: "آسفي"
    },
    intro: {
      fr: "Safi s'étend entre l'océan, la colline des Potiers et les grands sites industriels du sud de la ville. Pour les soins spécialisés, la route mène surtout à Marrakech, à environ 155 km. Voici les numéros utiles, les deux hôpitaux publics et les sociétés d'ambulance.",
      ar: "تمتد آسفي بين المحيط وتل الفخارين والمواقع الصناعية الكبرى جنوب المدينة. وللعلاجات المتخصصة تقصد مراكش خصوصا، على بعد حوالي 155 كلم. إليك الأرقام المفيدة والمستشفيين العموميين وشركات الإسعاف."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Mohammed V de Safi.",
        "Hôpital de proximité Aïcha, à Safi.",
        "CHU de Marrakech, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي محمد الخامس بآسفي.",
        "مستشفى القرب عائشة بآسفي.",
        "المركز الجامعي بمراكش، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Médina, colline des Potiers, Plateau, Sidi Ouassel, Sidi Bouzid",
      ar: "المدينة القديمة، تل الفخارين، البلاطو، سيدي واصل، سيدي بوزيد"
    },
    areaTips: {
      fr: [
        "Médina : fixez un point de rencontre près du Château de Mer ou d'une porte.",
        "Colline des Potiers : les accès montent et sont étroits, envoyez quelqu'un guider l'équipe.",
        "Plateau : donnez l'avenue, le numéro et l'étage.",
        "Sidi Ouassel et sites industriels : précisez la porte et prévenez la sécurité."
      ],
      ar: [
        "المدينة القديمة: حدد نقطة لقاء قرب قصر البحر أو أمام أحد الأبواب.",
        "تل الفخارين: المداخل ضيقة وصاعدة، فأرسل من يرشد الطاقم.",
        "البلاطو: أعط الشارع والرقم والطابق.",
        "سيدي واصل والمواقع الصناعية: حدد الباب وأخبر الحراسة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Essaouira",
          ar: "الصويرة"
        },
        km: 125
      },
      {
        to: {
          fr: "El Jadida",
          ar: "الجديدة"
        },
        km: 145
      },
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 155
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 240
      }
    ],
    tripNote: {
      fr: "Marrakech et El Jadida sont à une distance proche. Pour un malade qui a besoin d'oxygène, demandez si la réserve suffit pour tout le trajet.",
      ar: "مراكش والجديدة على مسافة متقاربة. إذا كان المريض يحتاج إلى الأكسجين، اسأل هل الكمية تكفي للطريق كلها."
    },
    faq: [
      {
        q: {
          fr: "Vers quel CHU va-t-on depuis Safi ?",
          ar: "إلى أي مركز جامعي ينقل المريض من آسفي؟"
        },
        a: {
          fr: "Le CHU de la région est à Marrakech. C'est le médecin qui décide du transfert et du service qui reçoit le malade.",
          ar: "المركز الجامعي للجهة يوجد في مراكش. والطبيب هو الذي يقرر النقل والمصلحة التي تستقبل المريض."
        }
      }
    ],
    image: "/images/ambulance-safi.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant le Château de Mer de Safi",
      ar: "رسم لسيارة إسعاف أمام قصر البحر بآسفي"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/marrakech-safi"
      }
    ]
  },
  "beni-mellal": {
    name: {
      fr: "Béni Mellal",
      ar: "بني ملال"
    },
    intro: {
      fr: "Béni Mellal est au pied du Moyen Atlas, entre la plaine du Tadla et les villages de montagne. Son hôpital régional reçoit des malades venus de loin, parfois par des routes difficiles. Cette page explique qui appeler et comment aider l'ambulance à vous trouver.",
      ar: "توجد بني ملال عند سفح الأطلس المتوسط، بين سهل تادلة وقرى الجبل. ويستقبل مستشفاها الجهوي مرضى يأتون من بعيد، أحيانا عبر طرق صعبة. تشرح هذه الصفحة بمن تتصل وكيف تساعد سيارة الإسعاف على الوصول."
    },
    hospitals: {
      fr: [
        "Hôpital régional de Béni Mellal.",
        "Centre régional d'oncologie, à Ouled M'Barek.",
        "Hôpital de proximité Moulay Ismail de Kasba Tadla."
      ],
      ar: [
        "المستشفى الجهوي ببني ملال.",
        "المركز الجهوي للأنكولوجيا بأولاد امبارك.",
        "مستشفى القرب مولاي إسماعيل بقصبة تادلة."
      ]
    },
    areas: {
      fr: "Centre, Massira, Aïn Asserdoun, Ouled M'Barek, Kasba Tadla",
      ar: "الوسط، المسيرة، عين أسردون، أولاد امبارك، قصبة تادلة"
    },
    areaTips: {
      fr: [
        "Centre et médina : donnez une place ou une mosquée connue, la circulation est dense les jours de souk.",
        "Massira : indiquez la tranche, le bloc et le numéro.",
        "Aïn Asserdoun : précisez si vous êtes près de la source ou plus haut vers le château.",
        "Villages de montagne : proposez un point de rencontre sur la route goudronnée."
      ],
      ar: [
        "الوسط والمدينة القديمة: أعط ساحة أو مسجدا معروفا، فالسير كثيف أيام السوق.",
        "المسيرة: حدد الشطر والبلوك والرقم.",
        "عين أسردون: وضح هل أنت قرب العين أم في الأعلى نحو القصر.",
        "قرى الجبل: اقترح نقطة لقاء على الطريق المعبدة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Khouribga",
          ar: "خريبكة"
        },
        km: 85
      },
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 195
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 215
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 285
      }
    ],
    tripNote: {
      fr: "Marrakech et Casablanca demandent toutes deux un long trajet. En hiver, demandez l'état de la route si le malade vient de la montagne.",
      ar: "السفر إلى مراكش أو الدار البيضاء طويل. وفي الشتاء اسأل عن حالة الطريق إذا كان المريض قادما من الجبل."
    },
    faq: [
      {
        q: {
          fr: "Comment faire venir une ambulance dans un douar de montagne ?",
          ar: "كيف تصل سيارة الإسعاف إلى دوار في الجبل؟"
        },
        a: {
          fr: "Appelez le 15, donnez la commune et le douar, puis un point de rencontre sur la route la plus proche. Gardez le téléphone libre pour guider l'équipe.",
          ar: "اتصل بالرقم 15 وأعط اسم الجماعة والدوار، ثم نقطة لقاء على أقرب طريق. اترك الهاتف متاحا لإرشاد الطاقم."
        }
      }
    ],
    image: "/images/ambulance-beni-mellal.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant le château d'Aïn Asserdoun à Béni Mellal",
      ar: "رسم لسيارة إسعاف أمام قصر عين أسردون ببني ملال"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/beni-mellal-khenifra"
      }
    ]
  },
  nador: {
    name: {
      fr: "Nador",
      ar: "الناظور"
    },
    intro: {
      fr: "Nador vit autour de la lagune de Marchica, du port de Beni Ansar et de l'aéroport d'Al Aaroui. En été, le retour des Marocains du monde remplit les routes. Voici comment appeler les secours, trouver l'hôpital et choisir une société d'ambulance.",
      ar: "تعيش الناظور حول بحيرة مارتشيكا وميناء بني أنصار ومطار العروي. وفي الصيف تمتلئ الطرق بعودة مغاربة العالم. إليك كيف تتصل بالإسعاف وتجد المستشفى وتختار شركة إسعاف."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassani de Nador.",
        "Hôpital de proximité Mohammed VI d'Al Aaroui.",
        "Hôpital de proximité de Zaio.",
        "CHU Mohammed VI d'Oujda, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي الحسني بالناظور.",
        "مستشفى القرب محمد السادس بالعروي.",
        "مستشفى القرب بزايو.",
        "المركز الجامعي محمد السادس بوجدة، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, corniche, Beni Ansar, Selouane, Al Aaroui",
      ar: "الوسط، الكورنيش، بني أنصار، سلوان، العروي"
    },
    areaTips: {
      fr: [
        "Centre : donnez la rue et un repère, comme une mosquée ou une banque.",
        "Corniche : indiquez l'hôtel ou le café le plus proche.",
        "Beni Ansar : prévenez le port si le malade arrive par bateau.",
        "Selouane et Al Aaroui : dites si vous êtes en ville, à la gare ou à l'aéroport."
      ],
      ar: [
        "الوسط: أعط الشارع ومكانا معروفا مثل مسجد أو بنك.",
        "الكورنيش: حدد أقرب فندق أو مقهى.",
        "بني أنصار: أخبر الميناء إذا كان المريض قادما بالباخرة.",
        "سلوان والعروي: وضح هل أنت في المدينة أو المحطة أو المطار."
      ]
    },
    trips: [
      {
        to: {
          fr: "Berkane",
          ar: "بركان"
        },
        km: 80
      },
      {
        to: {
          fr: "Al Hoceïma",
          ar: "الحسيمة"
        },
        km: 125
      },
      {
        to: {
          fr: "Oujda",
          ar: "وجدة"
        },
        km: 140
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 315
      }
    ],
    tripNote: {
      fr: "Le CHU de la région est à Oujda, à environ 140 km. En été, prévoyez une marge à cause de la circulation.",
      ar: "المركز الجامعي للجهة يوجد في وجدة، على بعد حوالي 140 كلم. وفي الصيف احسب وقتا إضافيا بسبب حركة السير."
    },
    faq: [
      {
        q: {
          fr: "Peut-on faire venir une ambulance à l'aéroport ou au port de Nador ?",
          ar: "هل يمكن طلب سيارة إسعاف في مطار أو ميناء الناظور؟"
        },
        a: {
          fr: "Oui, c'est possible sur réservation avec une société qui l'accepte. Donnez le numéro du vol ou du bateau, l'heure d'arrivée et l'état du malade.",
          ar: "نعم، بحجز مسبق مع شركة تقبل ذلك. أعط رقم الرحلة أو الباخرة وساعة الوصول وحالة المريض."
        }
      }
    ],
    image: "/images/ambulance-nador.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la lagune de Marchica à Nador",
      ar: "رسم لسيارة إسعاف أمام بحيرة مارتشيكا بالناظور"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
      }
    ]
  },
  berkane: {
    name: {
      fr: "Berkane",
      ar: "بركان"
    },
    intro: {
      fr: "Berkane, ville des oranges, est proche de la plage de Saïdia, des montagnes des Béni Snassen et d'Oujda. En été, les appels viennent aussi des vacanciers. Vous trouverez ici les hôpitaux, les sociétés d'ambulance et des conseils par quartier.",
      ar: "بركان مدينة البرتقال قريبة من شاطئ السعيدية وجبال بني يزناسن ووجدة. وفي الصيف تأتي الاتصالات من المصطافين أيضا. تجد هنا المستشفيات وشركات الإسعاف ونصائح حسب المناطق."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Edderak de Berkane.",
        "Hôpital de proximité de Saïdia.",
        "CHU Mohammed VI d'Oujda, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي الدراق ببركان.",
        "مستشفى القرب بالسعيدية.",
        "المركز الجامعي محمد السادس بوجدة، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, Sidi Slimane Echcharraa, Saïdia, Ahfir, Aklim",
      ar: "الوسط، سيدي سليمان شراعة، السعيدية، أحفير، أكليم"
    },
    areaTips: {
      fr: [
        "Centre : donnez la rue et la place la plus proche.",
        "Sidi Slimane Echcharraa : précisez la commune, on la confond avec Sidi Slimane du Gharb.",
        "Saïdia : indiquez la résidence, la porte et l'accès à la plage.",
        "Fermes et vergers : attendez l'ambulance au bord de la route principale."
      ],
      ar: [
        "الوسط: أعط الشارع وأقرب ساحة.",
        "سيدي سليمان شراعة: حدد الجماعة حتى لا يقع الخلط مع سيدي سليمان الغرب.",
        "السعيدية: حدد الإقامة والباب ومدخل الشاطئ.",
        "الضيعات: انتظر السيارة على جانب الطريق الرئيسية."
      ]
    },
    trips: [
      {
        to: {
          fr: "Oujda",
          ar: "وجدة"
        },
        km: 60
      },
      {
        to: {
          fr: "Nador",
          ar: "الناظور"
        },
        km: 85
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 325
      }
    ],
    tripNote: {
      fr: "Oujda, à environ 60 km, a un CHU et un centre d'oncologie. Demandez quel service attend le malade, car les bâtiments sont séparés.",
      ar: "في وجدة، على بعد حوالي 60 كلم، مركز جامعي ومركز للأنكولوجيا. اسأل عن المصلحة التي تنتظر المريض لأن البنايات متفرقة."
    },
    faq: [
      {
        q: {
          fr: "Quelle ambulance appeler depuis Saïdia ?",
          ar: "أي سيارة إسعاف أطلب من السعيدية؟"
        },
        a: {
          fr: "Pour une urgence, faites le 15. Pour un transport prévu, demandez aux sociétés de Berkane si elles vont à Saïdia et combien de temps il leur faut.",
          ar: "في الحالة المستعجلة اتصل بالرقم 15. ولنقل مبرمج اسأل شركات بركان هل تصل إلى السعيدية وكم يلزمها من الوقت."
        }
      }
    ],
    image: "/images/ambulance-berkane.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant les orangers et les montagnes près de Berkane",
      ar: "رسم لسيارة إسعاف أمام أشجار البرتقال والجبال قرب بركان"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/oriental"
      }
    ]
  },
  settat: {
    name: {
      fr: "Settat",
      ar: "سطات"
    },
    intro: {
      fr: "Settat est la porte de la Chaouia, avec son université, sa gare et sa forêt. L'hôpital Hassan II reçoit la ville et les communes rurales autour. Voici les numéros à garder et les points à vérifier avant un transport vers Casablanca ou Marrakech.",
      ar: "سطات بوابة الشاوية، بجامعتها ومحطتها وغابتها. ويستقبل مستشفى الحسن الثاني سكان المدينة والجماعات القروية حولها. إليك الأرقام التي يجب الاحتفاظ بها وما يجب التأكد منه قبل النقل إلى الدار البيضاء أو مراكش."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassan II de Settat.",
        "Hôpital de proximité de Ben Ahmed.",
        "CHU Ibn Rochd de Casablanca, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي الحسن الثاني بسطات.",
        "مستشفى القرب بابن أحمد.",
        "المركز الجامعي ابن رشد بالدار البيضاء، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, kasbah Ismaïlia, gare, université, Ben Ahmed",
      ar: "الوسط، القصبة الإسماعيلية، المحطة، الجامعة، ابن أحمد"
    },
    areaTips: {
      fr: [
        "Centre : prenez la place Hassan II ou la kasbah comme repère.",
        "Quartier de la gare : dites de quel côté des rails vous êtes.",
        "Université Hassan Ier : donnez la faculté ou la résidence et prévenez les gardiens.",
        "Ben Ahmed et douars : indiquez la commune et la route à prendre depuis Settat."
      ],
      ar: [
        "الوسط: اتخذ ساحة الحسن الثاني أو القصبة علامة.",
        "حي المحطة: حدد من أي جهة من السكة أنت.",
        "جامعة الحسن الأول: حدد الكلية أو الإقامة وأخبر الحراس.",
        "ابن أحمد والدواوير: أعط الجماعة والطريق من سطات."
      ]
    },
    trips: [
      {
        to: {
          fr: "Berrechid",
          ar: "برشيد"
        },
        km: 35
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 75
      },
      {
        to: {
          fr: "Khouribga",
          ar: "خريبكة"
        },
        km: 120
      },
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 170
      }
    ],
    tripNote: {
      fr: "L'autoroute relie Settat à Casablanca et à Marrakech. Demandez si le péage est compris dans ce que la société annonce.",
      ar: "يربط الطريق السيار سطات بالدار البيضاء ومراكش. اسأل هل يدخل الأداء في ما تعلنه الشركة."
    },
    faq: [
      {
        q: {
          fr: "Un étudiant malade à Settat peut-il être transporté chez sa famille ?",
          ar: "هل يمكن نقل طالب مريض من سطات إلى عائلته؟"
        },
        a: {
          fr: "Oui, si un médecin confirme que son état permet la route. La société a besoin de l'adresse d'arrivée et du numéro d'un proche.",
          ar: "نعم، إذا أكد الطبيب أن حالته تسمح بالسفر. تحتاج الشركة إلى عنوان الوصول ورقم أحد الأقارب."
        }
      }
    ],
    image: "/images/ambulance-settat.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la kasbah Ismaïlia de Settat",
      ar: "رسم لسيارة إسعاف أمام القصبة الإسماعيلية بسطات"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  },
  benslimane: {
    name: {
      fr: "Benslimane",
      ar: "بنسليمان"
    },
    intro: {
      fr: "Benslimane est une ville calme entourée de forêts, à mi-chemin entre Casablanca et Rabat. Les distances courtes cachent parfois des adresses difficiles à trouver en campagne. Voici l'hôpital, les numéros et les sociétés à appeler.",
      ar: "بنسليمان مدينة هادئة تحيط بها الغابات، في منتصف الطريق بين الدار البيضاء والرباط. المسافات قصيرة لكن العثور على العناوين في البادية صعب أحيانا. إليك المستشفى والأرقام والشركات."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassan II de Benslimane.",
        "Hôpital Moulay Abdellah de Mohammedia.",
        "CHU Ibn Rochd de Casablanca ou hôpitaux universitaires de Rabat, selon la décision du médecin."
      ],
      ar: [
        "المستشفى الإقليمي الحسن الثاني ببنسليمان.",
        "مستشفى مولاي عبد الله بالمحمدية.",
        "المركز الجامعي ابن رشد بالدار البيضاء أو المستشفيات الجامعية بالرباط، حسب قرار الطبيب."
      ]
    },
    areas: {
      fr: "Centre, boulevard Mohammed VI, forêt, communes rurales",
      ar: "الوسط، شارع محمد السادس، الغابة، الجماعات القروية"
    },
    areaTips: {
      fr: [
        "Centre : donnez le nom de la rue et un bâtiment public proche.",
        "Boulevard Mohammed VI : dites à quelle hauteur vous êtes, il est long.",
        "Forêt : envoyez votre position et attendez près d'une route, surtout le week-end.",
        "Fermes et douars : donnez la commune et le dernier panneau rencontré."
      ],
      ar: [
        "الوسط: أعط اسم الشارع وبناية عمومية قريبة.",
        "شارع محمد السادس: حدد مكانك بدقة لأنه طويل.",
        "الغابة: أرسل موقعك وانتظر قرب الطريق، خصوصا في نهاية الأسبوع.",
        "الضيعات والدواوير: أعط الجماعة وآخر علامة رأيتها."
      ]
    },
    trips: [
      {
        to: {
          fr: "Mohammedia",
          ar: "المحمدية"
        },
        km: 30
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 55
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 60
      },
      {
        to: {
          fr: "Berrechid",
          ar: "برشيد"
        },
        km: 95
      }
    ],
    tripNote: {
      fr: "Casablanca et Rabat sont presque à la même distance. Choisissez selon le service qui a accepté le malade.",
      ar: "الدار البيضاء والرباط على مسافة شبه متساوية. اختر حسب المصلحة التي قبلت استقبال المريض."
    },
    faq: [
      {
        q: {
          fr: "Vaut-il mieux aller à Rabat ou à Casablanca depuis Benslimane ?",
          ar: "هل الأفضل التوجه إلى الرباط أم الدار البيضاء من بنسليمان؟"
        },
        a: {
          fr: "La route est presque la même. Suivez l'avis du médecin et appelez l'hôpital d'arrivée avant de partir.",
          ar: "المسافة متقاربة. اتبع رأي الطبيب واتصل بالمستشفى المقصود قبل الانطلاق."
        }
      }
    ],
    image: "/images/ambulance-benslimane.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la forêt de Benslimane",
      ar: "رسم لسيارة إسعاف أمام غابة بنسليمان"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  },
  bouskoura: {
    name: {
      fr: "Bouskoura",
      ar: "بوسكورة"
    },
    intro: {
      fr: "Bouskoura mêle forêt, résidences fermées et zones industrielles au sud de Casablanca. Le plus long est souvent de trouver la bonne entrée, pas de faire la route. Voici comment guider l'ambulance et vers quel hôpital partir.",
      ar: "تجمع بوسكورة بين الغابة والإقامات المغلقة والمناطق الصناعية جنوب الدار البيضاء. وغالبا ما يضيع الوقت في البحث عن المدخل الصحيح وليس في الطريق. إليك كيف ترشد سيارة الإسعاف وإلى أي مستشفى تتجه."
    },
    hospitals: {
      fr: [
        "Hôpital de proximité de Bouskoura.",
        "Hôpital El Hassani, à Hay Hassani.",
        "CHU Ibn Rochd de Casablanca, si le médecin demande un transfert."
      ],
      ar: [
        "مستشفى القرب ببوسكورة.",
        "المستشفى الحسني بالحي الحسني.",
        "المركز الجامعي ابن رشد بالدار البيضاء، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, Ville Verte, Ouled Saleh, forêt, zone industrielle",
      ar: "الوسط، المدينة الخضراء، أولاد صالح، الغابة، المنطقة الصناعية"
    },
    areaTips: {
      fr: [
        "Ville Verte et résidences fermées : prévenez la sécurité et donnez le numéro de la porte.",
        "Ouled Saleh : indiquez le lotissement et l'immeuble, puis envoyez votre position.",
        "Forêt : retenez le parking ou l'entrée utilisée avant de commencer la promenade.",
        "Zone industrielle : une personne doit attendre l'ambulance à l'entrée de l'usine."
      ],
      ar: [
        "المدينة الخضراء والإقامات المغلقة: أخبر الحراسة وأعط رقم الباب.",
        "أولاد صالح: حدد التجزئة والعمارة ثم أرسل موقعك.",
        "الغابة: تذكر الموقف أو المدخل الذي استعملته قبل بداية الجولة.",
        "المنطقة الصناعية: يجب أن ينتظر شخص السيارة عند مدخل المعمل."
      ]
    },
    trips: [
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 20
      },
      {
        to: {
          fr: "Berrechid",
          ar: "برشيد"
        },
        km: 25
      },
      {
        to: {
          fr: "El Jadida",
          ar: "الجديدة"
        },
        km: 95
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 105
      }
    ],
    tripNote: {
      fr: "Casablanca est à environ 20 km, mais le temps change beaucoup selon l'heure. Pour un rendez-vous, demandez une marge.",
      ar: "الدار البيضاء على بعد حوالي 20 كلم، لكن الوقت يتغير كثيرا حسب الساعة. إذا كان عندك موعد فاترك وقتا إضافيا."
    },
    faq: [
      {
        q: {
          fr: "Comment faire entrer l'ambulance dans une résidence fermée à Bouskoura ?",
          ar: "كيف تدخل سيارة الإسعاف إلى إقامة مغلقة في بوسكورة؟"
        },
        a: {
          fr: "Appelez la sécurité juste après l'ambulance. Donnez le nom de la société, le numéro de la villa et demandez que la barrière reste ouverte.",
          ar: "اتصل بالحراسة مباشرة بعد طلب الإسعاف. أعط اسم الشركة ورقم الفيلا واطلب إبقاء الحاجز مفتوحا."
        }
      }
    ],
    image: "/images/ambulance-bouskoura.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la forêt et les immeubles de Bouskoura",
      ar: "رسم لسيارة إسعاف أمام غابة وعمارات بوسكورة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      }
    ]
  },
  bouznika: {
    name: {
      fr: "Bouznika",
      ar: "بوزنيقة"
    },
    intro: {
      fr: "Bouznika est entre Rabat et Casablanca, avec une plage connue et beaucoup de résidences d'été. La liste du ministère n'indique pas d'hôpital dans la ville : il faut donc savoir à l'avance vers quelle ville partir. Voici les hôpitaux proches et les sociétés à appeler.",
      ar: "توجد بوزنيقة بين الرباط والدار البيضاء، وفيها شاطئ معروف وإقامات صيفية كثيرة. لا تذكر لائحة الوزارة مستشفى داخل المدينة، لذلك يجب أن تعرف مسبقا إلى أين تتجه. إليك المستشفيات القريبة والشركات."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassan II de Benslimane, à environ 20 km.",
        "Hôpital Moulay Abdellah de Mohammedia, à environ 25 km.",
        "Hôpital Princesse Lalla Aïcha de Témara, en direction de Rabat."
      ],
      ar: [
        "المستشفى الإقليمي الحسن الثاني ببنسليمان، على بعد حوالي 20 كلم.",
        "مستشفى مولاي عبد الله بالمحمدية، على بعد حوالي 25 كلم.",
        "مستشفى الأميرة لالة عائشة بتمارة، في اتجاه الرباط."
      ]
    },
    areas: {
      fr: "Centre, plage, Bouznika Bay, Skhirat",
      ar: "الوسط، الشاطئ، بوزنيقة باي، الصخيرات"
    },
    areaTips: {
      fr: [
        "Centre : donnez la rue ou l'école la plus proche.",
        "Plage : dites quel accès ou quel parking utiliser.",
        "Bouznika Bay et résidences d'été : donnez le numéro de la porte et prévenez les gardiens.",
        "Autoroute : précisez le sens, Rabat ou Casablanca, et la borne la plus proche."
      ],
      ar: [
        "الوسط: أعط الشارع أو أقرب مدرسة.",
        "الشاطئ: حدد المدخل أو موقف السيارات المناسب.",
        "بوزنيقة باي والإقامات الصيفية: أعط رقم الباب وأخبر الحراس.",
        "الطريق السيار: حدد الاتجاه، الرباط أو الدار البيضاء، وأقرب علامة كيلومترية."
      ]
    },
    trips: [
      {
        to: {
          fr: "Benslimane",
          ar: "بنسليمان"
        },
        km: 20
      },
      {
        to: {
          fr: "Mohammedia",
          ar: "المحمدية"
        },
        km: 25
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 40
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 50
      }
    ],
    tripNote: {
      fr: "Rabat et Casablanca sont toutes deux proches. En été et le dimanche soir, demandez à l'équipe quel côté est le plus dégagé.",
      ar: "الرباط والدار البيضاء قريبتان. وفي الصيف ومساء الأحد اسأل الطاقم أي اتجاه أقل ازدحاما."
    },
    faq: [
      {
        q: {
          fr: "Y a-t-il un hôpital public à Bouznika ?",
          ar: "هل يوجد مستشفى عمومي في بوزنيقة؟"
        },
        a: {
          fr: "La liste du ministère n'en indique pas. Les plus proches sont à Benslimane et à Mohammedia. En cas d'urgence, appelez le 15, qui vous orientera.",
          ar: "لا تذكر لائحة الوزارة مستشفى في المدينة. أقرب المستشفيات في بنسليمان والمحمدية. وفي الحالة المستعجلة اتصل بالرقم 15 ليوجهك."
        }
      }
    ],
    image: "/images/ambulance-bouznika.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la plage de Bouznika",
      ar: "رسم لسيارة إسعاف أمام شاطئ بوزنيقة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/casablanca-settat"
      },
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      }
    ]
  },
  larache: {
    name: {
      fr: "Larache",
      ar: "العرائش"
    },
    intro: {
      fr: "Larache regarde l'Atlantique et l'embouchure du Loukkos, avec un port de pêche et une médina en pente. Pour les soins spécialisés, Tanger est à environ 85 km. Retrouvez ici l'hôpital, les sociétés privées et les conseils pour être localisé vite.",
      ar: "تطل العرائش على المحيط ومصب اللوكوس، وفيها ميناء للصيد ومدينة قديمة منحدرة. وللعلاجات المتخصصة توجد طنجة على بعد حوالي 85 كلم. تجد هنا المستشفى والشركات الخاصة ونصائح لتحديد مكانك بسرعة."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Lalla Meriem de Larache.",
        "Hôpital de proximité de Ksar El Kébir.",
        "CHU Mohammed VI de Tanger, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي لالة مريم بالعرائش.",
        "مستشفى القرب بالقصر الكبير.",
        "المركز الجامعي محمد السادس بطنجة، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Place de la Libération, médina, port, Ras R'mel, Laouamra",
      ar: "ساحة التحرير، المدينة القديمة، الميناء، رأس الرمل، العوامرة"
    },
    areaTips: {
      fr: [
        "Centre : la place de la Libération est le repère le plus simple.",
        "Médina : descendez ou montez jusqu'à une porte, les escaliers bloquent les brancards à roues.",
        "Port : prévenez le poste d'entrée et donnez le numéro du quai.",
        "Ras R'mel : la plage est de l'autre côté du fleuve, précisez-le dès le début de l'appel."
      ],
      ar: [
        "الوسط: ساحة التحرير هي أسهل علامة.",
        "المدينة القديمة: حدد لقاء عند أحد الأبواب لأن الأدراج تعيق النقالة.",
        "الميناء: أخبر الحراسة وأعط رقم الرصيف.",
        "رأس الرمل: الشاطئ في الجهة الأخرى من النهر، فاذكر ذلك منذ بداية المكالمة."
      ]
    },
    trips: [
      {
        to: {
          fr: "Ksar El Kébir",
          ar: "القصر الكبير"
        },
        km: 35
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 85
      },
      {
        to: {
          fr: "Kénitra",
          ar: "القنيطرة"
        },
        km: 120
      },
      {
        to: {
          fr: "Tétouan",
          ar: "تطوان"
        },
        km: 135
      },
      {
        to: {
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 165
      }
    ],
    tripNote: {
      fr: "Tanger est la direction la plus courte pour un grand hôpital. Vers Rabat, comptez environ 165 km et prévoyez l'oxygène si le malade en a besoin.",
      ar: "طنجة هي أقرب اتجاه نحو مستشفى كبير. أما الرباط فعلى بعد حوالي 165 كلم، فحضر الأكسجين إذا كان المريض يحتاجه."
    },
    faq: [
      {
        q: {
          fr: "Où aller depuis Larache pour un service spécialisé ?",
          ar: "إلى أين أتوجه من العرائش من أجل مصلحة متخصصة؟"
        },
        a: {
          fr: "Le CHU le plus proche est à Tanger, à environ 85 km. Le médecin de l'hôpital Lalla Meriem décide si le transfert est nécessaire.",
          ar: "أقرب مركز جامعي يوجد في طنجة على بعد حوالي 85 كلم. وطبيب مستشفى لالة مريم هو الذي يقرر هل النقل ضروري."
        }
      }
    ],
    image: "/images/ambulance-larache.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la médina et le port de Larache",
      ar: "رسم لسيارة إسعاف أمام المدينة القديمة وميناء العرائش"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
      }
    ]
  },
  "ksar-el-kebir": {
    name: {
      fr: "Ksar El Kébir",
      ar: "القصر الكبير"
    },
    intro: {
      fr: "Ksar El Kébir est une ville ancienne et dense, au milieu des terres agricoles du Loukkos. Son hôpital de proximité traite les besoins courants, et les cas plus lourds partent vers Larache ou Tanger. Voici les bons contacts et les distances.",
      ar: "القصر الكبير مدينة قديمة وكثيفة وسط أراضي اللوكوس الفلاحية. يعالج مستشفى القرب الحالات العادية، وتنقل الحالات الأصعب إلى العرائش أو طنجة. إليك الأرقام والمسافات."
    },
    hospitals: {
      fr: [
        "Hôpital de proximité de Ksar El Kébir.",
        "Hôpital provincial Lalla Meriem de Larache, à environ 35 km.",
        "CHU Mohammed VI de Tanger, si le médecin demande un transfert."
      ],
      ar: [
        "مستشفى القرب بالقصر الكبير.",
        "المستشفى الإقليمي لالة مريم بالعرائش، على بعد حوالي 35 كلم.",
        "المركز الجامعي محمد السادس بطنجة، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Centre, médina, quartier de la gare, communes du Loukkos",
      ar: "الوسط، المدينة القديمة، حي المحطة، جماعات اللوكوس"
    },
    areaTips: {
      fr: [
        "Centre : évitez de donner seulement « près du souk », ajoutez la rue ou une pharmacie.",
        "Médina : portez-vous à la première rue où une voiture peut passer.",
        "Quartier de la gare : dites de quel côté de la voie ferrée se trouve la maison.",
        "Campagne : en saison de pluie, signalez les pistes coupées et proposez un autre accès."
      ],
      ar: [
        "الوسط: لا تكتف بقول قرب السوق، بل أضف الشارع أو اسم صيدلية.",
        "المدينة القديمة: حدد أول شارع تمر منه السيارة.",
        "حي المحطة: حدد من أي جهة من السكة يوجد المنزل.",
        "البادية: في موسم المطر نبه إلى المسالك المقطوعة واقترح مدخلا آخر."
      ]
    },
    trips: [
      {
        to: {
          fr: "Larache",
          ar: "العرائش"
        },
        km: 35
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 115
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
          fr: "Rabat",
          ar: "الرباط"
        },
        km: 190
      }
    ],
    tripNote: {
      fr: "Larache est l'étape la plus proche. Si le médecin prévoit Tanger, demandez une admission directe pour éviter deux transports.",
      ar: "العرائش هي أقرب محطة. وإذا قرر الطبيب النقل إلى طنجة فاطلب استقبالا مباشرا لتفادي نقلين."
    },
    faq: [
      {
        q: {
          fr: "L'hôpital de Ksar El Kébir reçoit-il toutes les urgences ?",
          ar: "هل يستقبل مستشفى القصر الكبير كل الحالات المستعجلة؟"
        },
        a: {
          fr: "C'est un hôpital de proximité : certains malades sont ensuite envoyés à Larache ou à Tanger. Appelez le 15 ou le 141 pour savoir où aller.",
          ar: "هو مستشفى للقرب، وقد ينقل بعض المرضى بعد ذلك إلى العرائش أو طنجة. اتصل بالرقم 15 أو 141 لتعرف إلى أين تتجه."
        }
      }
    ],
    image: "/images/ambulance-ksar-el-kebir.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la vieille ville de Ksar El Kébir",
      ar: "رسم لسيارة إسعاف أمام المدينة العتيقة للقصر الكبير"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
      }
    ]
  },
  khemisset: {
    name: {
      fr: "Khémisset",
      ar: "الخميسات"
    },
    intro: {
      fr: "Khémisset est au cœur du pays Zemmour, sur la route entre Rabat et Meknès. La province est vaste, de Tiflet à Rommani, et beaucoup d'appels viennent de la campagne. Voici les hôpitaux, les distances et les sociétés de la ville.",
      ar: "الخميسات في قلب بلاد زمور، على الطريق بين الرباط ومكناس. الإقليم واسع من تيفلت إلى الرماني، وتأتي اتصالات كثيرة من البادية. إليك المستشفيات والمسافات وشركات المدينة."
    },
    hospitals: {
      fr: [
        "Hôpital provincial de Khémisset.",
        "Hôpital de proximité de Tiflet.",
        "Hôpital de proximité de Rommani."
      ],
      ar: [
        "المستشفى الإقليمي بالخميسات.",
        "مستشفى القرب بتيفلت.",
        "مستشفى القرب بالرماني."
      ]
    },
    areas: {
      fr: "Centre, avenue Ibn Sina, Tiflet, Rommani, lac Dayet Er-Roumi",
      ar: "الوسط، شارع ابن سينا، تيفلت، الرماني، ضاية الرومي"
    },
    areaTips: {
      fr: [
        "Centre : l'avenue Mohammed V traverse la ville, ajoutez un numéro ou un commerce.",
        "Avenue Ibn Sina : indiquez le carrefour le plus proche.",
        "Dayet Er-Roumi : au bord du lac, donnez l'accès utilisé et envoyez votre position.",
        "Jour de souk : prévoyez un point de rencontre à l'écart de la foule."
      ],
      ar: [
        "الوسط: شارع محمد الخامس يعبر المدينة، فأضف رقما أو محلا.",
        "شارع ابن سينا: حدد أقرب ملتقى طرق.",
        "ضاية الرومي: حدد المدخل الذي استعملته وأرسل موقعك.",
        "يوم السوق: اختر نقطة لقاء بعيدة عن الازدحام."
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
        km: 90
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 125
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 180
      }
    ],
    tripNote: {
      fr: "Meknès est un peu plus proche que Rabat, mais les hôpitaux universitaires sont à Rabat et à Fès. Demandez au médecin où une place est confirmée.",
      ar: "مكناس أقرب قليلا من الرباط، لكن المستشفيات الجامعية توجد في الرباط وفاس. اسأل الطبيب أين تأكد وجود مكان."
    },
    faq: [
      {
        q: {
          fr: "Depuis Khémisset, faut-il aller à Rabat ou à Meknès ?",
          ar: "من الخميسات، هل أتوجه إلى الرباط أم مكناس؟"
        },
        a: {
          fr: "Pour une urgence, l'équipe de secours choisit. Pour un transport prévu, allez là où l'hôpital ou la clinique a confirmé une place.",
          ar: "في الحالة المستعجلة يختار طاقم الإسعاف. وفي النقل المبرمج توجه إلى المكان الذي أكد فيه المستشفى أو المصحة وجود سرير."
        }
      }
    ],
    image: "/images/ambulance-khemisset.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant les collines du pays Zemmour près de Khémisset",
      ar: "رسم لسيارة إسعاف أمام تلال زمور قرب الخميسات"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/rabat-sale-kenitra"
      }
    ]
  },
  "al-hoceima": {
    name: {
      fr: "Al Hoceïma",
      ar: "الحسيمة"
    },
    intro: {
      fr: "Al Hoceïma est bâtie au-dessus de la Méditerranée, entre falaises et montagnes du Rif. Les grands hôpitaux sont loin, et un transfert se prépare avec soin. Cette page donne les numéros, l'hôpital provincial et les sociétés de la ville.",
      ar: "بنيت الحسيمة فوق البحر المتوسط بين الأجراف وجبال الريف. المستشفيات الكبرى بعيدة، ولذلك يحتاج النقل إلى تحضير جيد. تعطيك هذه الصفحة الأرقام والمستشفى الإقليمي وشركات المدينة."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Mohammed V d'Al Hoceïma.",
        "Centre régional d'oncologie d'Al Hoceïma.",
        "Hôpitaux de proximité d'Imzouren et de Targuist."
      ],
      ar: [
        "المستشفى الإقليمي محمد الخامس بالحسيمة.",
        "المركز الجهوي للأنكولوجيا بالحسيمة.",
        "مستشفيا القرب بإمزورن وتارجيست."
      ]
    },
    areas: {
      fr: "Centre, Quemado, Mirador, Ajdir, Imzouren, Targuist",
      ar: "الوسط، كيمادو، ميرادور، أجدير، إمزورن، تارجيست"
    },
    areaTips: {
      fr: [
        "Centre et place Mohammed VI : donnez la rue et le sens de la pente.",
        "Plages de Quemado et Cala Bonita : attendez en haut de l'accès, là où la voiture peut tourner.",
        "Ajdir et Imzouren : précisez le quartier et la distance depuis la route principale.",
        "Villages du Rif : la route a des virages, demandez une durée réaliste et restez joignable."
      ],
      ar: [
        "الوسط وساحة محمد السادس: أعط الشارع واتجاه المنحدر.",
        "شاطئا كيمادو وكالابونيتا: انتظر أعلى المدخل حيث يمكن للسيارة أن تدور.",
        "أجدير وإمزورن: حدد الحي والمسافة من الطريق الرئيسية.",
        "قرى الريف: الطريق كثيرة المنعرجات، فاسأل عن مدة واقعية وابق الهاتف متاحا."
      ]
    },
    trips: [
      {
        to: {
          fr: "Nador",
          ar: "الناظور"
        },
        km: 125
      },
      {
        to: {
          fr: "Tétouan",
          ar: "تطوان"
        },
        km: 230
      },
      {
        to: {
          fr: "Fès",
          ar: "فاس"
        },
        km: 270
      },
      {
        to: {
          fr: "Tanger",
          ar: "طنجة"
        },
        km: 290
      }
    ],
    tripNote: {
      fr: "Tous les longs trajets passent par des routes de montagne ou de côte. Pour un malade fragile, demandez un accompagnement médical et des pauses prévues.",
      ar: "تمر كل الرحلات الطويلة بطرق جبلية أو ساحلية. إذا كان المريض في حالة حساسة فاطلب مرافقة طبية وتوقفات مبرمجة."
    },
    faq: [
      {
        q: {
          fr: "Faut-il quitter Al Hoceïma pour un traitement contre le cancer ?",
          ar: "هل يجب مغادرة الحسيمة لعلاج السرطان؟"
        },
        a: {
          fr: "La ville a un centre régional d'oncologie. Demandez-lui si votre traitement y est possible avant d'organiser un long transport.",
          ar: "في المدينة مركز جهوي للأنكولوجيا. اسأله هل علاجك متوفر فيه قبل تنظيم سفر طويل."
        }
      }
    ],
    image: "/images/ambulance-al-hoceima.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant la baie et les falaises d'Al Hoceïma",
      ar: "رسم لسيارة إسعاف أمام خليج وأجراف الحسيمة"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/tanger-tetouan-al-hoceima"
      }
    ]
  },
  tiznit: {
    name: {
      fr: "Tiznit",
      ar: "تيزنيت"
    },
    intro: {
      fr: "Tiznit est une ville de remparts entre la plaine du Souss, la plage d'Aglou et les montagnes de Tafraout. Agadir, à environ 95 km, est la direction habituelle pour les soins spécialisés. Voici les hôpitaux, les sociétés et des repères pour vous situer.",
      ar: "تيزنيت مدينة الأسوار بين سهل سوس وشاطئ أكلو وجبال تافراوت. وأكادير، على بعد حوالي 95 كلم، هي أقرب مدينة كبيرة للعلاجات المتخصصة. إليك المستشفيات والشركات وعلامات تساعدك على تحديد مكانك."
    },
    hospitals: {
      fr: [
        "Hôpital provincial Hassan Ier de Tiznit.",
        "Hôpital Houmman El Fatouaki, rattaché à la même délégation.",
        "Hôpital régional Hassan II d'Agadir et centre d'oncologie d'Agadir, si le médecin demande un transfert."
      ],
      ar: [
        "المستشفى الإقليمي الحسن الأول بتيزنيت.",
        "مستشفى حمان الفطواكي التابع لنفس المندوبية.",
        "المستشفى الجهوي الحسن الثاني ومركز الأنكولوجيا بأكادير، إذا طلب الطبيب النقل."
      ]
    },
    areas: {
      fr: "Médina, place Al Mechouar, Aglou, Tafraout",
      ar: "المدينة القديمة، ساحة المشور، أكلو، تافراوت"
    },
    areaTips: {
      fr: [
        "Médina : donnez la porte des remparts la plus proche de la maison.",
        "Place Al Mechouar : c'est un bon point de rencontre pour les ruelles voisines.",
        "Aglou : dites si vous êtes sur la plage ou au village.",
        "Tafraout et montagnes : la route est longue, appelez d'abord le 15 et demandez le relais le plus proche."
      ],
      ar: [
        "المدينة القديمة: حدد أقرب باب في السور إلى المنزل.",
        "ساحة المشور: نقطة لقاء جيدة للأزقة المجاورة.",
        "أكلو: وضح هل أنت في الشاطئ أو في القرية.",
        "تافراوت والجبال: الطريق طويلة، فاتصل أولا بالرقم 15 واسأل عن أقرب مركز."
      ]
    },
    trips: [
      {
        to: {
          fr: "Agadir",
          ar: "أكادير"
        },
        km: 95
      },
      {
        to: {
          fr: "Marrakech",
          ar: "مراكش"
        },
        km: 325
      },
      {
        to: {
          fr: "Casablanca",
          ar: "الدار البيضاء"
        },
        km: 535
      }
    ],
    tripNote: {
      fr: "Agadir est de loin la grande ville la plus proche. Au-delà, vers Marrakech ou Casablanca, demandez combien de conducteurs sont prévus.",
      ar: "أكادير هي أقرب مدينة كبيرة. وإذا كان السفر إلى مراكش أو الدار البيضاء فاسأل عن عدد السائقين."
    },
    faq: [
      {
        q: {
          fr: "Combien de route entre Tiznit et l'hôpital d'Agadir ?",
          ar: "كم المسافة بين تيزنيت ومستشفى أكادير؟"
        },
        a: {
          fr: "Environ 95 km. Demandez à la société l'heure d'arrivée prévue et prévenez l'hôpital avant le départ.",
          ar: "حوالي 95 كلم. اسأل الشركة عن ساعة الوصول المتوقعة وأخبر المستشفى قبل الانطلاق."
        }
      }
    ],
    image: "/images/ambulance-tiznit.webp",
    imageAlt: {
      fr: "Illustration d'une ambulance devant les remparts de Tiznit",
      ar: "رسم لسيارة إسعاف أمام أسوار تيزنيت"
    },
    sources: [
      {
        label: "Hôpitaux publics : liste du ministère de la Santé, via Wadifa-info",
        url: "https://www.wadifa-info.com/fr/etablissements-sante-publics-maroc/souss-massa"
      }
    ]
  }
};
