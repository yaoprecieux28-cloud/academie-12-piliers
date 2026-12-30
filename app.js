const STORAGE_KEY = "academie_12_piliers_v3";

const PILIERS = [
  "Institutions et gouvernance",
  "Économie et finances publiques",
  "Droit et justice",
  "Éducation et capital humain",
  "Santé et protection sociale",
  "Souveraineté et diplomatie",
  "Sécurité et défense",
  "Infrastructures et énergie",
  "Numérique et téléinformatique",
  "Environnement et ressources",
  "Culture et mémoire",
  "Entrepreneuriat et innovation"
];

const POINTS_TITRES = [
  "Définition et fondements",
  "Concepts et mécanismes clés",
  "Institutions et acteurs",
  "Défis et études de cas",
  "Comparaison et perspectives"
];

function getState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { quizScores: {}, completed: {} };
  } catch {
    return { quizScores: {}, completed: {} };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const QUIZ_PILIER_1 = [
  [
    {
      "id": "p1_l1_q1",
      "q": "Dans la hiérarchie des normes, quel texte prime sur la loi ?",
      "options": [
        "La Constitution",
        "Le règlement",
        "La circulaire"
      ],
      "answer": 0,
      "why": "La loi doit respecter la Constitution."
    },
    {
      "id": "p1_l1_q2",
      "q": "Que signifie l’État de droit ?",
      "options": [
        "Tous, dirigeants compris, sont soumis à la loi",
        "Les dirigeants fixent les règles au cas par cas",
        "Seuls les citoyens doivent obéir à la loi"
      ],
      "answer": 0,
      "why": "La règle limite aussi ceux qui gouvernent."
    },
    {
      "id": "p1_l1_q3",
      "q": "Qu’est-ce que la redevabilité ?",
      "options": [
        "L’obligation de justifier ses actes",
        "Le paiement des impôts par les citoyens",
        "Le droit de décider sans contrôle"
      ],
      "answer": 0,
      "why": "Les responsables rendent des comptes et peuvent être sanctionnés."
    }
  ],
  [
    {
      "id": "p1_l2_q1",
      "q": "Quelle est la première étape du cycle d’une politique publique ?",
      "options": [
        "Le diagnostic",
        "L’évaluation",
        "La mise en œuvre"
      ],
      "answer": 0,
      "why": "Il faut comprendre le problème avant de choisir."
    },
    {
      "id": "p1_l2_q2",
      "q": "Qui vérifie que les lois respectent la Constitution ?",
      "options": [
        "Un juge constitutionnel",
        "Le gouvernement seul",
        "Une entreprise privée"
      ],
      "answer": 0,
      "why": "C’est le contrôle de constitutionnalité."
    },
    {
      "id": "p1_l2_q3",
      "q": "Que suppose une décentralisation efficace ?",
      "options": [
        "Des compétences accompagnées de moyens",
        "Des charges sans budget",
        "La disparition de tout contrôle"
      ],
      "answer": 0,
      "why": "Sans moyens, la compétence reste théorique."
    }
  ],
  [
    {
      "id": "p1_l3_q1",
      "q": "Quel est le rôle principal du Parlement ?",
      "options": [
        "Voter les lois et contrôler le gouvernement",
        "Juger les litiges",
        "Diriger l’administration au quotidien"
      ],
      "answer": 0,
      "why": "Il légifère et contrôle l’exécutif."
    },
    {
      "id": "p1_l3_q2",
      "q": "De quoi dépend l’indépendance réelle d’une autorité ?",
      "options": [
        "Des nominations et du budget",
        "De son seul nom",
        "De la taille de ses locaux"
      ],
      "answer": 0,
      "why": "Qui nomme et qui finance peut peser sur elle."
    },
    {
      "id": "p1_l3_q3",
      "q": "Comment rendre l’influence d’un acteur privé plus saine ?",
      "options": [
        "En la déclarant et en la rendant visible",
        "En la gardant confidentielle",
        "En supprimant les contrôles"
      ],
      "answer": 0,
      "why": "La transparence permet de la surveiller."
    }
  ],
  [
    {
      "id": "p1_l4_q1",
      "q": "Qu’est-ce que la corruption ?",
      "options": [
        "L’abus d’une fonction à des fins privées",
        "Toute dépense publique",
        "Un désaccord politique"
      ],
      "answer": 0,
      "why": "La fonction est détournée de son but."
    },
    {
      "id": "p1_l4_q2",
      "q": "Que faire avant de choisir une réforme ?",
      "options": [
        "Identifier la cause précise",
        "Ajouter une loi au hasard",
        "Annoncer un résultat"
      ],
      "answer": 0,
      "why": "La réponse doit viser la cause."
    },
    {
      "id": "p1_l4_q3",
      "q": "Quelle mesure protège un marché public ?",
      "options": [
        "Publier les offres et les contrats",
        "Attribuer sans critères",
        "Tout payer avant les travaux"
      ],
      "answer": 0,
      "why": "La publication permet le contrôle."
    }
  ],
  [
    {
      "id": "p1_l5_q1",
      "q": "Qu’est-ce qui caractérise un régime parlementaire ?",
      "options": [
        "Le gouvernement dépend de la confiance du Parlement",
        "Il n’existe aucun Parlement",
        "Le gouvernement ne peut jamais être renversé"
      ],
      "answer": 0,
      "why": "Le Parlement peut retirer sa confiance."
    },
    {
      "id": "p1_l5_q2",
      "q": "Quel pays est cité comme exemple de régime présidentiel ?",
      "options": [
        "Les États-Unis",
        "Le Royaume-Uni",
        "La France"
      ],
      "answer": 0,
      "why": "Exécutif et législatif y sont élus séparément."
    },
    {
      "id": "p1_l5_q3",
      "q": "Comment comparer deux systèmes avec rigueur ?",
      "options": [
        "En posant les mêmes questions aux deux",
        "En lisant seulement leurs noms",
        "En supposant qu’un modèle convient partout"
      ],
      "answer": 0,
      "why": "Des critères communs rendent la comparaison juste."
    }
  ]
];

const QUIZ_PILIER_2 = [
  [
    {
      "id": "p2_l1_q1",
      "q": "Qu’étudient les finances publiques ?",
      "options": [
        "Recettes, dépenses et dette publiques",
        "Les seuls prix des magasins",
        "Les comptes personnels"
      ],
      "answer": 0,
      "why": "Elles portent sur l’argent des administrations."
    },
    {
      "id": "p2_l1_q2",
      "q": "Quel exemple est un bien public ?",
      "options": [
        "L’éclairage des rues",
        "Un téléphone personnel",
        "Un repas au restaurant"
      ],
      "answer": 0,
      "why": "Il profite à tous en même temps."
    },
    {
      "id": "p2_l1_q3",
      "q": "Que vise la redistribution ?",
      "options": [
        "Réduire les écarts de revenus",
        "Supprimer les impôts",
        "Fixer tous les prix"
      ],
      "answer": 0,
      "why": "Elle utilise impôts et prestations."
    }
  ],
  [
    {
      "id": "p2_l2_q1",
      "q": "Qu’est-ce qu’un déficit ?",
      "options": [
        "Des dépenses supérieures aux recettes",
        "La totalité de la dette",
        "Des recettes en excédent"
      ],
      "answer": 0,
      "why": "Il se mesure sur une période."
    },
    {
      "id": "p2_l2_q2",
      "q": "Recettes 90, dépenses 100 : quel est le solde ?",
      "options": [
        "Un déficit de 10",
        "Un excédent de 10",
        "Une dette totale de 190"
      ],
      "answer": 0,
      "why": "90 moins 100 donne moins 10."
    },
    {
      "id": "p2_l2_q3",
      "q": "Que mesure le PIB ?",
      "options": [
        "La production d’un territoire",
        "La dette de l’État",
        "Le nombre d’habitants"
      ],
      "answer": 0,
      "why": "Il sert souvent de point de comparaison."
    }
  ],
  [
    {
      "id": "p2_l3_q1",
      "q": "Qui vote généralement le budget ?",
      "options": [
        "Le Parlement",
        "La banque centrale",
        "L’administration des douanes"
      ],
      "answer": 0,
      "why": "Il autorise les recettes et dépenses."
    },
    {
      "id": "p2_l3_q2",
      "q": "Qui conduit la politique monétaire dans l’UEMOA ?",
      "options": [
        "La BCEAO",
        "Chaque mairie",
        "La Cour des comptes"
      ],
      "answer": 0,
      "why": "La BCEAO est la banque centrale commune."
    },
    {
      "id": "p2_l3_q3",
      "q": "Quel est le rôle d’un organe d’audit ?",
      "options": [
        "Vérifier l’usage des fonds",
        "Voter les lois",
        "Collecter les taxes"
      ],
      "answer": 0,
      "why": "Il contrôle après ou pendant l’exécution."
    }
  ],
  [
    {
      "id": "p2_l4_q1",
      "q": "Qu’est-ce qu’une assiette fiscale étroite ?",
      "options": [
        "Peu de contributeurs ou d’activités imposées",
        "Un budget très détaillé",
        "Un impôt à taux nul pour tous"
      ],
      "answer": 0,
      "why": "La charge repose sur une base réduite."
    },
    {
      "id": "p2_l4_q2",
      "q": "Quel est l’effet de lourds intérêts de la dette ?",
      "options": [
        "Moins de marge pour les autres dépenses",
        "Plus de recettes",
        "La fin du déficit"
      ],
      "answer": 0,
      "why": "Cet argent n’est plus disponible ailleurs."
    },
    {
      "id": "p2_l4_q3",
      "q": "Comment limiter la dépendance à un produit ?",
      "options": [
        "Diversifier les ressources",
        "Ignorer les prix",
        "Dépenser toute hausse aussitôt"
      ],
      "answer": 0,
      "why": "Plusieurs sources amortissent les chocs."
    }
  ],
  [
    {
      "id": "p2_l5_q1",
      "q": "Pourquoi rapporter la dette au PIB ?",
      "options": [
        "Pour comparer des économies de tailles différentes",
        "Pour supprimer la dette",
        "Pour connaître le nombre d’emprunteurs"
      ],
      "answer": 0,
      "why": "Le ratio tient compte de la taille."
    },
    {
      "id": "p2_l5_q2",
      "q": "Dette 60, PIB 150 : quel ratio ?",
      "options": [
        "40 %",
        "60 %",
        "90 %"
      ],
      "answer": 0,
      "why": "60 divisé par 150 donne 0,4."
    },
    {
      "id": "p2_l5_q3",
      "q": "Comment juger la qualité d’une dépense ?",
      "options": [
        "Par ses résultats",
        "Par son seul montant",
        "Par son annonce"
      ],
      "answer": 0,
      "why": "Une somme élevée ne garantit pas l’effet."
    }
  ]
];

const QUIZ_PILIER_3 = [
  [
    {
      "id": "p3_l1_q1",
      "q": "Qu’est-ce qui distingue la règle de droit de la morale ?",
      "options": [
        "Une sanction organisée par l’autorité publique",
        "Son caractère toujours oral",
        "Son application à une seule personne"
      ],
      "answer": 0,
      "why": "La règle de droit est obligatoire et sanctionnée."
    },
    {
      "id": "p3_l1_q2",
      "q": "Que désigne la jurisprudence ?",
      "options": [
        "Les décisions des juges",
        "Les discours des candidats",
        "Les usages de chaque famille"
      ],
      "answer": 0,
      "why": "Elle aide à interpréter les textes."
    },
    {
      "id": "p3_l1_q3",
      "q": "Que signifie la présomption d’innocence ?",
      "options": [
        "On est innocent tant que la culpabilité n’est pas établie",
        "On ne peut jamais être jugé",
        "La victime doit être crue sans preuve"
      ],
      "answer": 0,
      "why": "La preuve de la culpabilité est exigée."
    }
  ],
  [
    {
      "id": "p3_l2_q1",
      "q": "Quel procès poursuit une infraction ?",
      "options": [
        "Le procès pénal",
        "Le procès civil",
        "Le contentieux administratif"
      ],
      "answer": 0,
      "why": "Le pénal agit au nom de la société."
    },
    {
      "id": "p3_l2_q2",
      "q": "En principe, qui doit prouver ?",
      "options": [
        "Celui qui réclame",
        "Le juge seul",
        "Un témoin quelconque"
      ],
      "answer": 0,
      "why": "La charge de la preuve pèse sur le demandeur."
    },
    {
      "id": "p3_l2_q3",
      "q": "Qu’exige le principe du contradictoire ?",
      "options": [
        "Que chacun puisse discuter les arguments adverses",
        "Que le juge refuse les preuves",
        "Qu’une seule partie parle"
      ],
      "answer": 0,
      "why": "Il protège les droits de la défense."
    }
  ],
  [
    {
      "id": "p3_l3_q1",
      "q": "Qui juge les affaires ?",
      "options": [
        "Les magistrats du siège",
        "Les magistrats du parquet",
        "Les avocats"
      ],
      "answer": 0,
      "why": "Le parquet poursuit, le siège juge."
    },
    {
      "id": "p3_l3_q2",
      "q": "Où siège la CCJA de l’OHADA ?",
      "options": [
        "À Abidjan",
        "À Genève",
        "À New York"
      ],
      "answer": 0,
      "why": "La cour commune est installée à Abidjan."
    },
    {
      "id": "p3_l3_q3",
      "q": "Pourquoi le juge doit-il être indépendant ?",
      "options": [
        "Pour décider selon le droit et les faits",
        "Pour ignorer la loi",
        "Pour représenter une partie"
      ],
      "answer": 0,
      "why": "L’indépendance protège le justiciable."
    }
  ],
  [
    {
      "id": "p3_l4_q1",
      "q": "À quoi sert l’assistance judiciaire ?",
      "options": [
        "Aider les personnes aux ressources limitées",
        "Garantir de gagner le procès",
        "Remplacer le juge"
      ],
      "answer": 0,
      "why": "Elle facilite l’accès à la justice."
    },
    {
      "id": "p3_l4_q2",
      "q": "Que suppose une médiation valable ?",
      "options": [
        "Un consentement libre",
        "Une menace",
        "L’absence des parties"
      ],
      "answer": 0,
      "why": "L’accord ne doit pas être imposé."
    },
    {
      "id": "p3_l4_q3",
      "q": "Quel mariage produit les effets légaux en Côte d’Ivoire ?",
      "options": [
        "Le mariage civil",
        "La seule promesse orale",
        "La cohabitation"
      ],
      "answer": 0,
      "why": "Il est célébré devant l’officier d’état civil."
    }
  ],
  [
    {
      "id": "p3_l5_q1",
      "q": "Que privilégie la common law ?",
      "options": [
        "Une grande force des précédents",
        "L’absence de juges",
        "Le seul droit religieux"
      ],
      "answer": 0,
      "why": "Les décisions antérieures comptent fortement."
    },
    {
      "id": "p3_l5_q2",
      "q": "Qu’harmonise l’OHADA ?",
      "options": [
        "Le droit des affaires",
        "Tout le droit pénal",
        "Les élections"
      ],
      "answer": 0,
      "why": "Son domaine est le droit des affaires."
    },
    {
      "id": "p3_l5_q3",
      "q": "Depuis quand le traité OHADA est-il en vigueur en Côte d’Ivoire ?",
      "options": [
        "1996",
        "1960",
        "2016"
      ],
      "answer": 0,
      "why": "Il y est entré en vigueur en 1996."
    }
  ]
];

const QUIZ_PILIER_4 = [
  [
    {
      "id": "p4_l1_q1",
      "q": "Qu’est-ce que le capital humain ?",
      "options": [
        "Les savoirs et compétences d’une population",
        "L’argent des écoles",
        "Le nombre de bâtiments"
      ],
      "answer": 0,
      "why": "La notion porte sur les personnes."
    },
    {
      "id": "p4_l1_q2",
      "q": "Jusqu’à quel âge l’école est-elle obligatoire en Côte d’Ivoire ?",
      "options": [
        "16 ans",
        "12 ans",
        "21 ans"
      ],
      "answer": 0,
      "why": "L’obligation va de 6 à 16 ans."
    },
    {
      "id": "p4_l1_q3",
      "q": "Qu’est-ce que la formation tout au long de la vie ?",
      "options": [
        "Apprendre à tout âge",
        "Rester toujours au primaire",
        "Étudier une seule fois"
      ],
      "answer": 0,
      "why": "Les compétences se renouvellent."
    }
  ],
  [
    {
      "id": "p4_l2_q1",
      "q": "Que mesure le taux d’achèvement ?",
      "options": [
        "La part qui termine un cycle",
        "Le nombre de professeurs",
        "Le prix des livres"
      ],
      "answer": 0,
      "why": "Il regarde la fin du parcours."
    },
    {
      "id": "p4_l2_q2",
      "q": "Que désigne l’équité ?",
      "options": [
        "La réduction des écarts injustes de chances",
        "Le même résultat imposé à tous",
        "La suppression des examens"
      ],
      "answer": 0,
      "why": "Elle regarde qui est désavantagé."
    },
    {
      "id": "p4_l2_q3",
      "q": "Quel examen clôt le cycle primaire ?",
      "options": [
        "Le CEPE",
        "Le BEPC",
        "Le baccalauréat"
      ],
      "answer": 0,
      "why": "Le CEPE termine le primaire."
    }
  ],
  [
    {
      "id": "p4_l3_q1",
      "q": "Qui enseigne et évalue en classe ?",
      "options": [
        "L’enseignant",
        "Le Parlement",
        "La banque centrale"
      ],
      "answer": 0,
      "why": "C’est son rôle direct."
    },
    {
      "id": "p4_l3_q2",
      "q": "Quel organisme des Nations unies s’occupe d’éducation ?",
      "options": [
        "L’UNESCO",
        "L’OMC",
        "L’UIT"
      ],
      "answer": 0,
      "why": "Son mandat couvre éducation, science et culture."
    },
    {
      "id": "p4_l3_q3",
      "q": "Pourquoi associer les parents ?",
      "options": [
        "Pour soutenir le suivi des élèves",
        "Pour remplacer les professeurs",
        "Pour supprimer les notes"
      ],
      "answer": 0,
      "why": "Le suivi à la maison compte."
    }
  ],
  [
    {
      "id": "p4_l4_q1",
      "q": "Qu’est-ce que l’abandon scolaire ?",
      "options": [
        "Quitter l’école avant la fin du cycle",
        "Changer de cahier",
        "Réussir un examen"
      ],
      "answer": 0,
      "why": "Le parcours est interrompu."
    },
    {
      "id": "p4_l4_q2",
      "q": "Quel effet peut avoir une classe surchargée ?",
      "options": [
        "Un suivi plus difficile de chacun",
        "Une attention accrue",
        "La fin des devoirs"
      ],
      "answer": 0,
      "why": "L’enseignant se partage entre plus d’élèves."
    },
    {
      "id": "p4_l4_q3",
      "q": "Quel indicateur suit l’absentéisme ?",
      "options": [
        "Le taux de présence",
        "Le budget des ports",
        "Le prix du cacao"
      ],
      "answer": 0,
      "why": "Il mesure directement le problème."
    }
  ],
  [
    {
      "id": "p4_l5_q1",
      "q": "Que compare l’enquête PISA ?",
      "options": [
        "Les acquis d’élèves de 15 ans",
        "Les salaires des ministres",
        "Le nombre d’universités seulement"
      ],
      "answer": 0,
      "why": "Elle porte sur les compétences."
    },
    {
      "id": "p4_l5_q2",
      "q": "Que désigne le PASEC ?",
      "options": [
        "Un programme d’évaluation en Afrique francophone",
        "Un diplôme du primaire",
        "Une université"
      ],
      "answer": 0,
      "why": "Il mesure les acquis des élèves."
    },
    {
      "id": "p4_l5_q3",
      "q": "Pourquoi tester une réforme ?",
      "options": [
        "Pour mesurer ses effets avant de l’étendre",
        "Pour éviter toute évaluation",
        "Pour copier sans changer"
      ],
      "answer": 0,
      "why": "L’essai limite les erreurs."
    }
  ]
];

const QUIZ_PILIER_5 = [
  [
    {
      "id": "p5_l1_q1",
      "q": "Comment l’OMS définit-elle la santé ?",
      "options": [
        "Un bien-être physique, mental et social",
        "La seule absence de maladie",
        "La possession d’un hôpital"
      ],
      "answer": 0,
      "why": "La définition dépasse la maladie."
    },
    {
      "id": "p5_l1_q2",
      "q": "Laquelle de ces actions est préventive ?",
      "options": [
        "La vaccination",
        "Une opération d’urgence",
        "La réparation d’une fracture"
      ],
      "answer": 0,
      "why": "Elle agit avant la maladie."
    },
    {
      "id": "p5_l1_q3",
      "q": "Quel programme vise la couverture maladie de toute la population ivoirienne ?",
      "options": [
        "La CMU",
        "Le CEPE",
        "L’ARTCI"
      ],
      "answer": 0,
      "why": "CMU signifie Couverture maladie universelle."
    }
  ],
  [
    {
      "id": "p5_l2_q1",
      "q": "Qu’est-ce qu’une cotisation sociale ?",
      "options": [
        "Un versement qui ouvre des droits à protection",
        "Une amende",
        "Un prêt bancaire"
      ],
      "answer": 0,
      "why": "Elle finance l’assurance."
    },
    {
      "id": "p5_l2_q2",
      "q": "Que désigne l’assistance sociale ?",
      "options": [
        "Une aide liée au besoin, souvent financée par l’impôt",
        "Un contrat commercial",
        "Un salaire"
      ],
      "answer": 0,
      "why": "Elle ne dépend pas d’abord des cotisations."
    },
    {
      "id": "p5_l2_q3",
      "q": "Qui relève notamment de la CNPS ?",
      "options": [
        "Les salariés du secteur privé",
        "Les seuls écoliers",
        "Les États étrangers"
      ],
      "answer": 0,
      "why": "La CNPS gère leur protection sociale."
    }
  ],
  [
    {
      "id": "p5_l3_q1",
      "q": "Quel est souvent le premier contact ?",
      "options": [
        "Le centre de santé",
        "La Cour des comptes",
        "Le ministère"
      ],
      "answer": 0,
      "why": "Il offre les soins de proximité."
    },
    {
      "id": "p5_l3_q2",
      "q": "Que signifie CHU ?",
      "options": [
        "Centre hospitalier universitaire",
        "Caisse d’habitat urbain",
        "Comité d’hygiène unique"
      ],
      "answer": 0,
      "why": "Il soigne et forme."
    },
    {
      "id": "p5_l3_q3",
      "q": "Quel organisme des Nations unies coordonne la santé ?",
      "options": [
        "L’OMS",
        "L’OMPI",
        "Le FMI"
      ],
      "answer": 0,
      "why": "C’est l’Organisation mondiale de la santé."
    }
  ],
  [
    {
      "id": "p5_l4_q1",
      "q": "Quelle maladie est transmise par des moustiques ?",
      "options": [
        "Le paludisme",
        "Le diabète",
        "L’hypertension"
      ],
      "answer": 0,
      "why": "Le parasite passe par la piqûre."
    },
    {
      "id": "p5_l4_q2",
      "q": "Quelle barrière est géographique ?",
      "options": [
        "La longue distance",
        "Le prix des soins",
        "La langue"
      ],
      "answer": 0,
      "why": "Elle concerne le trajet."
    },
    {
      "id": "p5_l4_q3",
      "q": "Comment suivre une priorité de santé maternelle ?",
      "options": [
        "La part des accouchements assistés",
        "Le nombre de routes bitumées seul",
        "Le cours du cacao"
      ],
      "answer": 0,
      "why": "L’indicateur est lié au service visé."
    }
  ],
  [
    {
      "id": "p5_l5_q1",
      "q": "Qu’est-ce que le paiement direct ?",
      "options": [
        "Le patient paie au moment des soins",
        "L’État paie tout",
        "Un assureur paie tout"
      ],
      "answer": 0,
      "why": "La dépense reste à la charge du ménage."
    },
    {
      "id": "p5_l5_q2",
      "q": "Comment est surtout financé un service national de santé ?",
      "options": [
        "Par l’impôt",
        "Par les seules amendes",
        "Par les droits d’auteur"
      ],
      "answer": 0,
      "why": "C’est le modèle britannique."
    },
    {
      "id": "p5_l5_q3",
      "q": "Pourquoi le travail informel complique-t-il l’assurance ?",
      "options": [
        "La collecte des cotisations est plus difficile",
        "Personne n’y tombe malade",
        "L’impôt disparaît"
      ],
      "answer": 0,
      "why": "Les revenus sont irréguliers et peu déclarés."
    }
  ]
];

const QUIZ_PILIER_6 = [
  [
    {
      "id": "p6_l1_q1",
      "q": "Que suppose l’égalité souveraine ?",
      "options": [
        "Chaque État a la même qualité juridique",
        "Tous ont la même richesse",
        "Tous ont la même armée"
      ],
      "answer": 0,
      "why": "L’égalité est juridique."
    },
    {
      "id": "p6_l1_q2",
      "q": "Depuis quand la Côte d’Ivoire est-elle indépendante ?",
      "options": [
        "1960",
        "1945",
        "1990"
      ],
      "answer": 0,
      "why": "L’indépendance date du 7 août 1960."
    },
    {
      "id": "p6_l1_q3",
      "q": "Que désigne la non-ingérence ?",
      "options": [
        "Ne pas intervenir dans les affaires intérieures d’un autre État",
        "Refuser tout commerce",
        "Fermer les ambassades"
      ],
      "answer": 0,
      "why": "Elle protège l’autonomie des États."
    }
  ],
  [
    {
      "id": "p6_l2_q1",
      "q": "Que signifie multilatéral ?",
      "options": [
        "Impliquant plusieurs États",
        "Limité à une personne",
        "Sans aucune règle"
      ],
      "answer": 0,
      "why": "Plusieurs parties négocient."
    },
    {
      "id": "p6_l2_q2",
      "q": "Que permet la ratification ?",
      "options": [
        "Confirmer l’engagement d’un État à un traité",
        "Annuler la Constitution",
        "Élire un ambassadeur"
      ],
      "answer": 0,
      "why": "Elle engage l’État."
    },
    {
      "id": "p6_l2_q3",
      "q": "Quel texte encadre les relations diplomatiques ?",
      "options": [
        "La Convention de Vienne de 1961",
        "L’Accord de Paris",
        "La Convention du patrimoine"
      ],
      "answer": 0,
      "why": "Elle fixe notamment les immunités."
    }
  ],
  [
    {
      "id": "p6_l3_q1",
      "q": "Qui assiste les ressortissants à l’étranger ?",
      "options": [
        "Le consulat",
        "La SODEFOR",
        "La Cour des comptes"
      ],
      "answer": 0,
      "why": "C’est une mission consulaire."
    },
    {
      "id": "p6_l3_q2",
      "q": "Combien le Conseil de sécurité a-t-il de membres permanents ?",
      "options": [
        "Cinq",
        "Dix",
        "Quinze"
      ],
      "answer": 0,
      "why": "Il compte aussi dix membres élus."
    },
    {
      "id": "p6_l3_q3",
      "q": "Quelle organisation régionale regroupe des États d’Afrique de l’Ouest ?",
      "options": [
        "La CEDEAO",
        "L’OTAN",
        "L’ASEAN"
      ],
      "answer": 0,
      "why": "La Côte d’Ivoire en est membre."
    }
  ],
  [
    {
      "id": "p6_l4_q1",
      "q": "Qu’est-ce qu’une médiation ?",
      "options": [
        "L’aide d’un tiers pour trouver un accord",
        "Une guerre",
        "Un impôt"
      ],
      "answer": 0,
      "why": "Le tiers facilite sans imposer."
    },
    {
      "id": "p6_l4_q2",
      "q": "Quelle cour juge les différends entre États ?",
      "options": [
        "La Cour internationale de Justice",
        "La Cour des comptes",
        "La CNPS"
      ],
      "answer": 0,
      "why": "Elle siège à La Haye."
    },
    {
      "id": "p6_l4_q3",
      "q": "Qu’est-ce que l’interdépendance ?",
      "options": [
        "Les choix d’un pays affectent les autres",
        "L’isolement total",
        "La perte du territoire"
      ],
      "answer": 0,
      "why": "Les économies et la sécurité sont liées."
    }
  ],
  [
    {
      "id": "p6_l5_q1",
      "q": "Que caractérise une union douanière ?",
      "options": [
        "Un tarif extérieur commun",
        "Un seul président",
        "La fin de tout impôt"
      ],
      "answer": 0,
      "why": "Elle traite les importations de façon commune."
    },
    {
      "id": "p6_l5_q2",
      "q": "Quelle monnaie utilise l’UEMOA ?",
      "options": [
        "Le franc CFA",
        "L’euro",
        "Le cedi"
      ],
      "answer": 0,
      "why": "Huit États la partagent."
    },
    {
      "id": "p6_l5_q3",
      "q": "Que vise la ZLECAf ?",
      "options": [
        "Un marché africain plus ouvert",
        "Une armée unique",
        "Une langue unique"
      ],
      "answer": 0,
      "why": "C’est une zone de libre-échange."
    }
  ]
];

const QUIZ_PILIER_7 = [
  [
    {
      "id": "p7_l1_q1",
      "q": "Que vise la défense ?",
      "options": [
        "Protéger contre les menaces armées",
        "Collecter les impôts",
        "Organiser les examens"
      ],
      "answer": 0,
      "why": "C’est sa mission principale."
    },
    {
      "id": "p7_l1_q2",
      "q": "Que place la sécurité humaine au centre ?",
      "options": [
        "La personne",
        "L’arme",
        "La frontière seule"
      ],
      "answer": 0,
      "why": "Elle élargit la notion de sécurité."
    },
    {
      "id": "p7_l1_q3",
      "q": "La sécurité peut-elle ignorer la loi ?",
      "options": [
        "Non, elle doit respecter le droit",
        "Oui, toujours",
        "Oui, la nuit"
      ],
      "answer": 0,
      "why": "L’État de droit s’applique."
    }
  ],
  [
    {
      "id": "p7_l2_q1",
      "q": "Que signifie proportionné ?",
      "options": [
        "Adapté à la gravité de la menace",
        "Le plus fort possible",
        "Sans limite de durée"
      ],
      "answer": 0,
      "why": "La force doit être mesurée."
    },
    {
      "id": "p7_l2_q2",
      "q": "Qu’est-ce que la prévention ?",
      "options": [
        "Agir avant la survenue du risque",
        "Punir sans preuve",
        "Attendre la crise"
      ],
      "answer": 0,
      "why": "Elle réduit les risques."
    },
    {
      "id": "p7_l2_q3",
      "q": "Qui peut contrôler la légalité d’un acte ?",
      "options": [
        "Un juge",
        "La seule personne qui agit",
        "Une rumeur"
      ],
      "answer": 0,
      "why": "Le recours au juge protège les droits."
    }
  ],
  [
    {
      "id": "p7_l3_q1",
      "q": "Qui assure surtout les secours ?",
      "options": [
        "La protection civile",
        "La banque centrale",
        "Le régulateur télécom"
      ],
      "answer": 0,
      "why": "C’est sa mission."
    },
    {
      "id": "p7_l3_q2",
      "q": "À quoi sert la coordination ?",
      "options": [
        "Éviter les doublons et les oublis",
        "Supprimer les responsabilités",
        "Cacher les règles"
      ],
      "answer": 0,
      "why": "Elle organise l’action commune."
    },
    {
      "id": "p7_l3_q3",
      "q": "Quel lien avec la population aide la sécurité ?",
      "options": [
        "La confiance",
        "La peur",
        "L’ignorance"
      ],
      "answer": 0,
      "why": "Elle facilite l’alerte et la prévention."
    }
  ],
  [
    {
      "id": "p7_l4_q1",
      "q": "Qu’est-ce qu’une menace transnationale ?",
      "options": [
        "Une menace qui traverse les frontières",
        "Une querelle de classe",
        "Un budget annuel"
      ],
      "answer": 0,
      "why": "Elle concerne plusieurs pays."
    },
    {
      "id": "p7_l4_q2",
      "q": "Où la piraterie inquiète-t-elle près de la Côte d’Ivoire ?",
      "options": [
        "Dans le golfe de Guinée",
        "En mer Baltique",
        "Dans l’Arctique"
      ],
      "answer": 0,
      "why": "C’est la façade maritime du pays."
    },
    {
      "id": "p7_l4_q3",
      "q": "Pourquoi protéger ses mots de passe ?",
      "options": [
        "Pour limiter la cybercriminalité",
        "Pour payer l’impôt",
        "Pour voter deux fois"
      ],
      "answer": 0,
      "why": "Le vol d’accès est un risque."
    }
  ],
  [
    {
      "id": "p7_l5_q1",
      "q": "Qu’est-ce que la défense collective ?",
      "options": [
        "Des alliés s’engagent à s’aider",
        "Chaque soldat agit seul",
        "Une assurance maladie"
      ],
      "answer": 0,
      "why": "L’engagement est mutuel."
    },
    {
      "id": "p7_l5_q2",
      "q": "Qui déploie les Casques bleus ?",
      "options": [
        "L’ONU",
        "L’OMS",
        "L’OHADA"
      ],
      "answer": 0,
      "why": "Ils servent au maintien de la paix."
    },
    {
      "id": "p7_l5_q3",
      "q": "Où se trouve l’Académie internationale de lutte contre le terrorisme ?",
      "options": [
        "À Jacqueville",
        "À Man",
        "À Odienné"
      ],
      "answer": 0,
      "why": "Elle est en Côte d’Ivoire."
    }
  ]
];

const QUIZ_PILIER_8 = [
  [
    {
      "id": "p8_l1_q1",
      "q": "Laquelle est une infrastructure de transport ?",
      "options": [
        "Un port",
        "Un diplôme",
        "Une cotisation"
      ],
      "answer": 0,
      "why": "Il permet de déplacer les marchandises."
    },
    {
      "id": "p8_l1_q2",
      "q": "Que désigne l’assainissement ?",
      "options": [
        "La gestion des eaux usées et des déchets",
        "La vente d’électricité",
        "Le vote du budget"
      ],
      "answer": 0,
      "why": "Il protège la santé et les milieux."
    },
    {
      "id": "p8_l1_q3",
      "q": "Quels ports relient la Côte d’Ivoire au commerce maritime ?",
      "options": [
        "Abidjan et San-Pédro",
        "Bouaké et Man",
        "Korhogo et Daloa"
      ],
      "answer": 0,
      "why": "Ces deux villes sont côtières."
    }
  ],
  [
    {
      "id": "p8_l2_q1",
      "q": "Qu’est-ce qu’un partenariat public-privé ?",
      "options": [
        "Un contrat entre une autorité publique et une entreprise",
        "Une élection",
        "Un impôt local"
      ],
      "answer": 0,
      "why": "Il répartit tâches et risques."
    },
    {
      "id": "p8_l2_q2",
      "q": "Que comprend le coût sur la durée de vie ?",
      "options": [
        "La construction, l’exploitation et l’entretien",
        "La construction seule",
        "La publicité seule"
      ],
      "answer": 0,
      "why": "Il regarde toute la durée."
    },
    {
      "id": "p8_l2_q3",
      "q": "Que produit une centrale hydroélectrique ?",
      "options": [
        "De l’électricité avec la force de l’eau",
        "De l’eau potable avec le soleil",
        "Du gaz avec le vent"
      ],
      "answer": 0,
      "why": "L’eau fait tourner des turbines."
    }
  ],
  [
    {
      "id": "p8_l3_q1",
      "q": "Que fait un régulateur ?",
      "options": [
        "Il contrôle le respect des règles",
        "Il construit seul tous les ouvrages",
        "Il vote la Constitution"
      ],
      "answer": 0,
      "why": "Il surveille le secteur."
    },
    {
      "id": "p8_l3_q2",
      "q": "Quelle entreprise exploite le service d’eau potable en Côte d’Ivoire ?",
      "options": [
        "La SODECI",
        "La SODEFOR",
        "La CNPS"
      ],
      "answer": 0,
      "why": "La SODEFOR gère les forêts."
    },
    {
      "id": "p8_l3_q3",
      "q": "Pourquoi écouter les usagers ?",
      "options": [
        "Ils repèrent les défaillances du service",
        "Ils remplacent tous les ingénieurs",
        "Ils fixent seuls les lois"
      ],
      "answer": 0,
      "why": "Leurs signalements sont utiles."
    }
  ],
  [
    {
      "id": "p8_l4_q1",
      "q": "Qu’est-ce que la fiabilité ?",
      "options": [
        "La capacité à fonctionner régulièrement",
        "La couleur d’un ouvrage",
        "Le nombre de discours"
      ],
      "answer": 0,
      "why": "Un service fiable subit peu de pannes."
    },
    {
      "id": "p8_l4_q2",
      "q": "Quel défaut abîme une route à la saison des pluies ?",
      "options": [
        "Un mauvais drainage",
        "Un bon entretien",
        "Un contrôle régulier"
      ],
      "answer": 0,
      "why": "L’eau stagnante dégrade la chaussée."
    },
    {
      "id": "p8_l4_q3",
      "q": "Que fait-on avant un grand chantier ?",
      "options": [
        "Évaluer son impact",
        "Supprimer les études",
        "Cacher le tracé"
      ],
      "answer": 0,
      "why": "On prévoit et réduit les dommages."
    }
  ],
  [
    {
      "id": "p8_l5_q1",
      "q": "Quelle source est renouvelable ?",
      "options": [
        "Le solaire",
        "Le charbon",
        "Le pétrole"
      ],
      "answer": 0,
      "why": "Le rayonnement se renouvelle."
    },
    {
      "id": "p8_l5_q2",
      "q": "Quelle est une limite du solaire ?",
      "options": [
        "La production varie et cesse la nuit",
        "Le soleil s’épuise chaque mois",
        "Il exige du charbon le jour"
      ],
      "answer": 0,
      "why": "Il faut stockage ou complément."
    },
    {
      "id": "p8_l5_q3",
      "q": "Sur quel fleuve se trouve le barrage de Soubré ?",
      "options": [
        "Le Sassandra",
        "Le Niger",
        "La Volta"
      ],
      "answer": 0,
      "why": "L’ouvrage est sur le Sassandra."
    }
  ]
];

const QUIZ_PILIER_9 = [
  [
    {
      "id": "p9_l1_q1",
      "q": "Qu’est-ce qu’un logiciel ?",
      "options": [
        "Un programme qui fait exécuter des tâches",
        "Un câble",
        "Un écran"
      ],
      "answer": 0,
      "why": "Le matériel est la partie physique."
    },
    {
      "id": "p9_l1_q2",
      "q": "Laquelle est une donnée personnelle ?",
      "options": [
        "Un numéro de téléphone identifiant quelqu’un",
        "La hauteur d’une montagne",
        "La date d’une éclipse"
      ],
      "answer": 0,
      "why": "Elle permet d’identifier une personne."
    },
    {
      "id": "p9_l1_q3",
      "q": "De quelle année date la loi ivoirienne sur la protection des données ?",
      "options": [
        "2013",
        "1960",
        "2025"
      ],
      "answer": 0,
      "why": "La loi encadre leur traitement."
    }
  ],
  [
    {
      "id": "p9_l2_q1",
      "q": "Que protège la confidentialité ?",
      "options": [
        "L’accès réservé aux personnes autorisées",
        "La vitesse seule",
        "La couleur de l’écran"
      ],
      "answer": 0,
      "why": "Elle limite qui peut lire."
    },
    {
      "id": "p9_l2_q2",
      "q": "Que signifie interopérabilité ?",
      "options": [
        "Des systèmes capables d’échanger",
        "Un appareil éteint",
        "Un mot de passe public"
      ],
      "answer": 0,
      "why": "Les systèmes fonctionnent ensemble."
    },
    {
      "id": "p9_l2_q3",
      "q": "Que renforce l’authentification à deux facteurs ?",
      "options": [
        "La sécurité du compte",
        "Le partage du code",
        "La taille du fichier"
      ],
      "answer": 0,
      "why": "Une seconde preuve est demandée."
    }
  ],
  [
    {
      "id": "p9_l3_q1",
      "q": "Quel organisme régule les télécommunications en Côte d’Ivoire ?",
      "options": [
        "L’ARTCI",
        "La CNPS",
        "La SODECI"
      ],
      "answer": 0,
      "why": "L’ARTCI est le régulateur."
    },
    {
      "id": "p9_l3_q2",
      "q": "Qui fournit les réseaux mobiles ?",
      "options": [
        "Les opérateurs",
        "Les tribunaux",
        "Les musées"
      ],
      "answer": 0,
      "why": "Ils exploitent les réseaux."
    },
    {
      "id": "p9_l3_q3",
      "q": "Quel rôle a l’université ?",
      "options": [
        "Former et faire de la recherche",
        "Arrêter les fraudeurs",
        "Fixer les impôts"
      ],
      "answer": 0,
      "why": "Elle développe les compétences."
    }
  ],
  [
    {
      "id": "p9_l4_q1",
      "q": "Qu’est-ce que l’hameçonnage ?",
      "options": [
        "Un piège pour voler des informations",
        "Une sauvegarde",
        "Une mise à jour officielle"
      ],
      "answer": 0,
      "why": "Il imite un interlocuteur de confiance."
    },
    {
      "id": "p9_l4_q2",
      "q": "Que faire si l’on vous demande votre code secret ?",
      "options": [
        "Le garder et signaler la demande",
        "L’envoyer vite",
        "Le publier"
      ],
      "answer": 0,
      "why": "Un code ne se partage pas."
    },
    {
      "id": "p9_l4_q3",
      "q": "Qu’est-ce que la fracture numérique ?",
      "options": [
        "Des inégalités d’accès et d’usage",
        "Un écran cassé",
        "Une panne unique"
      ],
      "answer": 0,
      "why": "Elle touche des personnes et des territoires."
    }
  ],
  [
    {
      "id": "p9_l5_q1",
      "q": "Qu’est-ce qu’un biais d’un système d’IA ?",
      "options": [
        "Une erreur systématique défavorisant certains cas",
        "Une prise électrique",
        "Un abonnement"
      ],
      "answer": 0,
      "why": "Les données peuvent l’introduire."
    },
    {
      "id": "p9_l5_q2",
      "q": "Que garder lors d’une numérisation ?",
      "options": [
        "Une solution pour les personnes non connectées",
        "Aucun recours",
        "Des règles secrètes"
      ],
      "answer": 0,
      "why": "Personne ne doit être exclu."
    },
    {
      "id": "p9_l5_q3",
      "q": "Quel pays est cité pour son administration électronique ?",
      "options": [
        "L’Estonie",
        "L’Antarctique",
        "Le Vatican"
      ],
      "answer": 0,
      "why": "C’est un exemple souvent étudié."
    }
  ]
];

const QUIZ_PILIER_10 = [
  [
    {
      "id": "p10_l1_q1",
      "q": "Qu’est-ce que la biodiversité ?",
      "options": [
        "La diversité du vivant",
        "La quantité de pétrole",
        "Le nombre de routes"
      ],
      "answer": 0,
      "why": "Elle couvre espèces, gènes et milieux."
    },
    {
      "id": "p10_l1_q2",
      "q": "Laquelle est non renouvelable à l’échelle humaine ?",
      "options": [
        "Le pétrole",
        "Le rayonnement solaire",
        "Le vent"
      ],
      "answer": 0,
      "why": "Sa formation prend des millions d’années."
    },
    {
      "id": "p10_l1_q3",
      "q": "Que vise le développement durable ?",
      "options": [
        "Concilier besoins présents et futurs",
        "Épuiser vite les ressources",
        "Interdire toute activité"
      ],
      "answer": 0,
      "why": "Il pense aux générations suivantes."
    }
  ],
  [
    {
      "id": "p10_l2_q1",
      "q": "Que signifie pollueur-payeur ?",
      "options": [
        "L’auteur de la pollution en supporte le coût",
        "Chacun peut polluer gratuitement",
        "La victime paie seule"
      ],
      "answer": 0,
      "why": "La responsabilité suit le dommage."
    },
    {
      "id": "p10_l2_q2",
      "q": "Quand faire une étude d’impact ?",
      "options": [
        "Avant le projet",
        "Après sa disparition",
        "Jamais"
      ],
      "answer": 0,
      "why": "Elle éclaire la décision."
    },
    {
      "id": "p10_l2_q3",
      "q": "Qu’est-ce que la prévention ?",
      "options": [
        "Agir pour éviter le dommage",
        "Nier le risque",
        "Attendre la pollution"
      ],
      "answer": 0,
      "why": "Elle intervient en amont."
    }
  ],
  [
    {
      "id": "p10_l3_q1",
      "q": "Quel organisme ivoirien gère les forêts classées ?",
      "options": [
        "La SODEFOR",
        "La SODECI",
        "L’ARTCI"
      ],
      "answer": 0,
      "why": "C’est sa mission."
    },
    {
      "id": "p10_l3_q2",
      "q": "Que peuvent apporter les riverains ?",
      "options": [
        "La connaissance et l’alerte locales",
        "Le vote de toutes les lois",
        "La fin des contrôles"
      ],
      "answer": 0,
      "why": "Ils observent le terrain."
    },
    {
      "id": "p10_l3_q3",
      "q": "Que produit le GIEC ?",
      "options": [
        "Des évaluations scientifiques sur le climat",
        "Des passeports",
        "Des budgets communaux"
      ],
      "answer": 0,
      "why": "Il synthétise les connaissances."
    }
  ],
  [
    {
      "id": "p10_l4_q1",
      "q": "Qu’est-ce que la déforestation ?",
      "options": [
        "La perte durable de surfaces forestières",
        "La plantation d’arbres",
        "La pêche"
      ],
      "answer": 0,
      "why": "La forêt recule."
    },
    {
      "id": "p10_l4_q2",
      "q": "Quel risque pose l’orpaillage illégal ?",
      "options": [
        "La pollution des eaux et des sols",
        "La protection des rivières",
        "L’augmentation des forêts"
      ],
      "answer": 0,
      "why": "Il dégrade les milieux."
    },
    {
      "id": "p10_l4_q3",
      "q": "Qu’est-ce que l’érosion côtière ?",
      "options": [
        "Le recul du littoral",
        "La hausse des salaires",
        "La formation d’une université"
      ],
      "answer": 0,
      "why": "La mer et les activités modifient la côte."
    }
  ],
  [
    {
      "id": "p10_l5_q1",
      "q": "Que signifie atténuer le changement climatique ?",
      "options": [
        "Réduire les gaz à effet de serre",
        "Ignorer les émissions",
        "Déplacer les frontières"
      ],
      "answer": 0,
      "why": "On agit sur les causes."
    },
    {
      "id": "p10_l5_q2",
      "q": "De quelle année date l’Accord de Paris ?",
      "options": [
        "2015",
        "1960",
        "1989"
      ],
      "answer": 0,
      "why": "Il vise à limiter le réchauffement."
    },
    {
      "id": "p10_l5_q3",
      "q": "Qu’est-ce que l’agroforesterie ?",
      "options": [
        "Associer arbres et cultures",
        "Supprimer tous les arbres",
        "Extraire de l’or"
      ],
      "answer": 0,
      "why": "Elle combine production et couvert."
    }
  ]
];

const QUIZ_PILIER_11 = [
  [
    {
      "id": "p11_l1_q1",
      "q": "Qu’est-ce qui relève du patrimoine immatériel ?",
      "options": [
        "Un savoir-faire transmis",
        "Un pont",
        "Un bâtiment"
      ],
      "answer": 0,
      "why": "Il n’est pas un objet physique."
    },
    {
      "id": "p11_l1_q2",
      "q": "Qu’appelle-t-on diversité culturelle ?",
      "options": [
        "La pluralité des expressions et modes de vie",
        "Une langue imposée",
        "La fin des traditions"
      ],
      "answer": 0,
      "why": "Plusieurs cultures coexistent."
    },
    {
      "id": "p11_l1_q3",
      "q": "La culture peut-elle évoluer ?",
      "options": [
        "Oui, elle se transmet et change",
        "Non, jamais",
        "Seulement par la loi"
      ],
      "answer": 0,
      "why": "Elle est vivante."
    }
  ],
  [
    {
      "id": "p11_l2_q1",
      "q": "Que fait l’historien ?",
      "options": [
        "Il confronte les sources",
        "Il accepte toute rumeur",
        "Il efface les archives"
      ],
      "answer": 0,
      "why": "La critique des sources est essentielle."
    },
    {
      "id": "p11_l2_q2",
      "q": "Qu’est-ce qu’une archive ?",
      "options": [
        "Un document conservé comme source",
        "Une prévision",
        "Un impôt"
      ],
      "answer": 0,
      "why": "Elle témoigne d’une activité passée."
    },
    {
      "id": "p11_l2_q3",
      "q": "Pourquoi recueillir un témoignage ?",
      "options": [
        "Pour conserver une expérience vécue",
        "Pour remplacer toute vérification",
        "Pour interdire le débat"
      ],
      "answer": 0,
      "why": "Il est une source à recouper."
    }
  ],
  [
    {
      "id": "p11_l3_q1",
      "q": "Où se trouve le Musée des civilisations de Côte d’Ivoire ?",
      "options": [
        "À Abidjan",
        "À Man",
        "À Bondoukou"
      ],
      "answer": 0,
      "why": "Il est dans la capitale économique."
    },
    {
      "id": "p11_l3_q2",
      "q": "Quel organisme international protège le patrimoine culturel ?",
      "options": [
        "L’UNESCO",
        "L’OMS",
        "Le FMI"
      ],
      "answer": 0,
      "why": "La culture relève de son mandat."
    },
    {
      "id": "p11_l3_q3",
      "q": "Pourquoi associer les détenteurs d’un savoir ?",
      "options": [
        "Ils en connaissent le sens et l’usage",
        "Pour les exclure ensuite",
        "Pour vendre sans accord"
      ],
      "answer": 0,
      "why": "Leur participation est essentielle."
    }
  ],
  [
    {
      "id": "p11_l4_q1",
      "q": "À quoi sert un inventaire ?",
      "options": [
        "Identifier et décrire ce qui doit être suivi",
        "Détruire les objets",
        "Cacher les sites"
      ],
      "answer": 0,
      "why": "Il aide à fixer des priorités."
    },
    {
      "id": "p11_l4_q2",
      "q": "Comment une langue reste-t-elle vivante ?",
      "options": [
        "En étant parlée et transmise",
        "En étant seulement enfermée",
        "En interdisant son usage"
      ],
      "answer": 0,
      "why": "La transmission est centrale."
    },
    {
      "id": "p11_l4_q3",
      "q": "Quelle pression peut menacer un bâtiment ancien ?",
      "options": [
        "Une urbanisation non encadrée",
        "Un entretien régulier",
        "Un inventaire"
      ],
      "answer": 0,
      "why": "Elle peut conduire à la démolition."
    }
  ],
  [
    {
      "id": "p11_l5_q1",
      "q": "Que protège le droit d’auteur ?",
      "options": [
        "Les œuvres originales",
        "Toutes les idées seules",
        "Les ressources minières"
      ],
      "answer": 0,
      "why": "Il porte sur l’expression créée."
    },
    {
      "id": "p11_l5_q2",
      "q": "Quelle ville ivoirienne est inscrite au patrimoine mondial ?",
      "options": [
        "Grand-Bassam",
        "Daloa",
        "San-Pédro"
      ],
      "answer": 0,
      "why": "Sa ville historique est inscrite."
    },
    {
      "id": "p11_l5_q3",
      "q": "Qu’est-ce qu’un tourisme responsable ?",
      "options": [
        "Respectueux des lieux et des habitants",
        "Sans aucune limite",
        "Destructeur de sites"
      ],
      "answer": 0,
      "why": "Il préserve ce qu’il visite."
    }
  ]
];

const QUIZ_PILIER_12 = [
  [
    {
      "id": "p12_l1_q1",
      "q": "Qu’est-ce qu’un projet entrepreneurial doit d’abord viser ?",
      "options": [
        "Un besoin réel",
        "Un logo",
        "Un grand bureau"
      ],
      "answer": 0,
      "why": "Sans besoin, pas de clients."
    },
    {
      "id": "p12_l1_q2",
      "q": "Que signifie prendre un risque ?",
      "options": [
        "Agir sans certitude sur le résultat",
        "Être sûr de gagner",
        "Ne rien investir de son temps"
      ],
      "answer": 0,
      "why": "Le résultat peut différer des attentes."
    },
    {
      "id": "p12_l1_q3",
      "q": "Qu’est-ce que l’économie informelle ?",
      "options": [
        "Des activités peu ou pas enregistrées",
        "Les seules grandes banques",
        "Le budget de l’État"
      ],
      "answer": 0,
      "why": "Elles échappent en partie aux cadres officiels."
    }
  ],
  [
    {
      "id": "p12_l2_q1",
      "q": "Qu’est-ce que la trésorerie ?",
      "options": [
        "L’argent disponible",
        "Le nombre de clients",
        "La marque"
      ],
      "answer": 0,
      "why": "Elle permet de payer à temps."
    },
    {
      "id": "p12_l2_q2",
      "q": "Vente 10 000, coûts 7 000 : quel bénéfice ?",
      "options": [
        "3 000",
        "17 000",
        "7 000"
      ],
      "answer": 0,
      "why": "10 000 moins 7 000."
    },
    {
      "id": "p12_l2_q3",
      "q": "À quoi sert une étude de marché ?",
      "options": [
        "Comprendre clients et concurrents",
        "Éviter tout client",
        "Garantir le succès"
      ],
      "answer": 0,
      "why": "Elle réduit l’incertitude."
    }
  ],
  [
    {
      "id": "p12_l3_q1",
      "q": "Que facilite le CEPICI ?",
      "options": [
        "La création d’entreprises",
        "Les jugements pénaux",
        "Les examens scolaires"
      ],
      "answer": 0,
      "why": "Il promeut aussi l’investissement."
    },
    {
      "id": "p12_l3_q2",
      "q": "Que fait un incubateur ?",
      "options": [
        "Il accompagne de jeunes projets",
        "Il vote les lois",
        "Il garantit les profits"
      ],
      "answer": 0,
      "why": "Il apporte conseil et réseau."
    },
    {
      "id": "p12_l3_q3",
      "q": "Qu’est-ce que la microfinance ?",
      "options": [
        "Des services financiers pour des publics peu servis par les banques",
        "Un impôt",
        "Un brevet"
      ],
      "answer": 0,
      "why": "Elle finance notamment de petites activités."
    }
  ],
  [
    {
      "id": "p12_l4_q1",
      "q": "Pourquoi tenir des comptes ?",
      "options": [
        "Pour suivre entrées et sorties d’argent",
        "Pour supprimer les coûts",
        "Pour éviter les clients"
      ],
      "answer": 0,
      "why": "Ils éclairent les décisions."
    },
    {
      "id": "p12_l4_q2",
      "q": "Qu’est-ce qu’un acompte ?",
      "options": [
        "Un paiement partiel avant la livraison",
        "Un impôt final",
        "Une amende"
      ],
      "answer": 0,
      "why": "Il aide à financer la commande."
    },
    {
      "id": "p12_l4_q3",
      "q": "Qu’est-ce que la concurrence ?",
      "options": [
        "D’autres offres pour le même besoin",
        "Une absence de marché",
        "Un prêt"
      ],
      "answer": 0,
      "why": "Le client peut choisir."
    }
  ],
  [
    {
      "id": "p12_l5_q1",
      "q": "Qu’est-ce qu’une innovation de procédé ?",
      "options": [
        "Une meilleure façon de produire",
        "Un changement de nom seul",
        "Un impôt nouveau"
      ],
      "answer": 0,
      "why": "Elle porte sur la méthode."
    },
    {
      "id": "p12_l5_q2",
      "q": "Que protège un brevet ?",
      "options": [
        "Une invention technique",
        "Une simple envie",
        "Une rivière"
      ],
      "answer": 0,
      "why": "Il donne des droits pour une durée limitée."
    },
    {
      "id": "p12_l5_q3",
      "q": "Quel organisme international traite de propriété intellectuelle ?",
      "options": [
        "L’OMPI",
        "L’OMS",
        "L’UIT"
      ],
      "answer": 0,
      "why": "C’est l’organisation spécialisée."
    }
  ]
];

function buildQuizQuestions(pilier, point) {
  const nomPilier = PILIERS[pilier - 1] || `Pilier ${pilier}`;
  const baseKey = `p${pilier}`;
  const banque = { 1: QUIZ_PILIER_1, 2: QUIZ_PILIER_2, 3: QUIZ_PILIER_3, 4: QUIZ_PILIER_4, 5: QUIZ_PILIER_5, 6: QUIZ_PILIER_6, 7: QUIZ_PILIER_7, 8: QUIZ_PILIER_8, 9: QUIZ_PILIER_9, 10: QUIZ_PILIER_10, 11: QUIZ_PILIER_11, 12: QUIZ_PILIER_12 }[pilier];
  if (banque) {
    return point ? banque[point - 1] : banque.map((lecon) => lecon[0]);
  }
  if (point) {
    const titrePoint = POINTS_TITRES[point - 1] || `Leçon ${point}`;
    return [
      {
        id: `${baseKey}_pt${point}_q1`,
        q: `Quel est l'enjeu central de « ${titrePoint} » dans ${nomPilier} ?`,
        options: [
          "Structurer l'action collective et les règles de décision",
          "Supprimer tout contrôle et toute traçabilité",
          "Réduire l'analyse à un slogan sans preuve"
        ],
        answer: 0
      },
      {
        id: `${baseKey}_pt${point}_q2`,
        q: `Quelle méthode renforce la fiabilité de ${nomPilier} ?`,
        options: [
          "L'arbitrage au cas par cas sans critères",
          "La combinaison de normes, de financement et d'évaluation",
          "L'isolement complet des acteurs concernés"
        ],
        answer: 1
      },
      {
        id: `${baseKey}_pt${point}_q3`,
        q: `Comment mesurer l'efficacité d'une réforme sur ce point ?`,
        options: [
          "Par des indicateurs vérifiables dans la durée",
          "Uniquement par l'annonce initiale",
          "Par l'absence de retour du terrain"
        ],
        answer: 0
      }
    ];
  }

  return [1, 2, 3].map((pt) => ({
    id: `${baseKey}_synth_q${pt}`,
    q: `Synthèse ${nomPilier} — point ${pt} (${POINTS_TITRES[pt - 1]}) : quel principe domine ?`,
    options: [
      "Cohérence institutionnelle et redevabilité",
      "Improvisation budgétaire permanente",
      "Opacité des procédures"
    ],
    answer: 0
  }));
}

function renderQuiz(containerId, pilier, point = null) {
  const host = document.getElementById(containerId);
  if (!host) return;
  const questions = buildQuizQuestions(pilier, point);
  const state = getState();
  const scopeKey = point ? `p${pilier}_pt${point}` : `p${pilier}_all`;
  const saved = state.quizScores[scopeKey];

  host.innerHTML = `
    <h2 class="title-frame-gold">Quiz d'évaluation</h2>
    <form id="quizForm_${scopeKey}">
      ${questions.map((item, idx) => `
        <div class="quiz-q">
          <p><strong>${idx + 1}. ${item.q}</strong></p>
          ${shuffle(item.options.map((opt, oIdx) => [opt, oIdx])).map(([opt, oIdx]) => `
            <label>
              <input type="radio" name="${item.id}" value="${oIdx}" required>
              ${opt}
            </label>
          `).join("")}
        </div>
      `).join("")}
      <button type="submit" class="btn btn-gold">Valider le quiz</button>
      <p id="quizResult_${scopeKey}" style="margin-top:12px">
        ${saved ? `<span class="feedback-ok">Dernier score enregistré : ${saved.score}/${saved.total}</span>` : ""}
      </p>
    </form>
  `;

  document.getElementById(`quizForm_${scopeKey}`).addEventListener("submit", (e) => {
    e.preventDefault();
    let score = 0;
    questions.forEach((item) => {
      const chosen = Number(new FormData(e.target).get(item.id));
      if (chosen === item.answer) score += 1;
    });
    const nextState = getState();
    nextState.quizScores[scopeKey] = { score, total: questions.length };
    const passed = score >= Math.ceil((questions.length * 2) / 3);
    if (point && passed) nextState.completed[`p${pilier}_pt${point}`] = true;
    saveState(nextState);
    questions.forEach((item) => {
      if (!item.why) return;
      const bloc = e.target.querySelector(`input[name="${item.id}"]`).closest(".quiz-q");
      let note = bloc.querySelector(".why");
      if (!note) {
        note = document.createElement("p");
        note.className = "why";
        bloc.appendChild(note);
      }
      const ok = Number(new FormData(e.target).get(item.id)) === item.answer;
      note.textContent = `${ok ? "Juste." : `Réponse attendue : ${item.options[item.answer]}.`} ${item.why}`;
    });
    updateDrawerStats();
    document.getElementById(`quizResult_${scopeKey}`).innerHTML =
      `<span class="${passed ? "feedback-ok" : "feedback-err"}">Score : ${score}/${questions.length}. ${passed ? "Quiz réussi." : "Relisez la leçon puis réessayez."}</span>`;
  });
}

function updateDrawerStats() {
  const el = document.getElementById("drawerStats");
  if (!el) return;
  const state = getState();
  const scores = Object.values(state.quizScores || {});
  const totalQ = scores.reduce((acc, s) => acc + s.total, 0);
  const totalS = scores.reduce((acc, s) => acc + s.score, 0);
  const doneCount = Object.keys(state.completed || {}).length;
  el.textContent = `Leçons validées : ${doneCount}/60 · Quiz : ${totalS}/${totalQ} pts`;
}

function initDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("drawer");
  const openBtn = document.getElementById("openDrawer");
  const closeBtn = document.getElementById("closeDrawer");
  if (!backdrop || !drawer || !openBtn) return;

  const nav = document.getElementById("drawerNav");
  if (nav) {
    nav.innerHTML =
      `<a href="index.html">Accueil</a><a href="piliers.html">Les 12 piliers</a>` +
      PILIERS.map((name, i) =>
        `<a href="pilier.html?pilier=${i + 1}">${pad2(i + 1)}. ${name}</a>`
      ).join("");
  }

  const toggle = (open) => {
    backdrop.classList.toggle("open", open);
    drawer.classList.toggle("open", open);
  };

  openBtn.addEventListener("click", () => toggle(true));
  closeBtn?.addEventListener("click", () => toggle(false));
  backdrop.addEventListener("click", () => toggle(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
  });
  updateDrawerStats();
}

document.addEventListener("DOMContentLoaded", initDrawer);
