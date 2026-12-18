import type { SwissLocale } from "./i18n-strings";
import type { AgreementItemKey, SharedGoalKey } from "./results/round-1";

export type ResultsCopy = {
  eyebrow: string;
  title: string;
  readPaper: string;
  commonGround: {
    title: string;
    summary: string;
    chartTitle: string;
    items: Record<AgreementItemKey, string>;
  };
  sharedGoals: {
    title: string;
    summary: string;
    chartTitle: string;
    chartNote: string;
    goals: Record<SharedGoalKey, { goal: string; a: string; b: string }>;
  };
  caveat: string;
  round2: string;
  contact: string;
  source: string;
  showData: string;
  table: { answer: string; share: string; group: string };
};

const en: ResultsCopy = {
  eyebrow: "Round 1 results · 23 July to 23 October 2026",
  title: "What 1,314 people in Switzerland want from their own AI",
  readPaper: "Read the paper",
  commonGround: {
    title: "Common ground on Swiss control and careful defaults",
    summary:
      "On nine of 31 questions, the same answer leads among daily and less frequent AI users, in every age group and in every language.",
    chartTitle: "The same answer leads in every group",
    items: {
      swissGovernance: "Govern it by Swiss public-interest principles",
      keepBuilding:
        "Keep building Swiss AI, even if a foreign one performs better",
      toolNotCompanion: "AI as a tool, not a companion",
      cantonAnswers: "Answers tailored to my canton",
      memoryOptIn: "Remember conversations only if I opt in",
    },
  },
  sharedGoals: {
    title: "A shared goal, split on how to reach it",
    summary:
      "On several open questions, most people want the same outcome but choose different ways to get there. These splits look the same in every age, language and AI-use group.",
    chartTitle: "Support for the goal, split by how to reach it",
    chartNote:
      "The second share is the combined share minus the first, rounded.",
    goals: {
      humanInLoans: {
        goal: "A person involved in loan decisions",
        a: "AI recommends, a person decides",
        b: "People only",
      },
      dataLocal: {
        goal: "Conversation data kept local",
        a: "On my own device",
        b: "On Swiss infrastructure",
      },
      noFunderInfluence: {
        goal: "Private funders kept out of the rules",
        a: "Public institutions keep all decisions",
        b: "Early access, but no say on the rules",
      },
      citizensFinalSay: {
        goal: "Citizens involved in setting the rules",
        a: "A council of citizens, experts and officials",
        b: "Citizens and stakeholders",
      },
    },
  },
  caveat:
    "The sample leans heavily towards daily AI users: 70% of participants, against about 17% of Swiss internet users. People aged 65 and over are under-represented. Results are weighted by age and region, but not by AI use.",
  round2:
    "Ahead of the AI Summit 2027 in Geneva, a second round is being prepared to reach the people who use AI the least. If you can help us reach people we missed, such as your parents, neighbours or local association, or if you have comments on the paper, write to us.",
  contact: "Write to hello@publicai.ch",
  source: "Source: Duys et al. (2026), AI That Belongs to Us",
  showData: "Show the data",
  table: {
    answer: "Answer",
    share: "Share",
    group: "Group",
  },
};

const de: ResultsCopy = {
  eyebrow: "Ergebnisse Runde 1 · 23. Juli bis 23. Oktober 2026",
  title: "Was 1314 Menschen in der Schweiz von ihrer eigenen KI erwarten",
  readPaper: "Paper lesen",
  commonGround: {
    title:
      "Einigkeit bei Schweizer Kontrolle und vorsichtigen Grundeinstellungen",
    summary:
      "Bei neun von 31 Fragen führt dieselbe Antwort bei täglichen und selteneren KI-Nutzenden, in jeder Altersgruppe und in jeder Sprache.",
    chartTitle: "In jeder Gruppe führt dieselbe Antwort",
    items: {
      swissGovernance: "Nach Schweizer Grundsätzen des Gemeinwohls steuern",
      keepBuilding:
        "Schweizer KI weiterentwickeln, auch wenn eine ausländische besser ist",
      toolNotCompanion: "KI als Werkzeug, nicht als Begleiter",
      cantonAnswers: "Antworten passend zu meinem Kanton",
      memoryOptIn: "Gespräche nur mit meiner Zustimmung speichern",
    },
  },
  sharedGoals: {
    title: "Ein gemeinsames Ziel, aber verschiedene Wege dorthin",
    summary:
      "Bei mehreren offenen Fragen wollen die meisten dasselbe Ergebnis, wählen aber verschiedene Wege dorthin. Diese Aufteilung sieht in jeder Alters-, Sprach- und KI-Nutzungsgruppe gleich aus.",
    chartTitle: "Zustimmung zum Ziel, aufgeteilt nach Weg",
    chartNote:
      "Der zweite Anteil ist der Gesamtanteil minus der erste, gerundet.",
    goals: {
      humanInLoans: {
        goal: "Ein Mensch entscheidet bei Krediten mit",
        a: "KI empfiehlt, ein Mensch entscheidet",
        b: "Nur Menschen",
      },
      dataLocal: {
        goal: "Gesprächsdaten bleiben lokal",
        a: "Auf meinem eigenen Gerät",
        b: "Auf Schweizer Infrastruktur",
      },
      noFunderInfluence: {
        goal: "Private Geldgeber ohne Einfluss auf die Regeln",
        a: "Öffentliche Institutionen behalten alle Entscheide",
        b: "Früher Zugang, aber kein Einfluss auf die Regeln",
      },
      citizensFinalSay: {
        goal: "Bürgerinnen und Bürger bestimmen die Regeln mit",
        a: "Ein Rat aus Bevölkerung, Fachleuten und Behörden",
        b: "Bevölkerung und Interessengruppen",
      },
    },
  },
  caveat:
    "Die Stichprobe ist stark auf tägliche KI-Nutzende ausgerichtet: 70% der Teilnehmenden, gegenüber rund 17% der Schweizer Internetnutzenden. Menschen ab 65 Jahren sind untervertreten. Die Ergebnisse sind nach Alter und Region gewichtet, nicht aber nach KI-Nutzung.",
  round2:
    "Im Hinblick auf den AI Summit 2027 in Genf wird eine zweite Runde vorbereitet, die vor allem jene erreichen soll, die KI am wenigsten nutzen. Wenn Sie uns helfen können, Menschen zu erreichen, die wir bisher verpasst haben, etwa Ihre Eltern, Nachbarn oder Ihren Verein, oder wenn Sie Kommentare zum Paper haben, schreiben Sie uns.",
  contact: "An hello@publicai.ch schreiben",
  source: "Quelle: Duys et al. (2026), AI That Belongs to Us",
  showData: "Daten anzeigen",
  table: {
    answer: "Antwort",
    share: "Anteil",
    group: "Gruppe",
  },
};

const fr: ResultsCopy = {
  eyebrow: "Résultats du premier tour · 23 juillet au 23 octobre 2026",
  title: "Ce que 1314 personnes en Suisse attendent de leur propre IA",
  readPaper: "Lire l’article",
  commonGround: {
    title: "Un terrain d’entente sur le contrôle suisse et la prudence",
    summary:
      "Sur neuf des 31 questions, la même réponse arrive en tête chez les personnes qui utilisent l’IA chaque jour ou moins souvent, dans chaque tranche d’âge et dans chaque langue.",
    chartTitle: "La même réponse arrive en tête dans chaque groupe",
    items: {
      swissGovernance:
        "La gouverner selon des principes suisses d’intérêt public",
      keepBuilding:
        "Continuer l’IA suisse, même si une IA étrangère est plus performante",
      toolNotCompanion: "L’IA comme outil, pas comme compagnon",
      cantonAnswers: "Des réponses adaptées à mon canton",
      memoryOptIn: "Ne mémoriser les conversations qu’avec mon accord",
    },
  },
  sharedGoals: {
    title: "Un objectif commun, des avis partagés sur le chemin",
    summary:
      "Sur plusieurs questions ouvertes, la plupart des gens veulent le même résultat, mais choisissent des chemins différents pour y parvenir. Cette répartition est la même dans chaque groupe d’âge, de langue et d’usage de l’IA.",
    chartTitle: "Soutien à l’objectif, réparti selon le chemin",
    chartNote:
      "La seconde part est la part totale moins la première, arrondie.",
    goals: {
      humanInLoans: {
        goal: "Une personne impliquée dans les décisions de crédit",
        a: "L’IA recommande, une personne décide",
        b: "Uniquement des personnes",
      },
      dataLocal: {
        goal: "Des données de conversation gardées localement",
        a: "Sur mon propre appareil",
        b: "Sur une infrastructure suisse",
      },
      noFunderInfluence: {
        goal: "Des bailleurs privés sans influence sur les règles",
        a: "Les institutions publiques gardent toutes les décisions",
        b: "Un accès anticipé, mais aucune influence sur les règles",
      },
      citizensFinalSay: {
        goal: "Les citoyens associés à la définition des règles",
        a: "Un conseil de citoyens, d’experts et d’autorités",
        b: "Les citoyens et les parties prenantes",
      },
    },
  },
  caveat:
    "L’échantillon penche fortement vers les personnes qui utilisent l’IA chaque jour : 70% des participant·es, contre environ 17% des internautes suisses. Les personnes de 65 ans et plus sont sous-représentées. Les résultats sont pondérés par âge et région, mais pas par usage de l’IA.",
  round2:
    "En vue de l’AI Summit 2027 à Genève, un deuxième tour se prépare pour atteindre les personnes qui utilisent le moins l’IA. Si vous pouvez nous aider à atteindre des personnes que nous avons manquées, comme vos parents, vos voisins ou votre association locale, ou si vous avez des commentaires sur l’article, écrivez-nous.",
  contact: "Écrire à hello@publicai.ch",
  source: "Source : Duys et al. (2026), AI That Belongs to Us",
  showData: "Afficher les données",
  table: {
    answer: "Réponse",
    share: "Part",
    group: "Groupe",
  },
};

const it: ResultsCopy = {
  eyebrow: "Risultati del primo turno · dal 23 luglio al 23 ottobre 2026",
  title: "Cosa si aspettano 1314 persone in Svizzera dalla propria IA",
  readPaper: "Leggi l’articolo",
  commonGround: {
    title: "Ampio consenso sul controllo svizzero e sulla prudenza",
    summary:
      "Su nove delle 31 domande prevale la stessa risposta tra chi usa l’IA ogni giorno e chi meno spesso, in ogni fascia d’età e in ogni lingua.",
    chartTitle: "La stessa risposta prevale in ogni gruppo",
    items: {
      swissGovernance:
        "Governarla secondo principi svizzeri di interesse pubblico",
      keepBuilding:
        "Continuare l’IA svizzera, anche se una straniera funziona meglio",
      toolNotCompanion: "L’IA come strumento, non come compagnia",
      cantonAnswers: "Risposte adatte al mio cantone",
      memoryOptIn: "Ricordare le conversazioni solo con il mio consenso",
    },
  },
  sharedGoals: {
    title: "Un obiettivo comune, strade diverse per raggiungerlo",
    summary:
      "Su diverse domande aperte, la maggior parte delle persone vuole lo stesso risultato, ma sceglie strade diverse per arrivarci. Questa divisione è uguale in ogni gruppo di età, lingua e uso dell’IA.",
    chartTitle: "Sostegno all’obiettivo, diviso per strada",
    chartNote:
      "La seconda quota è la quota complessiva meno la prima, arrotondata.",
    goals: {
      humanInLoans: {
        goal: "Una persona coinvolta nelle decisioni sui prestiti",
        a: "L’IA raccomanda, una persona decide",
        b: "Solo persone",
      },
      dataLocal: {
        goal: "Dati delle conversazioni conservati localmente",
        a: "Sul mio dispositivo",
        b: "Su un’infrastruttura svizzera",
      },
      noFunderInfluence: {
        goal: "Finanziatori privati senza influenza sulle regole",
        a: "Le istituzioni pubbliche mantengono tutte le decisioni",
        b: "Accesso anticipato, ma nessuna influenza sulle regole",
      },
      citizensFinalSay: {
        goal: "Cittadini coinvolti nel definire le regole",
        a: "Un consiglio di cittadini, esperti e autorità",
        b: "Cittadini e portatori di interesse",
      },
    },
  },
  caveat:
    "Il campione è fortemente sbilanciato verso chi usa l’IA ogni giorno: il 70% dei partecipanti, contro circa il 17% degli utenti internet svizzeri. Le persone dai 65 anni in su sono sottorappresentate. I risultati sono ponderati per età e regione, ma non per uso dell’IA.",
  round2:
    "In vista dell’AI Summit 2027 a Ginevra si prepara un secondo turno per raggiungere chi usa meno l’IA. Se puoi aiutarci a raggiungere persone che finora non abbiamo raggiunto, come i tuoi genitori, i tuoi vicini o la tua associazione locale, o se hai commenti sull’articolo, scrivici.",
  contact: "Scrivi a hello@publicai.ch",
  source: "Fonte: Duys et al. (2026), AI That Belongs to Us",
  showData: "Mostra i dati",
  table: {
    answer: "Risposta",
    share: "Quota",
    group: "Gruppo",
  },
};

const rm: ResultsCopy = {
  eyebrow: "Resultats da l’emprima runda · 23 da fanadur fin 23 d’october 2026",
  title: "Tge che 1314 persunas en Svizra spetgan da lur atgna IA",
  readPaper: "Leger il studi",
  commonGround: {
    title: "Consens davart la controlla svizra e reglas prudentas",
    summary:
      "Tar nov da 31 dumondas maina la medema resposta tar persunas che utiliseschan IA mintga di u pli darar, en mintga gruppa da vegliadetgna ed en mintga lingua.",
    chartTitle: "En mintga gruppa maina la medema resposta",
    items: {
      swissGovernance:
        "Guidar l’IA tenor principis svizzers dal bainstar public",
      keepBuilding: "Sviluppar vinavant l’IA svizra, er sch’ina estra è meglra",
      toolNotCompanion: "IA sco utensil, betg sco cumpogn",
      cantonAnswers: "Respostas adattadas a mes chantun",
      memoryOptIn: "Memorisar conversaziuns mo cun mes consentiment",
    },
  },
  sharedGoals: {
    title: "In finamira cuminaivla, differentas vias",
    summary:
      "Tar pliras dumondas avertas vulan ils blers il medem resultat, ma tschernan differentas vias per al cuntanscher. Questa partiziun è la medema en mintga gruppa da vegliadetgna, lingua ed utilisaziun d’IA.",
    chartTitle: "Sustegn per la finamira, partì tenor via",
    chartNote: "La segunda part è la part totala minus l’emprima, arrundada.",
    goals: {
      humanInLoans: {
        goal: "In uman participà a decisiuns da credit",
        a: "L’IA recumonda, in uman decida",
        b: "Mo umans",
      },
      dataLocal: {
        goal: "Datas da conversaziun restan localas",
        a: "Sin mes agen apparat",
        b: "Sin infrastructura svizra",
      },
      noFunderInfluence: {
        goal: "Finanziaders privats senza influenza sin las reglas",
        a: "Las instituziuns publicas mantegnan tut las decisiuns",
        b: "Access anticipà, ma nagina influenza sin las reglas",
      },
      citizensFinalSay: {
        goal: "Burgaisas e burgais fixeschan las reglas cun",
        a: "In cussegl da burgais, experts ed autoritads",
        b: "Burgais e gruppas d’interess",
      },
    },
  },
  caveat:
    "La mustra è fermamain orientada vers persunas che utiliseschan IA mintga di: 70% da las participantas e dals participants, cunter var 17% dals utilisaders d’internet svizzers. Persunas da 65 onns e dapli èn sutrepresentadas. Ils resultats èn ponderads tenor vegliadetgna e regiun, ma betg tenor utilisaziun d’IA.",
  round2:
    "En vista a l’AI Summit 2027 a Genevra vegn preparada ina segunda runda per cuntanscher quellas e quels che utiliseschan il pli pauc IA. Sche Vus pudais gidar nus a cuntanscher persunas che nus n’avain anc betg cuntanschì, sco Voss geniturs, Voss vischins u Vossa associaziun locala, u sche Vus avais commentaris davart il studi, scrivai a nus.",
  contact: "Scriver a hello@publicai.ch",
  source: "Funtauna: Duys et al. (2026), AI That Belongs to Us",
  showData: "Mussar las datas",
  table: {
    answer: "Resposta",
    share: "Part",
    group: "Gruppa",
  },
};

export const RESULTS_COPY: Record<SwissLocale, ResultsCopy> = {
  en,
  de,
  fr,
  it,
  rm,
};
