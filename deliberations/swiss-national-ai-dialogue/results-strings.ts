import type { SwissLocale } from "./i18n-strings";
import type {
  AgreementItemKey,
  DifferenceKey,
  GroupKey,
  SampleGapKey,
  SharedGoalKey,
} from "./results/round-1";

type Finding = { title: string; summary: string };

export type ResultsCopy = {
  nav: { tryDialogue: string; results: string };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    readPaper: string;
    tryDialogue: string;
    chartTitle: string;
  };
  findings: {
    heading: string;
    seeMore: string;
    agreement: Finding;
    sharedGoals: Finding;
    differences: Finding;
    disagreement: Finding;
  };
  agreement: {
    body: string;
    chartTitle: string;
    everyone: string;
    groupRange: string;
    chartNote: string;
    items: Record<AgreementItemKey, string>;
  };
  sharedGoals: {
    body: string;
    chartTitle: string;
    chartNote: string;
    goals: Record<SharedGoalKey, { goal: string; a: string; b: string }>;
  };
  differences: {
    body: string;
    chartTitle: string;
    chartNote: string;
    items: Record<DifferenceKey, string>;
  };
  disagreement: {
    body: string;
    median: string;
    between: string;
    chance: string;
  };
  groups: Record<GroupKey, string>;
  voices: { eyebrow: string; title: string; body: string; mapNote: string };
  sample: {
    eyebrow: string;
    title: string;
    started: string;
    analysed: string;
    completed: string;
    cantons: string;
    languages: string;
    gapTitle: string;
    participants: string;
    population: string;
    gaps: Record<SampleGapKey, string>;
    populationNote: string;
    caveat: string;
  };
  round2: {
    eyebrow: string;
    title: string;
    body: string;
    contact: string;
    tryTitle: string;
    tryBody: string;
  };
  source: string;
  quoteBy: string;
  showData: string;
  table: { answer: string; share: string; group: string };
  practice: { notice: string; seeResults: string };
};

const en: ResultsCopy = {
  nav: { tryDialogue: "Try the dialogue", results: "Results" },
  hero: {
    kicker: "Round 1 results · 23 July to 23 October 2026",
    title: "What 1,314 people in Switzerland want from their own AI",
    lead: "People from every canton answered questions about how a Swiss AI should behave and be governed, in five languages. Round 1 is now closed, and these are its first results.",
    readPaper: "Read the paper",
    tryDialogue: "Try the dialogue",
    chartTitle: "The same answer leads in every group",
  },
  findings: {
    heading: "Findings",
    seeMore: "See more",
    agreement: {
      title: "Common ground on Swiss control and careful defaults",
      summary:
        "On nine of 31 questions, the same answer leads among daily and less frequent AI users, in every age group and in every language.",
    },
    sharedGoals: {
      title: "A shared goal, split on how to reach it",
      summary:
        "89% want conversation data kept local, but they split between their own device (46%) and Swiss infrastructure (43%).",
    },
    differences: {
      title: "How often people use AI is the clearest divide",
      summary:
        "Less frequent AI users wanted firmer limits on AI. Daily users were more willing to help test it.",
    },
    disagreement: {
      title: "Most disagreement lies within groups",
      summary:
        "Age, language and AI use explain very little of where people differ.",
    },
  },
  agreement: {
    body: "Respondents favoured Swiss control, answers that fit local life, and cautious defaults for how AI is used. On six of these questions all groups agree about equally. On three, the same answer leads everywhere, but with different strength.",
    chartTitle: "Share choosing the leading answer",
    everyone: "Everyone",
    groupRange: "Range across groups",
    chartNote:
      "Groups: daily and less frequent AI users, age groups, and the language people took part in. The axis starts at 50%.",
    items: {
      swissGovernance: "Govern it by Swiss public-interest principles",
      keepBuilding:
        "Keep building Swiss AI, even if a foreign one performs better",
      toolNotCompanion: "AI as a tool, not a companion",
      cantonAnswers: "Answers tailored to my canton",
      memoryOptIn: "Remember conversations only if I opt in",
      trainingConsent: "Keep the consent rule for training data",
      publicFunding: "Mainly public funding",
      votingAdvice: "Before a vote, explain all sides without a recommendation",
      alwaysDisclose: "Always disclose AI use in public services",
    },
  },
  sharedGoals: {
    body: "On several open questions, most people want the same outcome but choose different ways to get there. These splits look the same in every age, language and AI-use group.",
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
  differences: {
    body: "Clear differences between groups were rare, and 12 of the 13 we found remain when comparing people of the same age, language and region. Less frequent AI users generally wanted firmer limits, such as stricter boundaries around medical advice and more human control over loans.",
    chartTitle: "The largest differences between groups",
    chartNote: "Language groups are the language people took part in.",
    items: {
      testAi: "Would help test the AI",
      collaborate: "Work with other countries on shared rules",
      contribute: "Would contribute to developing the AI",
      privacyWorry: "Worried about privacy and surveillance",
      italianPriority: "Italian among the AI's top three languages",
    },
  },
  disagreement: {
    body: "Two randomly chosen respondents give different answers about half the time. Almost none of that disagreement runs between age, language or AI-use groups: people of the same age or language disagree with each other about as much as everyone does. No group should be read as a bloc.",
    median: "chance that two respondents answer differently (median question)",
    between: "of that disagreement lies between groups",
    chance: "would be expected by chance alone",
  },
  groups: {
    daily: "Daily AI users",
    lessThanDaily: "Less than daily",
    under45: "Under 45",
    age45to64: "45 to 64",
    age45plus: "45 and over",
    age65plus: "65 and over",
    de: "German",
    fr: "French",
    it: "Italian",
    en: "English",
    frIt: "French and Italian",
  },
  voices: {
    eyebrow: "In their own words",
    title: "What people hope for AI in Switzerland",
    body: "At the end, participants finished the sentence “I hope that…”. Most hopes centre on four themes, each in about a quarter of statements: ethical, safe and trustworthy AI; AI that is useful in daily life and at work; AI that stays under human control; and a Swiss AI that keeps the country independent. Fewer than one in ten voice concerns.",
    mapNote:
      "The map counts everyone who started the dialogue, by canton. The quotes are a selection from the public quote wall, in the language they were written in.",
  },
  sample: {
    eyebrow: "Who took part",
    title: "Every canton, five languages, and mostly daily AI users",
    started: "sessions started",
    analysed: "participants analysed",
    completed: "completed all five topics",
    cantons: "cantons",
    languages: "languages",
    gapTitle: "Participants compared with the Swiss population",
    participants: "Participants",
    population: "Population",
    gaps: {
      dailyAiUse: "Use AI daily",
      age65plus: "Aged 65 and over",
      zurichRegion: "Live in the Zürich region",
    },
    populationNote:
      "Population: Swiss residents aged 18 and over; for AI use, Swiss internet users aged 14 and over.",
    caveat:
      "The sample leans heavily towards daily AI users: 70% of participants, against about 17% of Swiss internet users. People aged 65 and over are under-represented. Results are weighted by age and region, but not by AI use.",
  },
  round2: {
    eyebrow: "Round 2",
    title: "Help us hear the voices we missed",
    body: "Ahead of the AI Summit 2027 in Geneva, a second round is being prepared to reach the people who use AI the least. If you can help us reach people we missed, such as your parents, neighbours or local association, or if you have comments on the paper, write to us.",
    contact: "Write to hello@publicai.ch",
    tryTitle: "Try the dialogue in the meantime",
    tryBody:
      "Round 1 is closed, but you can still go through the dialogue to see how it works. Your answers are saved, but they are not part of any analysis.",
  },
  source: "Source: Duys et al. (2026), AI That Belongs to Us",
  quoteBy: "Participant, canton {canton}",
  showData: "Show the data",
  table: { answer: "Answer", share: "Share", group: "Group" },
  practice: {
    notice:
      "Practice run: round 1 is closed, so your answers are saved but not analysed.",
    seeResults: "See the results",
  },
};

const de: ResultsCopy = {
  nav: { tryDialogue: "Dialog ausprobieren", results: "Ergebnisse" },
  hero: {
    kicker: "Ergebnisse Runde 1 · 23. Juli bis 23. Oktober 2026",
    title: "Was 1314 Menschen in der Schweiz von ihrer eigenen KI erwarten",
    lead: "Menschen aus allen Kantonen haben in fünf Sprachen Fragen dazu beantwortet, wie sich eine Schweizer KI verhalten und wie sie gesteuert werden soll. Runde 1 ist abgeschlossen, und hier sind die ersten Ergebnisse.",
    readPaper: "Paper lesen",
    tryDialogue: "Dialog ausprobieren",
    chartTitle: "In jeder Gruppe führt dieselbe Antwort",
  },
  findings: {
    heading: "Ergebnisse",
    seeMore: "Mehr dazu",
    agreement: {
      title:
        "Einigkeit bei Schweizer Kontrolle und vorsichtigen Grundeinstellungen",
      summary:
        "Bei neun von 31 Fragen führt dieselbe Antwort bei täglichen und selteneren KI-Nutzenden, in jeder Altersgruppe und in jeder Sprache.",
    },
    sharedGoals: {
      title: "Ein gemeinsames Ziel, aber verschiedene Wege dorthin",
      summary:
        "89% wollen, dass Gesprächsdaten lokal bleiben. Beim Wo sind sie geteilt: auf dem eigenen Gerät (46%) oder auf Schweizer Infrastruktur (43%).",
    },
    differences: {
      title: "Wie oft jemand KI nutzt, ist der deutlichste Unterschied",
      summary:
        "Seltenere KI-Nutzende wollten engere Grenzen für KI. Tägliche Nutzende würden eher beim Testen helfen.",
    },
    disagreement: {
      title: "Die meisten Meinungsunterschiede liegen innerhalb der Gruppen",
      summary:
        "Alter, Sprache und KI-Nutzung erklären nur sehr wenig davon, wo die Meinungen auseinandergehen.",
    },
  },
  agreement: {
    body: "Die Teilnehmenden bevorzugten Schweizer Kontrolle, Antworten, die zum Leben vor Ort passen, und vorsichtige Grundeinstellungen beim Einsatz von KI. Bei sechs dieser Fragen sind sich alle Gruppen etwa gleich stark einig. Bei drei führt überall dieselbe Antwort, aber unterschiedlich deutlich.",
    chartTitle: "Anteil, der die führende Antwort wählt",
    everyone: "Alle",
    groupRange: "Spanne über die Gruppen",
    chartNote:
      "Gruppen: tägliche und seltenere KI-Nutzende, Altersgruppen und die Sprache der Teilnahme. Die Achse beginnt bei 50%.",
    items: {
      swissGovernance: "Nach Schweizer Grundsätzen des Gemeinwohls steuern",
      keepBuilding:
        "Schweizer KI weiterentwickeln, auch wenn eine ausländische besser ist",
      toolNotCompanion: "KI als Werkzeug, nicht als Begleiter",
      cantonAnswers: "Antworten passend zu meinem Kanton",
      memoryOptIn: "Gespräche nur mit meiner Zustimmung speichern",
      trainingConsent: "Einwilligungsregel für Trainingsdaten beibehalten",
      publicFunding: "Hauptsächlich öffentliche Finanzierung",
      votingAdvice: "Vor Abstimmungen alle Seiten erklären, ohne Empfehlung",
      alwaysDisclose: "KI-Einsatz in öffentlichen Diensten immer offenlegen",
    },
  },
  sharedGoals: {
    body: "Bei mehreren offenen Fragen wollen die meisten dasselbe Ergebnis, wählen aber verschiedene Wege dorthin. Diese Aufteilung sieht in jeder Alters-, Sprach- und KI-Nutzungsgruppe gleich aus.",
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
  differences: {
    body: "Deutliche Unterschiede zwischen Gruppen waren selten, und 12 der 13 gefundenen bleiben bestehen, wenn man Menschen mit gleichem Alter, gleicher Sprache und Region vergleicht. Seltenere KI-Nutzende wollten meist engere Grenzen, etwa bei medizinischen Ratschlägen, und mehr menschliche Kontrolle bei Krediten.",
    chartTitle: "Die grössten Unterschiede zwischen Gruppen",
    chartNote:
      "Sprachgruppen sind die Sprache, in der jemand teilgenommen hat.",
    items: {
      testAi: "Würde beim Testen der KI helfen",
      collaborate: "Mit anderen Ländern gemeinsame Regeln erarbeiten",
      contribute: "Würde zur Entwicklung der KI beitragen",
      privacyWorry: "Sorgt sich um Privatsphäre und Überwachung",
      italianPriority: "Italienisch unter den drei wichtigsten Sprachen der KI",
    },
  },
  disagreement: {
    body: "Zwei zufällig gewählte Teilnehmende antworten etwa in der Hälfte der Fälle unterschiedlich. Fast nichts davon verläuft zwischen Alters-, Sprach- oder KI-Nutzungsgruppen: Menschen gleichen Alters oder gleicher Sprache sind untereinander etwa so uneinig wie alle zusammen. Keine Gruppe sollte als geschlossener Block gelesen werden.",
    median:
      "Wahrscheinlichkeit, dass zwei Teilnehmende unterschiedlich antworten (mittlere Frage)",
    between: "dieser Uneinigkeit liegen zwischen den Gruppen",
    chance: "wären allein durch Zufall zu erwarten",
  },
  groups: {
    daily: "Tägliche KI-Nutzung",
    lessThanDaily: "Seltener als täglich",
    under45: "Unter 45",
    age45to64: "45 bis 64",
    age45plus: "45 und älter",
    age65plus: "65 und älter",
    de: "Deutsch",
    fr: "Französisch",
    it: "Italienisch",
    en: "Englisch",
    frIt: "Französisch und Italienisch",
  },
  voices: {
    eyebrow: "In eigenen Worten",
    title: "Was sich die Menschen von KI in der Schweiz erhoffen",
    body: "Zum Schluss ergänzten die Teilnehmenden den Satz «Ich hoffe, dass…». Die meisten Hoffnungen kreisen um vier Themen, jedes in etwa einem Viertel der Aussagen: ethische, sichere und vertrauenswürdige KI; KI, die im Alltag und bei der Arbeit nützt; KI, die unter menschlicher Kontrolle bleibt; und eine Schweizer KI, die das Land unabhängig hält. Weniger als jede zehnte Aussage äussert Bedenken.",
    mapNote:
      "Die Karte zählt alle, die den Dialog begonnen haben, nach Kanton. Die Zitate sind eine Auswahl von der öffentlichen Zitatwand, in der Sprache, in der sie geschrieben wurden.",
  },
  sample: {
    eyebrow: "Wer teilgenommen hat",
    title: "Alle Kantone, fünf Sprachen und vor allem tägliche KI-Nutzende",
    started: "begonnene Sitzungen",
    analysed: "ausgewertete Teilnehmende",
    completed: "haben alle fünf Themen abgeschlossen",
    cantons: "Kantone",
    languages: "Sprachen",
    gapTitle: "Teilnehmende im Vergleich zur Schweizer Bevölkerung",
    participants: "Teilnehmende",
    population: "Bevölkerung",
    gaps: {
      dailyAiUse: "Nutzen KI täglich",
      age65plus: "65 Jahre und älter",
      zurichRegion: "Wohnen in der Region Zürich",
    },
    populationNote:
      "Bevölkerung: Wohnbevölkerung der Schweiz ab 18 Jahren; für die KI-Nutzung Schweizer Internetnutzende ab 14 Jahren.",
    caveat:
      "Die Stichprobe ist stark auf tägliche KI-Nutzende ausgerichtet: 70% der Teilnehmenden, gegenüber rund 17% der Schweizer Internetnutzenden. Menschen ab 65 Jahren sind untervertreten. Die Ergebnisse sind nach Alter und Region gewichtet, nicht aber nach KI-Nutzung.",
  },
  round2: {
    eyebrow: "Runde 2",
    title: "Helfen Sie uns, die fehlenden Stimmen zu hören",
    body: "Im Hinblick auf den AI Summit 2027 in Genf wird eine zweite Runde vorbereitet, die vor allem jene erreichen soll, die KI am wenigsten nutzen. Wenn Sie uns helfen können, Menschen zu erreichen, die wir bisher verpasst haben, etwa Ihre Eltern, Nachbarn oder Ihren Verein, oder wenn Sie Kommentare zum Paper haben, schreiben Sie uns.",
    contact: "An hello@publicai.ch schreiben",
    tryTitle: "Den Dialog in der Zwischenzeit ausprobieren",
    tryBody:
      "Runde 1 ist abgeschlossen, aber Sie können den Dialog weiterhin durchlaufen und sehen, wie er funktioniert. Ihre Antworten werden gespeichert, fliessen aber in keine Auswertung ein.",
  },
  source: "Quelle: Duys et al. (2026), AI That Belongs to Us",
  quoteBy: "Teilnehmende Person, Kanton {canton}",
  showData: "Daten anzeigen",
  table: { answer: "Antwort", share: "Anteil", group: "Gruppe" },
  practice: {
    notice:
      "Probedurchgang: Runde 1 ist abgeschlossen. Ihre Antworten werden gespeichert, aber nicht ausgewertet.",
    seeResults: "Zu den Ergebnissen",
  },
};

const fr: ResultsCopy = {
  nav: { tryDialogue: "Essayer le dialogue", results: "Résultats" },
  hero: {
    kicker: "Résultats du premier tour · 23 juillet au 23 octobre 2026",
    title: "Ce que 1314 personnes en Suisse attendent de leur propre IA",
    lead: "Des personnes de tous les cantons ont répondu, en cinq langues, à des questions sur la manière dont une IA suisse devrait se comporter et être gouvernée. Le premier tour est terminé, et voici ses premiers résultats.",
    readPaper: "Lire l’article",
    tryDialogue: "Essayer le dialogue",
    chartTitle: "La même réponse arrive en tête dans chaque groupe",
  },
  findings: {
    heading: "Résultats",
    seeMore: "En savoir plus",
    agreement: {
      title: "Un terrain d’entente sur le contrôle suisse et la prudence",
      summary:
        "Sur neuf des 31 questions, la même réponse arrive en tête chez les personnes qui utilisent l’IA chaque jour ou moins souvent, dans chaque tranche d’âge et dans chaque langue.",
    },
    sharedGoals: {
      title: "Un objectif commun, des avis partagés sur le chemin",
      summary:
        "89% veulent que les données des conversations restent locales, mais se partagent entre leur propre appareil (46%) et une infrastructure suisse (43%).",
    },
    differences: {
      title: "La fréquence d’usage de l’IA est le clivage le plus net",
      summary:
        "Les personnes qui utilisent moins souvent l’IA voulaient des limites plus strictes. Les utilisateurs quotidiens étaient plus prêts à aider à la tester.",
    },
    disagreement: {
      title: "La plupart des désaccords se situent au sein des groupes",
      summary:
        "L’âge, la langue et l’usage de l’IA n’expliquent que très peu les divergences.",
    },
  },
  agreement: {
    body: "Les personnes interrogées ont privilégié le contrôle suisse, des réponses adaptées à la vie locale et des réglages prudents pour l’usage de l’IA. Sur six de ces questions, tous les groupes sont d’accord à peu près au même degré. Sur trois, la même réponse arrive partout en tête, mais avec une force variable.",
    chartTitle: "Part choisissant la réponse en tête",
    everyone: "Ensemble",
    groupRange: "Écart entre les groupes",
    chartNote:
      "Groupes : usage quotidien ou moins fréquent de l’IA, tranches d’âge et langue de participation. L’axe commence à 50%.",
    items: {
      swissGovernance:
        "La gouverner selon des principes suisses d’intérêt public",
      keepBuilding:
        "Continuer l’IA suisse, même si une IA étrangère est plus performante",
      toolNotCompanion: "L’IA comme outil, pas comme compagnon",
      cantonAnswers: "Des réponses adaptées à mon canton",
      memoryOptIn: "Ne mémoriser les conversations qu’avec mon accord",
      trainingConsent:
        "Garder la règle du consentement pour les données d’entraînement",
      publicFunding: "Un financement surtout public",
      votingAdvice:
        "Avant une votation, présenter tous les points de vue sans recommandation",
      alwaysDisclose:
        "Toujours signaler l’usage de l’IA dans les services publics",
    },
  },
  sharedGoals: {
    body: "Sur plusieurs questions ouvertes, la plupart des gens veulent le même résultat, mais choisissent des chemins différents pour y parvenir. Cette répartition est la même dans chaque groupe d’âge, de langue et d’usage de l’IA.",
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
  differences: {
    body: "Les différences nettes entre groupes ont été rares, et 12 des 13 constatées subsistent à âge, langue et région égaux. Les personnes qui utilisent moins souvent l’IA voulaient en général des limites plus strictes, par exemple pour les conseils médicaux, et davantage de contrôle humain sur les crédits.",
    chartTitle: "Les plus grandes différences entre groupes",
    chartNote:
      "Les groupes de langue correspondent à la langue de participation.",
    items: {
      testAi: "Aiderait à tester l’IA",
      collaborate: "Définir des règles communes avec d’autres pays",
      contribute: "Contribuerait au développement de l’IA",
      privacyWorry: "Inquiet pour la vie privée et la surveillance",
      italianPriority: "L’italien parmi les trois langues prioritaires de l’IA",
    },
  },
  disagreement: {
    body: "Deux personnes tirées au hasard répondent différemment environ une fois sur deux. Presque rien de ce désaccord ne passe entre les groupes d’âge, de langue ou d’usage de l’IA : les personnes du même âge ou de la même langue sont entre elles à peu près aussi divisées que l’ensemble. Aucun groupe ne devrait être lu comme un bloc.",
    median:
      "probabilité que deux personnes répondent différemment (question médiane)",
    between: "de ce désaccord se situe entre les groupes",
    chance: "seraient attendus par le seul hasard",
  },
  groups: {
    daily: "Usage quotidien de l’IA",
    lessThanDaily: "Moins que quotidien",
    under45: "Moins de 45 ans",
    age45to64: "45 à 64 ans",
    age45plus: "45 ans et plus",
    age65plus: "65 ans et plus",
    de: "Allemand",
    fr: "Français",
    it: "Italien",
    en: "Anglais",
    frIt: "Français et italien",
  },
  voices: {
    eyebrow: "Avec leurs mots",
    title: "Ce que les gens espèrent de l’IA en Suisse",
    body: "À la fin, les participant·es ont complété la phrase « J’espère que… ». La plupart des espoirs portent sur quatre thèmes, chacun dans environ un quart des réponses : une IA éthique, sûre et digne de confiance ; une IA utile au quotidien et au travail ; une IA qui reste sous contrôle humain ; et une IA suisse qui garde le pays indépendant. Moins d’une réponse sur dix exprime des inquiétudes.",
    mapNote:
      "La carte compte toutes les personnes qui ont commencé le dialogue, par canton. Les citations sont une sélection du mur public, dans la langue où elles ont été écrites.",
  },
  sample: {
    eyebrow: "Qui a participé",
    title:
      "Tous les cantons, cinq langues, et surtout des utilisateurs quotidiens de l’IA",
    started: "sessions commencées",
    analysed: "participant·es analysé·es",
    completed: "ont terminé les cinq thèmes",
    cantons: "cantons",
    languages: "langues",
    gapTitle: "Participant·es comparé·es à la population suisse",
    participants: "Participant·es",
    population: "Population",
    gaps: {
      dailyAiUse: "Utilisent l’IA chaque jour",
      age65plus: "65 ans et plus",
      zurichRegion: "Habitent la région de Zurich",
    },
    populationNote:
      "Population : résidents suisses de 18 ans et plus ; pour l’usage de l’IA, internautes suisses de 14 ans et plus.",
    caveat:
      "L’échantillon penche fortement vers les personnes qui utilisent l’IA chaque jour : 70% des participant·es, contre environ 17% des internautes suisses. Les personnes de 65 ans et plus sont sous-représentées. Les résultats sont pondérés par âge et région, mais pas par usage de l’IA.",
  },
  round2: {
    eyebrow: "Deuxième tour",
    title: "Aidez-nous à entendre les voix manquantes",
    body: "En vue de l’AI Summit 2027 à Genève, un deuxième tour se prépare pour atteindre les personnes qui utilisent le moins l’IA. Si vous pouvez nous aider à atteindre des personnes que nous avons manquées, comme vos parents, vos voisins ou votre association locale, ou si vous avez des commentaires sur l’article, écrivez-nous.",
    contact: "Écrire à hello@publicai.ch",
    tryTitle: "Essayer le dialogue en attendant",
    tryBody:
      "Le premier tour est terminé, mais vous pouvez encore parcourir le dialogue pour voir comment il fonctionne. Vos réponses sont enregistrées, mais n’entrent dans aucune analyse.",
  },
  source: "Source : Duys et al. (2026), AI That Belongs to Us",
  quoteBy: "Participant·e, canton {canton}",
  showData: "Afficher les données",
  table: { answer: "Réponse", share: "Part", group: "Groupe" },
  practice: {
    notice:
      "Essai : le premier tour est terminé. Vos réponses sont enregistrées, mais pas analysées.",
    seeResults: "Voir les résultats",
  },
};

const it: ResultsCopy = {
  nav: { tryDialogue: "Prova il dialogo", results: "Risultati" },
  hero: {
    kicker: "Risultati del primo turno · dal 23 luglio al 23 ottobre 2026",
    title: "Cosa si aspettano 1314 persone in Svizzera dalla propria IA",
    lead: "Persone di tutti i cantoni hanno risposto, in cinque lingue, a domande su come un’IA svizzera dovrebbe comportarsi ed essere governata. Il primo turno è concluso, e questi sono i primi risultati.",
    readPaper: "Leggi l’articolo",
    tryDialogue: "Prova il dialogo",
    chartTitle: "La stessa risposta prevale in ogni gruppo",
  },
  findings: {
    heading: "Risultati",
    seeMore: "Scopri di più",
    agreement: {
      title: "Ampio consenso sul controllo svizzero e sulla prudenza",
      summary:
        "Su nove delle 31 domande prevale la stessa risposta tra chi usa l’IA ogni giorno e chi meno spesso, in ogni fascia d’età e in ogni lingua.",
    },
    sharedGoals: {
      title: "Un obiettivo comune, strade diverse per raggiungerlo",
      summary:
        "L’89% vuole che i dati delle conversazioni restino locali, ma si divide tra il proprio dispositivo (46%) e un’infrastruttura svizzera (43%).",
    },
    differences: {
      title: "Quanto spesso si usa l’IA è la differenza più chiara",
      summary:
        "Chi usa l’IA meno spesso voleva limiti più severi. Chi la usa ogni giorno era più disposto ad aiutare a testarla.",
    },
    disagreement: {
      title: "La maggior parte del disaccordo è all’interno dei gruppi",
      summary:
        "Età, lingua e uso dell’IA spiegano ben poco delle differenze di opinione.",
    },
  },
  agreement: {
    body: "I partecipanti hanno preferito il controllo svizzero, risposte adatte alla vita locale e impostazioni prudenti nell’uso dell’IA. Su sei di queste domande tutti i gruppi sono d’accordo più o meno allo stesso modo. Su tre, la stessa risposta prevale ovunque, ma con forza diversa.",
    chartTitle: "Quota che sceglie la risposta prevalente",
    everyone: "Tutti",
    groupRange: "Intervallo tra i gruppi",
    chartNote:
      "Gruppi: uso quotidiano o meno frequente dell’IA, fasce d’età e lingua di partecipazione. L’asse parte dal 50%.",
    items: {
      swissGovernance:
        "Governarla secondo principi svizzeri di interesse pubblico",
      keepBuilding:
        "Continuare l’IA svizzera, anche se una straniera funziona meglio",
      toolNotCompanion: "L’IA come strumento, non come compagnia",
      cantonAnswers: "Risposte adatte al mio cantone",
      memoryOptIn: "Ricordare le conversazioni solo con il mio consenso",
      trainingConsent:
        "Mantenere la regola del consenso per i dati di addestramento",
      publicFunding: "Finanziamento soprattutto pubblico",
      votingAdvice:
        "Prima di una votazione, spiegare tutte le posizioni senza raccomandazioni",
      alwaysDisclose: "Dichiarare sempre l’uso dell’IA nei servizi pubblici",
    },
  },
  sharedGoals: {
    body: "Su diverse domande aperte, la maggior parte delle persone vuole lo stesso risultato, ma sceglie strade diverse per arrivarci. Questa divisione è uguale in ogni gruppo di età, lingua e uso dell’IA.",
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
  differences: {
    body: "Differenze nette tra gruppi sono state rare, e 12 delle 13 trovate restano anche confrontando persone con stessa età, lingua e regione. Chi usa l’IA meno spesso voleva in genere limiti più severi, per esempio sui consigli medici, e più controllo umano sui prestiti.",
    chartTitle: "Le maggiori differenze tra gruppi",
    chartNote: "I gruppi linguistici sono la lingua in cui si è partecipato.",
    items: {
      testAi: "Aiuterebbe a testare l’IA",
      collaborate: "Definire regole comuni con altri paesi",
      contribute: "Contribuirebbe allo sviluppo dell’IA",
      privacyWorry: "Preoccupato per privacy e sorveglianza",
      italianPriority: "L’italiano tra le tre lingue principali dell’IA",
    },
  },
  disagreement: {
    body: "Due partecipanti scelti a caso rispondono in modo diverso circa una volta su due. Quasi nulla di questo disaccordo passa tra gruppi di età, lingua o uso dell’IA: persone della stessa età o lingua sono divise tra loro più o meno quanto tutti. Nessun gruppo va letto come un blocco.",
    median:
      "probabilità che due partecipanti rispondano in modo diverso (domanda mediana)",
    between: "di questo disaccordo è tra i gruppi",
    chance: "sarebbe atteso per puro caso",
  },
  groups: {
    daily: "Uso quotidiano dell’IA",
    lessThanDaily: "Meno che quotidiano",
    under45: "Meno di 45 anni",
    age45to64: "Da 45 a 64 anni",
    age45plus: "45 anni e più",
    age65plus: "65 anni e più",
    de: "Tedesco",
    fr: "Francese",
    it: "Italiano",
    en: "Inglese",
    frIt: "Francese e italiano",
  },
  voices: {
    eyebrow: "Con le loro parole",
    title: "Cosa sperano le persone dall’IA in Svizzera",
    body: "Alla fine, i partecipanti hanno completato la frase «Spero che…». La maggior parte delle speranze riguarda quattro temi, ciascuno in circa un quarto delle risposte: un’IA etica, sicura e affidabile; un’IA utile nella vita quotidiana e al lavoro; un’IA che resta sotto controllo umano; e un’IA svizzera che mantiene il paese indipendente. Meno di una risposta su dieci esprime preoccupazioni.",
    mapNote:
      "La mappa conta tutte le persone che hanno iniziato il dialogo, per cantone. Le citazioni sono una selezione dal muro pubblico, nella lingua in cui sono state scritte.",
  },
  sample: {
    eyebrow: "Chi ha partecipato",
    title:
      "Tutti i cantoni, cinque lingue e soprattutto chi usa l’IA ogni giorno",
    started: "sessioni iniziate",
    analysed: "partecipanti analizzati",
    completed: "hanno completato tutti e cinque i temi",
    cantons: "cantoni",
    languages: "lingue",
    gapTitle: "Partecipanti a confronto con la popolazione svizzera",
    participants: "Partecipanti",
    population: "Popolazione",
    gaps: {
      dailyAiUse: "Usano l’IA ogni giorno",
      age65plus: "65 anni e più",
      zurichRegion: "Vivono nella regione di Zurigo",
    },
    populationNote:
      "Popolazione: residenti in Svizzera dai 18 anni; per l’uso dell’IA, utenti internet svizzeri dai 14 anni.",
    caveat:
      "Il campione è fortemente sbilanciato verso chi usa l’IA ogni giorno: il 70% dei partecipanti, contro circa il 17% degli utenti internet svizzeri. Le persone dai 65 anni in su sono sottorappresentate. I risultati sono ponderati per età e regione, ma non per uso dell’IA.",
  },
  round2: {
    eyebrow: "Secondo turno",
    title: "Aiutaci a sentire le voci che mancano",
    body: "In vista dell’AI Summit 2027 a Ginevra si prepara un secondo turno per raggiungere chi usa meno l’IA. Se puoi aiutarci a raggiungere persone che finora non abbiamo raggiunto, come i tuoi genitori, i tuoi vicini o la tua associazione locale, o se hai commenti sull’articolo, scrivici.",
    contact: "Scrivi a hello@publicai.ch",
    tryTitle: "Prova il dialogo nel frattempo",
    tryBody:
      "Il primo turno è concluso, ma puoi ancora percorrere il dialogo per vedere come funziona. Le tue risposte vengono salvate, ma non entrano in nessuna analisi.",
  },
  source: "Fonte: Duys et al. (2026), AI That Belongs to Us",
  quoteBy: "Partecipante, cantone {canton}",
  showData: "Mostra i dati",
  table: { answer: "Risposta", share: "Quota", group: "Gruppo" },
  practice: {
    notice:
      "Prova: il primo turno è concluso. Le tue risposte vengono salvate, ma non analizzate.",
    seeResults: "Vedi i risultati",
  },
};

const rm: ResultsCopy = {
  nav: { tryDialogue: "Empruvar il dialog", results: "Resultats" },
  hero: {
    kicker:
      "Resultats da l’emprima runda · 23 da fanadur fin 23 d’october 2026",
    title: "Tge che 1314 persunas en Svizra spetgan da lur atgna IA",
    lead: "Persunas da tut ils chantuns han respundì en tschintg linguas a dumondas davart co che in’IA svizra duess sa cumportar e vegnir guidada. L’emprima runda è terminada, e qua èn ses emprims resultats.",
    readPaper: "Leger il studi",
    tryDialogue: "Empruvar il dialog",
    chartTitle: "En mintga gruppa maina la medema resposta",
  },
  findings: {
    heading: "Resultats",
    seeMore: "Dapli",
    agreement: {
      title: "Consens davart la controlla svizra e reglas prudentas",
      summary:
        "Tar nov da 31 dumondas maina la medema resposta tar persunas che utiliseschan IA mintga di u pli darar, en mintga gruppa da vegliadetgna ed en mintga lingua.",
    },
    sharedGoals: {
      title: "In finamira cuminaivla, differentas vias",
      summary:
        "89% vulan che las datas da las conversaziuns restian localas, ma èn partids tranter l’agen apparat (46%) ed infrastructura svizra (43%).",
    },
    differences: {
      title: "Quant savens ch’ins utilisescha IA è la differenza la pli clera",
      summary:
        "Persunas che utiliseschan IA pli darar vulevan cunfins pli stretgs. Utilisaders quotidians eran pli pronts da gidar a testar l’IA.",
    },
    disagreement: {
      title:
        "La gronda part da las differenzas d’opiniun è entaifer las gruppas",
      summary:
        "Vegliadetgna, lingua ed utilisaziun da l’IA declereschan fitg pauc nua che las opiniuns divergeschan.",
    },
  },
  agreement: {
    body: "Las participantas ed ils participants han preferì la controlla svizra, respostas che s’adattan a la vita locala e reglas prudentas per l’utilisaziun d’IA. Tar sis da quellas dumondas èn tut las gruppas d’accord a moda sumeglianta. Tar trais maina dapertut la medema resposta, ma cun differenta forza.",
    chartTitle: "Part che tscherna la resposta principala",
    everyone: "Tuts",
    groupRange: "Spanna tranter las gruppas",
    chartNote:
      "Gruppas: utilisaziun quotidiana u pli rara d’IA, gruppas da vegliadetgna e la lingua da participaziun. L’axa cumenza tar 50%.",
    items: {
      swissGovernance:
        "Guidar l’IA tenor principis svizzers dal bainstar public",
      keepBuilding: "Sviluppar vinavant l’IA svizra, er sch’ina estra è meglra",
      toolNotCompanion: "IA sco utensil, betg sco cumpogn",
      cantonAnswers: "Respostas adattadas a mes chantun",
      memoryOptIn: "Memorisar conversaziuns mo cun mes consentiment",
      trainingConsent:
        "Mantegnair la regla da consentiment per datas da trenament",
      publicFunding: "Surtut finanziaziun publica",
      votingAdvice:
        "Avant ina votaziun declerar tut las posiziuns senza recumandaziun",
      alwaysDisclose: "Adina declerar l’utilisaziun d’IA en servetschs publics",
    },
  },
  sharedGoals: {
    body: "Tar pliras dumondas avertas vulan ils blers il medem resultat, ma tschernan differentas vias per al cuntanscher. Questa partiziun è la medema en mintga gruppa da vegliadetgna, lingua ed utilisaziun d’IA.",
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
  differences: {
    body: "Differenzas cleras tranter gruppas eran raras, e 12 da las 13 chattadas restan er cun cumparegliar persunas cun la medema vegliadetgna, lingua e regiun. Persunas che utiliseschan IA pli darar vulevan per il solit cunfins pli stretgs, per exempel tar cussegls medicinals, e dapli controlla umana tar credits.",
    chartTitle: "Las pli grondas differenzas tranter gruppas",
    chartNote: "Las gruppas da lingua èn la lingua da participaziun.",
    items: {
      testAi: "Gidass a testar l’IA",
      collaborate: "Elavurar reglas cuminaivlas cun auters pajais",
      contribute: "Contribuiss al svilup da l’IA",
      privacyWorry: "Fa quitads per la sfera privata e la surveglianza",
      italianPriority: "Talian tranter las trais linguas principalas da l’IA",
    },
  },
  disagreement: {
    body: "Dus participants tschernids per casualitad respundan circa la mesadad da las giadas differentamain. Quasi nagut da quest dissentiment è tranter gruppas da vegliadetgna, lingua u utilisaziun d’IA: persunas da la medema vegliadetgna u lingua èn tranter sai circa uschè disunidas sco tuts. Nagina gruppa na duess vegnir legida sco bloc.",
    median:
      "probabilitad che dus participants respundan differentamain (dumonda mediana)",
    between: "da quest dissentiment è tranter las gruppas",
    chance: "fissan da spetgar mo per casualitad",
  },
  groups: {
    daily: "Utilisaziun quotidiana d’IA",
    lessThanDaily: "Pli darar che mintga di",
    under45: "Sut 45",
    age45to64: "45 fin 64",
    age45plus: "45 e dapli",
    age65plus: "65 e dapli",
    de: "Tudestg",
    fr: "Franzos",
    it: "Talian",
    en: "Englais",
    frIt: "Franzos e talian",
  },
  voices: {
    eyebrow: "Cun agens pleds",
    title: "Tge che las persunas speran da l’IA en Svizra",
    body: "La fin han las participantas ed ils participants cumplettà la frasa «Jau sper che…». La gronda part da las speranzas tracta quatter temas, mintgin en circa in quart da las respostas: IA etica, segira e fidabla; IA che nizzegia en la vita quotidiana e la lavur; IA che resta sut controlla umana; ed ina IA svizra che mantegna il pajais independent. Main ch’ina da diesch respostas exprima quitads.",
    mapNote:
      "La charta dumbra tut quels che han cumenzà il dialog, tenor chantun. Ils citats èn ina selecziun da la paraid publica, en la lingua en la quala els èn vegnids scrits.",
  },
  sample: {
    eyebrow: "Tgi che ha participà",
    title:
      "Tut ils chantuns, tschintg linguas e surtut utilisaders quotidians d’IA",
    started: "sesidas cumenzadas",
    analysed: "participants analisads",
    completed: "han terminà tut ils tschintg temas",
    cantons: "chantuns",
    languages: "linguas",
    gapTitle: "Participants cumparegliads cun la populaziun svizra",
    participants: "Participants",
    population: "Populaziun",
    gaps: {
      dailyAiUse: "Utiliseschan IA mintga di",
      age65plus: "65 onns e dapli",
      zurichRegion: "Abitan en la regiun da Turitg",
    },
    populationNote:
      "Populaziun: abitantas ed abitants da la Svizra da 18 onns e dapli; per l’utilisaziun d’IA, utilisaders d’internet svizzers da 14 onns e dapli.",
    caveat:
      "La mustra è fermamain orientada vers persunas che utiliseschan IA mintga di: 70% da las participantas e dals participants, cunter var 17% dals utilisaders d’internet svizzers. Persunas da 65 onns e dapli èn sutrepresentadas. Ils resultats èn ponderads tenor vegliadetgna e regiun, ma betg tenor utilisaziun d’IA.",
  },
  round2: {
    eyebrow: "Segunda runda",
    title: "Gidai nus a tadlar las vuschs che mancan",
    body: "En vista a l’AI Summit 2027 a Genevra vegn preparada ina segunda runda per cuntanscher quellas e quels che utiliseschan il pli pauc IA. Sche Vus pudais gidar nus a cuntanscher persunas che nus n’avain anc betg cuntanschì, sco Voss geniturs, Voss vischins u Vossa associaziun locala, u sche Vus avais commentaris davart il studi, scrivai a nus.",
    contact: "Scriver a hello@publicai.ch",
    tryTitle: "Empruvar il dialog en il fratemp",
    tryBody:
      "L’emprima runda è terminada, ma Vus pudais anc adina far il dialog per vesair co ch’el funcziuna. Vossas respostas vegnan memorisadas, ma na vegnan betg analisadas.",
  },
  source: "Funtauna: Duys et al. (2026), AI That Belongs to Us",
  quoteBy: "Participant, chantun {canton}",
  showData: "Mussar las datas",
  table: { answer: "Resposta", share: "Part", group: "Gruppa" },
  practice: {
    notice:
      "Emprova: l’emprima runda è terminada. Vossas respostas vegnan memorisadas, ma betg analisadas.",
    seeResults: "Guardar ils resultats",
  },
};

export const RESULTS_COPY: Record<SwissLocale, ResultsCopy> = {
  en,
  de,
  fr,
  it,
  rm,
};
