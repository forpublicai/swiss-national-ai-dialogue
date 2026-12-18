import type { SnadWallEntry } from "../types";

// Snapshot of the live site on 2026-12-18: every session that picked a canton,
// so it counts more people than the paper analysed (1,314).
export const ROUND_1_CANTON_COUNTS: { canton: string; count: number }[] = [
  { canton: "AG", count: 116 },
  { canton: "AI", count: 1 },
  { canton: "AR", count: 17 },
  { canton: "BE", count: 233 },
  { canton: "BL", count: 55 },
  { canton: "BS", count: 55 },
  { canton: "FR", count: 36 },
  { canton: "GE", count: 127 },
  { canton: "GL", count: 9 },
  { canton: "GR", count: 40 },
  { canton: "JU", count: 4 },
  { canton: "LU", count: 78 },
  { canton: "NE", count: 15 },
  { canton: "non-ch", count: 76 },
  { canton: "NW", count: 3 },
  { canton: "OW", count: 4 },
  { canton: "SG", count: 109 },
  { canton: "SH", count: 18 },
  { canton: "SO", count: 32 },
  { canton: "SZ", count: 34 },
  { canton: "TG", count: 41 },
  { canton: "TI", count: 96 },
  { canton: "UR", count: 6 },
  { canton: "VD", count: 176 },
  { canton: "VS", count: 30 },
  { canton: "ZG", count: 35 },
  { canton: "ZH", count: 540 },
];

// The approved, featured closing quotes the live quote wall showed on 2026-12-18.
export const ROUND_1_QUOTES: SnadWallEntry[] = [
  {
    canton: "VD",
    locale: "en",
    text: "I hope our Swiss AI integrates our Swiss liberal values—efficient, precise, slightly too careful, detail-oriented, and with no meddling in my business. I haven’t seen AI do that yet; current AIs are Californian in their values, overstepping constantly, trying to convince you, often sneakily, or sometimes just flamboyant in their otherness. There is no AI with this Swiss vibe I just described.",
  },
  {
    canton: "BL",
    locale: "en",
    text: "I hope that the knowledge commons will stay healthy and protected in the process of developing responsible AI in Switzerland and worldwide.",
  },
  {
    canton: "ZH",
    locale: "en",
    text: "I hope that AI unleashed an era of universal prosperity",
  },
  {
    canton: "TI",
    locale: "it",
    text: "Spero che…arrivi presto e funzioni bene",
  },
  {
    canton: "GE",
    locale: "fr",
    text: "J'espère que l IA ne restera qu un outil",
  },
  {
    canton: "LU",
    locale: "de",
    text: "Ich hoffe, dass KI in der Schweiz zur Lösung von gesellschaftlichen Themen eingesetzt wird und nicht nur zur Gewinnmaximierung.",
  },
  {
    canton: "SG",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz den Anschluss im KI Bereich nicht verpasst.",
  },
  { canton: "TI", locale: "en", text: "I hope that AI will bring prosperity" },
  {
    canton: "ZH",
    locale: "en",
    text: "I hope Switzerland can provide a safe and stable, reliable AI for residents.",
  },
  {
    canton: "SG",
    locale: "de",
    text: "die KI sich nie gegen die Menschheit wendet.",
  },
  {
    canton: "SG",
    locale: "de",
    text: "Ich hoffe, dass…wir uns von den KI-Erzählungen des Silicons Valley und der grossen Anbieter nicht blenden lassen, sondern die KI verantwortungsvoll auf Basis unserer demokratischen Werte nutzen können. KI soll nicht von  den Technolibertären Milliardären dominiert werden, sondern von unten nach oben, wie wir das in der Schweiz tun.",
  },
  { canton: "TG", locale: "de", text: "Ich hoffe, dass die KI fair bleibt." },
  {
    canton: "LU",
    locale: "en",
    text: "I hope that we can strike the right balance between usefulness and regulation of the AI for our citizens.",
  },
  {
    canton: "VD",
    locale: "en",
    text: "I hope that it will be safe, transparent and sufficiently regulated.",
  },
  {
    canton: "VD",
    locale: "en",
    text: "I hope that… responsible construction of data centres is more carefully scrutinised in CH as are the links between AI, corporate use, and the financial systems in CH.",
  },
  {
    canton: "ZH",
    locale: "en",
    text: "I hope that Switzerland can develop sufficient capabilities to ensure critical software, legislation, etc, is built and audited by a capable and trusted AI, provably without bias or backdoors.",
  },
  {
    canton: "BS",
    locale: "en",
    text: "to have a reliable tool, as powerful as the main ones from today but with all the privacy and data protection from Switzerland",
  },
  {
    canton: "non-ch",
    locale: "en",
    text: "I hope that it can be useful, ethical and responsible not only for Switzerland, but act as a governance role model for the world.",
  },
  {
    canton: "BE",
    locale: "en",
    text: "I hope that… AI tools become helpful resources for all, bridging divides rather than creating them",
  },
  {
    canton: "VD",
    locale: "fr",
    text: "Que l IA et l humain travaillent main dans la main",
  },
  {
    canton: "SG",
    locale: "en",
    text: "If you find a majority the question was not detailed enough",
  },
  {
    canton: "BS",
    locale: "de",
    text: "Ich hoffe, dass die KI zwischen Fakten und Meinungen unterscheiden kann und diese entsprechend kennzeichnet.",
  },
  {
    canton: "TI",
    locale: "en",
    text: "I hope that AI will be available for all Swiss citizens,  making their life better.",
  },
  {
    canton: "TI",
    locale: "it",
    text: "Spero che… la Svizzera sappia creare una AI affidabile e rispettosa della privacy degli utenti.",
  },
  {
    canton: "non-ch",
    locale: "de",
    text: "Ich hoffe, dass…KI zu signifikanten Fortschritten in der Medizin, in Umwelttechnologien und in anderen Forschungsgebieten führt und auch zu mehr sozialer Gerechtigkeit.",
  },
  {
    canton: "ZH",
    locale: "en",
    text: "I hope that the connections and conversations over Swiss{ai}Weeks lead to a strong AI Summit in Geneva!",
  },
  {
    canton: "BS",
    locale: "en",
    text: "I hope that it will provide strategic independence from the US while staying ecologically sustainable.",
  },
  {
    canton: "LU",
    locale: "en",
    text: "I hope that Swiss AI can become on par with the other current leaders - or even better as time goes on. We got everything we need to make it a world success.!",
  },
  {
    canton: "BL",
    locale: "de",
    text: "Ich hoffe, dass wir selbstbestimmt KI Technologie nutzen und nicht zu getriebenen werden.",
  },
  {
    canton: "BL",
    locale: "en",
    text: "I hope that Switzerland can be an example on how to responsibly engage with AI, and be brave enough to take time for proper due diligence",
  },
  {
    canton: "BE",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz  unabhängiger wird von Tech Giganten mit sexistischen Vorgehensweisen und stattdessen eigene Lösungen bietet,",
  },
  {
    canton: "AR",
    locale: "de",
    text: "Ich hoffe, dass die KI tatsächlich einen Mehrwert für die Schweizer Bevölkerung hat und nicht nur von wirtschaftlichen Interessen gepusht wird.",
  },
  { canton: "BE", locale: "en", text: "I hope that… AI serves everybofy" },
  {
    canton: "TG",
    locale: "de",
    text: "Ich hoffe, dass…eine energiesparsame KI entwickelt wird, die den bewussten Umgang mit ihr fördert und bei der Fakten und Wissenschaft als Wissen beigezogen und Slop vermieden wird, und bei der die Daten und Programmierung in der Schweiz liegen und öffentlich kontrolliert sind.",
  },
  {
    canton: "BE",
    locale: "en",
    text: "I hope that it can make AI more ethical, more sustainable and accessible to everyone.",
  },
  {
    canton: "GR",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz aktiv mitgestaltet und den Anschluss nicht verpasst",
  },
  {
    canton: "AG",
    locale: "de",
    text: "Ich hoffe, dass KI uns Menschen dient und nicht umgekehrt.",
  },
  { canton: "ZG", locale: "de", text: "Es hat nicht überall Arbeitslose." },
  {
    canton: "LU",
    locale: "de",
    text: "uns die KI den Alltag erleichtert und wir die Kontrolle behalten; ich hoffe auf eine vertrauensvolle, sichere KI sowie Zusammenarbeit ohne Schnittstellen, besonders weil mich aktuell noch das Abtippen von Formularen und das Führen von Telefonnotizen besonders belastet.",
  },
  {
    canton: "BS",
    locale: "en",
    text: "Switzerland can develop its own state of the art AI model that can be used instead of the American or Chinese models.",
  },
  {
    canton: "ZG",
    locale: "de",
    text: "KI-Infrastruktur, insb. Datacenter und Strom wird von Bund finanziert. Vergleichbar mit dem nationalen Strassennetz.",
  },
  {
    canton: "VS",
    locale: "de",
    text: "Ich hoffe, dass Sie die Balance finden - zwischen Swissness und Weltoffenheit, zwischen Kontrolle und Fortschritt. Ich wünsche mir und Ihnen gutes Gleichgewicht!",
  },
  {
    canton: "AG",
    locale: "en",
    text: "I hope that…Switzerland becomes a global leader in responsible, transparent, and ethical AI.",
  },
  {
    canton: "AG",
    locale: "de",
    text: "Ich hoffe, dass wir eine KI mit unseren schweizer Werte haben. Unabhängig von Tech-Oligarchen sind und für unsere Kinder eine digitale souveräne Schweiz aufbauen können.",
  },
  {
    canton: "SO",
    locale: "de",
    text: "Ich hoffe, dass Schweizer KI ein Vorzeigemodell für ethische Modelle wird",
  },
  {
    canton: "GE",
    locale: "en",
    text: "I hope that Switzerland is a pioneer in leading the most secure sovereign ethical AI Governance frameworks which can be adapted by local regions around the globe to enhance human experience with speed of Agentic architecture controlled by Security Guardrails and Human intelligence.  - Shriram Lakshmanan",
  },
  {
    canton: "SZ",
    locale: "en",
    text: "I hope that…Apertus will be an inclusive, value-based AI and that Switzerland will set a standard with that.",
  },
  {
    canton: "FR",
    locale: "en",
    text: "I hope that…we can find a way to optimize our own AI in Switzerland and advance forward to better self digital and technology development, but also to keep it coherent, fair and not replacing people's work",
  },
  {
    canton: "GR",
    locale: "de",
    text: "Ich hoffe, dass die KI zu einem Werkzeug wird, das die Demokratie in der Schweiz stärkt.",
  },
  {
    canton: "BL",
    locale: "de",
    text: "Ich hoffe, dass…wir in der CH ein sicheres und leistungsfähiges KI Modell, dass die Produktivität in der Schweiz erhöhen kann.",
  },
  {
    canton: "AG",
    locale: "en",
    text: "That Switzerland's AI remains open and trustworthy enough to protect people — because the future of humanity should not depend on systems no one can inspect.",
  },
  {
    canton: "GR",
    locale: "de",
    text: "Ich hoffe, dass e die Schweiz hier vollgas gibt",
  },
  {
    canton: "FR",
    locale: "en",
    text: "I hope that it will truly help to improve Switzerland as a whole",
  },
  {
    canton: "ZG",
    locale: "de",
    text: "dass sie eigenständig und unabhängig betrieben werden kann",
  },
  {
    canton: "GE",
    locale: "en",
    text: "I hope thatI hope Switzerland builds AI that is open by design, secure by default, and accountable throughout its lifecycle. Apertus has the potential to demonstrate that frontier AI can combine technical excellence with transparency, reproducibility, robust evaluation, and meaningful public oversight. Open models should accelerate scientific collaboration and innovation while embedding safeguards, human rights, privacy, and security from the start. If done well, Switzerland can establish a global reference model for trustworthy public AI—one that strengthens democratic resilience, serves the…",
  },
  {
    canton: "GR",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz mit anderen Ländern in Europa zusammen eine KI entwickelt, die die beteiligten Länder stärkt. Alleingänge sind nicht zielführend.",
  },
  {
    canton: "SZ",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz weltweit zum Vorbild für vertrauenswürdige, sichere und menschenzentrierte KI wird.",
  },
  {
    canton: "ZG",
    locale: "de",
    text: "Ich hoffe, dass wir einen menschlichen und ethisch vertretbaren Umgang mit der Technologie finden.",
  },
  {
    canton: "VS",
    locale: "en",
    text: "Ich hoffe, dass die Schweiz für die zukünftige technologische Unabhängigkeit notwendige Investitionen in KI-Modelle und Infrastruktur tätigt und unsere starken Werte in der AI-Governance verankert (demokratisch, neutral, präzis ...)",
  },
  {
    canton: "SO",
    locale: "de",
    text: "Ich hoffe, dass die Schweiz in Zukunft eine leistungsfähige und vom Ausland unabhängige KI hat, welche Schweizerinnen und Schweizer im Alltag begleitet und unterstützt.",
  },
  {
    canton: "TG",
    locale: "de",
    text: "KI arbeitet nicht gegen, sondern mit und für uns.",
  },
  {
    canton: "GE",
    locale: "fr",
    text: "J'espère que…ça ne sera pas comme AIchat, ChatGPT ou encore MeraAI, \nÇa bug tout le temps, ils tiennent des informations vieilles comme le monde, quand on demande une adresse elles se mélangent les pinceaux. \nQuand je leurs demande une mise en page en leur donnant tous les détails précis, il faut au moins une 10aine d'aperçus pour sortir ce que je veux... Bref, une catastrophe totale .",
  },
  {
    canton: "NE",
    locale: "it",
    text: "Spero che La Svizzera rimanga sempre indipendente…",
  },
  {
    canton: "VS",
    locale: "it",
    text: "Spero che la Svizzera riesca a creare un'AI sicura e aperta autonoma dalle AI americane",
  },
  {
    canton: "FR",
    locale: "fr",
    text: "J'espère que…qu ´elle nous apprenne à devenir meilleur…",
  },
  {
    canton: "NE",
    locale: "fr",
    text: "J'espère que l'IA Suisse sera concurrentielle, puissante et souveraine.",
  },
  {
    canton: "TG",
    locale: "de",
    text: "die KI nicht programmiert wird, um die Menschen zu manipulieren und zu missbrauchen",
  },
  {
    canton: "NE",
    locale: "fr",
    text: "J'espère que l'IA va disparaître et que le progrès va se détouré d'une prétendue \"productivité\" qui brûle nos ressources encore plus rapidement.",
  },
  {
    canton: "SH",
    locale: "de",
    text: "Ich hoffe, dass KI im Mass angewendet wird",
  },
  { canton: "SZ", locale: "en", text: "That we get it right" },
  {
    canton: "NE",
    locale: "en",
    text: "AI should mostly be applied to useful activities.",
  },
];
