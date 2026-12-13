// Vos réalisations. Ajoutez un projet ici : il apparaît sur l'accueil et dans Réalisations.

import type { Lang } from "./translations";

export type Project = {
  id: number;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription?: string;
  images: string[];
  isVideo?: boolean;
  videoSrc?: string; // vidéo de démonstration (dans /public/videos/)
  poster?: string; // image affichée avant la lecture de la vidéo
  url?: string; // lien vers le site en ligne, si applicable
  highlights?: string[]; // 3 ou 4 points forts affichés sur la page Réalisations
  tags?: string[]; // technologies ou mots-clés
  // Versions anglaise et arabe des textes (champ vide = le français s'affiche)
  en?: ProjectTexts;
  ar?: ProjectTexts;
};

type ProjectTexts = {
  title?: string;
  category?: string;
  shortDescription?: string;
  highlights?: string[];
  tags?: string[];
};

// Renvoie le projet dans la langue choisie
export function localizeProject(p: Project, lang: Lang): Project {
  const texts = lang === "fr" ? undefined : p[lang];
  if (!texts) return p;
  return {
    ...p,
    title: texts.title ?? p.title,
    category: texts.category ?? p.category,
    shortDescription: texts.shortDescription ?? p.shortDescription,
    highlights: texts.highlights ?? p.highlights,
    tags: texts.tags ?? p.tags,
  };
}

export const projects: Project[] = [
  {
    id: 1,
    title: "HopeStock",
    category: "Logiciel de gestion avec IA",
    shortDescription:
      "Un logiciel de gestion de boutique qui fonctionne entièrement hors ligne, avec un assistant IA qui répond aux questions sur les ventes et le stock. Utilisé chaque jour par un client réel.",
    fullDescription:
      "HopeStock est une application de bureau conçue pour répondre aux vraies réalités du commerce de détail en Afrique — pas une adaptation d'un logiciel occidental, mais un outil pensé dès le départ pour ce contexte. Elle fonctionne entièrement hors-ligne : aucune connexion internet requise pour vendre, suivre son stock ou consulter ses finances, ce qui la rend fiable même dans les zones à connectivité limitée.\n\nDeux fonctionnalités reflètent particulièrement cette approche africaine : la gestion de la négociation de prix, pour accompagner la pratique courante du marchandage en boutique, et un système de crédit client pour les clients qui repartent avec un produit sans payer immédiatement et règlent plus tard.\n\nL'application intègre aussi un assistant IA consultable depuis le tableau de bord, capable de répondre en langage naturel à des questions sur les ventes, le stock ou les finances de la boutique.\n\nHopeStock n'est pas resté un projet de démonstration : l'application a été développée et déployée pour un client réel, une boutique d'informatique et d'électronique, qui l'utilise aujourd'hui au quotidien pour gérer ses ventes et son stock.\n\nParmi les autres fonctionnalités : historique des ventes mois par mois, système de retour produit, génération de reçus avec QR code, sauvegardes et export de rapports mensuels.",
    en: {
      category: "AI-powered management software",
      shortDescription:
        "Shop management software that works entirely offline, with an AI assistant that answers questions about sales and stock. Used every day by a real client.",
      highlights: [
        "Works entirely offline",
        "AI assistant that answers questions about sales and stock",
        "Handles price bargaining and customer credit",
        "Receipts with QR code and monthly reports",
      ],
      tags: ["Desktop app", "Built-in AI", "Offline"],
    },
    ar: {
      category: "برنامج تسيير بالذكاء الاصطناعي",
      shortDescription:
        "برنامج لتسيير المتاجر يعمل كليًا دون إنترنت، مع مساعد ذكي يجيب عن الأسئلة حول المبيعات والمخزون. يستخدمه عميل حقيقي كل يوم.",
      highlights: [
        "يعمل كليًا دون إنترنت",
        "مساعد ذكي يجيب عن المبيعات والمخزون",
        "تسيير المساومة والبيع بالدَّين",
        "إيصالات برمز QR وتقارير شهرية",
      ],
      tags: ["تطبيق حاسوب", "ذكاء اصطناعي مدمج", "دون إنترنت"],
    },
    highlights: [
      "Fonctionne entièrement hors ligne",
      "Assistant IA qui répond sur les ventes et le stock",
      "Gestion du marchandage et du crédit client",
      "Reçus avec QR code et rapports mensuels",
    ],
    tags: ["Application desktop", "IA intégrée", "Hors ligne"],
    images: [
      "/images/portfolio/hopestock-1.png",
      "/images/portfolio/hopestock-2.png",
      "/images/portfolio/hopestock-3.png",
      "/images/portfolio/hopestock-4.png",
      "/images/portfolio/hopestock-5.png",
      "/images/portfolio/hopestock-6.png",
      "/images/portfolio/hopestock-7.png",
      "/images/portfolio/hopestock-8.png",
      "/images/portfolio/hopestock-9.png",
      "/images/portfolio/hopestock-10.png",
    ],
    // Vidéo de démonstration réelle (fichiers dans /public/videos/)
    videoSrc: "/videos/hopestock-demo.mp4",
    poster: "/videos/hopestock-demo-poster.jpg",
    // Pas d'url : application desktop, pas de site web à visiter
  },
  {
    id: 4,
    title: "Archives intelligentes",
    category: "Numérisation d'archives avec IA",
    shortDescription:
      "Des documents scannés ou photographiés sont redressés, lus en français et en arabe, classés automatiquement, puis retrouvés en une seconde en tapant un nom ou un mot.",
    fullDescription:
      "Archives intelligentes transforme des documents papier (factures, attestations, contrats, courriers, procès-verbaux) en archives numériques que l'on retrouve instantanément.\n\nUne simple photo prise au téléphone suffit : l'image est remise à plat et redressée, même si le document a été photographié de travers ou à l'envers, puis les ombres sont effacées. Le texte est ensuite lu en français et en arabe, et le type et la date de chaque document sont détectés automatiquement.\n\nLa recherche retrouve un document en quelques millisecondes à partir d'un nom ou d'un mot, même avec une faute de frappe, et se filtre par type, par langue et par année. Le système peut fonctionner entièrement hors ligne, dans les locaux du client : les documents ne quittent jamais l'organisation.\n\nPensé pour les administrations, les écoles, les cliniques, les cabinets d'avocats et les entreprises qui accumulent des archives papier.",
    en: {
      title: "Smart Archives",
      category: "AI-powered archive digitization",
      shortDescription:
        "Scanned or photographed documents are straightened, read in French and Arabic, classified automatically, then found in a second by typing a name or a word.",
      highlights: [
        "Reads French and Arabic",
        "Tilted or upside-down photos straightened automatically",
        "Document type and date detected automatically",
        "Search in milliseconds, even with a typo",
      ],
      tags: ["OCR", "Smart search", "Offline"],
    },
    ar: {
      category: "رقمنة الأرشيف بالذكاء الاصطناعي",
      shortDescription:
        "وثائق ممسوحة ضوئيًا أو مصوَّرة تُقوَّم وتُقرأ بالفرنسية والعربية وتُصنَّف تلقائيًا، ثم يُعثر عليها في ثانية بكتابة اسم أو كلمة.",
      highlights: [
        "قراءة الفرنسية والعربية",
        "تقويم الصور المائلة أو المقلوبة تلقائيًا",
        "التعرّف التلقائي على نوع الوثيقة وتاريخها",
        "بحث في أجزاء من الثانية رغم الأخطاء الإملائية",
      ],
      tags: ["قراءة آلية للنصوص", "بحث ذكي", "دون إنترنت"],
    },
    highlights: [
      "Lecture du français et de l'arabe",
      "Photos de travers ou à l'envers remises droites",
      "Type et date du document détectés automatiquement",
      "Recherche en millisecondes, même avec une faute de frappe",
    ],
    tags: ["OCR", "Recherche intelligente", "Hors ligne"],
    images: [
      "/images/portfolio/archives-1.png",
      "/images/portfolio/archives-2.png",
      "/images/portfolio/archives-3.png",
      "/images/portfolio/archives-4.png",
      "/images/portfolio/archives-5.png",
    ],
    // Vidéo de démonstration réelle (fichiers dans /public/videos/)
    videoSrc: "/videos/archives-demo.mp4",
    poster: "/videos/archives-demo-poster.jpg",
  },
  {
    id: 7,
    title: "Assistant de commandes WhatsApp",
    category: "Chatbot WhatsApp",
    shortDescription:
      "Le client écrit « Bonjour » sur WhatsApp, choisit ses produits, voit son panier en FCFA et confirme sa commande. Le commerçant la reçoit aussitôt, avec le contact du client. Aucune application à installer.",
    fullDescription:
      "Assistant de commandes WhatsApp permet à une boutique de prendre des commandes 24 h sur 24, sans aucune application à installer.\n\nLe client écrit « Bonjour » : le menu de la boutique s'affiche aussitôt. Il choisit une catégorie, un produit et la quantité, puis voit son panier avec le total en FCFA. Pour commander, il indique son nom et son quartier, vérifie le récapitulatif et confirme.\n\nAu même moment, le commerçant reçoit sur son propre WhatsApp une notification « Nouvelle commande » avec le détail, le total et le contact du client pour organiser la livraison.\n\nPensé pour les commerces qui vendent déjà sur WhatsApp.",
    en: {
      title: "WhatsApp Ordering Assistant",
      category: "WhatsApp chatbot",
      shortDescription:
        "The customer writes “Hello” on WhatsApp, picks products, sees the basket in FCFA and confirms the order. The shopkeeper receives it instantly, with the customer's contact. No app to install.",
      highlights: [
        "Menu, categories and basket inside WhatsApp",
        "Prices in FCFA, total calculated automatically",
        "The shopkeeper receives the order with the customer's contact",
        "No app to install",
      ],
      tags: ["WhatsApp Business", "Chatbot", "Orders"],
    },
    ar: {
      title: "مساعد الطلبات على واتساب",
      category: "روبوت محادثة واتساب",
      shortDescription:
        "يكتب العميل «مرحبًا» على واتساب، ويختار منتجاته، ويرى سلته بالفرنك الإفريقي ويؤكد طلبه. يتلقاه التاجر فورًا مع بيانات اتصال العميل. دون تثبيت أي تطبيق.",
      highlights: [
        "القائمة والأصناف والسلة داخل واتساب",
        "أسعار بالفرنك الإفريقي والمجموع يُحسب تلقائيًا",
        "يتلقى التاجر الطلب مع رقم العميل",
        "لا حاجة لتثبيت أي تطبيق",
      ],
      tags: ["واتساب بزنس", "روبوت محادثة", "الطلبات"],
    },
    highlights: [
      "Menu, catégories et panier directement dans WhatsApp",
      "Prix en FCFA, total calculé automatiquement",
      "Le commerçant reçoit la commande avec le contact du client",
      "Aucune application à installer",
    ],
    tags: ["WhatsApp Business", "Chatbot", "Commandes"],
    images: ["/images/portfolio/bot-whatsapp-demo-poster.jpg"],
    videoSrc: "/videos/ZakiCortex-Bot-WhatsApp-demo.mp4",
    poster: "/images/portfolio/bot-whatsapp-demo-poster.jpg",
  },
  {
    id: 6,
    title: "Comptage de personnes et de véhicules",
    category: "Vision par ordinateur",
    shortDescription:
      "À partir d'une simple vidéo, le système compte automatiquement les piétons, les deux-roues et les véhicules qui franchissent une ligne, dans un sens ou dans l'autre, et fournit un tableau heure par heure. Tout fonctionne sur l'ordinateur, sans internet.",
    fullDescription:
      "Comptage de personnes et de véhicules transforme une simple vidéo de caméra ou de téléphone en chiffres exploitables.\n\nOn choisit la vidéo, on place une ligne de passage sur l'image (horizontale ou verticale), puis le système détecte et suit chaque piéton, deux-roues et véhicule, et le compte quand il franchit la ligne, dans un sens ou dans l'autre. Une personne sur une moto n'est pas comptée comme un piéton.\n\nLes résultats s'affichent aussitôt : compteurs d'entrées et de sorties, vidéo annotée, et tableau par tranche d'une heure, de 15 minutes ou d'une minute, exportable pour Excel (CSV).\n\nTout est calculé sur l'ordinateur, sans internet. Aucune reconnaissance faciale n'est utilisée.\n\nPensé pour les commerces, les mairies et les transporteurs qui veulent mesurer leur fréquentation ou leur trafic.",
    en: {
      title: "People and Vehicle Counting",
      category: "Computer vision",
      shortDescription:
        "From a simple video, the system automatically counts pedestrians, two-wheelers and vehicles crossing a line, in either direction, and produces an hour-by-hour table. Everything runs on the computer, without internet.",
      highlights: [
        "Counts pedestrians, two-wheelers and vehicles",
        "Entries and exits, in both directions",
        "Hour-by-hour table, ready for Excel",
        "100% offline, no facial recognition",
      ],
      tags: ["Computer vision", "Detection and tracking", "Offline"],
    },
    ar: {
      title: "عدّ الأشخاص والمركبات",
      category: "الرؤية الحاسوبية",
      shortDescription:
        "انطلاقًا من فيديو بسيط، يعدّ النظام تلقائيًا المشاة والدراجات والمركبات التي تعبر خطًا، في الاتجاهين، ويقدّم جدولًا ساعةً بساعة. كل شيء يعمل على الحاسوب دون إنترنت.",
      highlights: [
        "عدّ المشاة والدراجات والمركبات",
        "الدخول والخروج في الاتجاهين",
        "جدول ساعة بساعة جاهز لبرنامج Excel",
        "يعمل دون إنترنت 100٪ وبلا تعرّف على الوجوه",
      ],
      tags: ["الرؤية الحاسوبية", "الكشف والتتبّع", "دون إنترنت"],
    },
    highlights: [
      "Compte les piétons, les deux-roues et les véhicules",
      "Entrées et sorties, dans les deux sens",
      "Tableau heure par heure, prêt pour Excel",
      "100 % hors ligne, aucune reconnaissance faciale",
    ],
    tags: ["Vision par ordinateur", "Détection et suivi", "Hors ligne"],
    images: ["/images/portfolio/comptage-demo-poster.jpg"],
    videoSrc: "/videos/ZakiCortex-Comptage-demo.mp4",
    poster: "/images/portfolio/comptage-demo-poster.jpg",
  },
  {
    id: 5,
    title: "Assistant IA interne sécurisé",
    category: "IA sur vos documents internes",
    shortDescription:
      "Les employés posent leurs questions avec leurs propres mots. L'assistant répond à partir des documents internes de l'institution, en citant le document et la page. Tout reste sur l'ordinateur de l'institution : rien ne part sur Internet.",
    fullDescription:
      "Assistant IA interne sécurisé donne au personnel une réponse immédiate sur les procédures, les règlements et les tarifs de l'institution, sans fouiller dans des dizaines de PDF.\n\nL'accès est protégé par mot de passe. L'employé pose sa question en langage courant ; en quelques secondes, l'assistant répond à partir des documents internes indexés et cite sa source : le nom du document et la page exacte. Un clic ouvre la page du PDF avec le passage surligné, pour vérifier soi-même.\n\nSi l'information n'existe pas dans les documents, l'assistant le dit au lieu d'inventer une réponse. Le modèle d'IA tourne en local : aucune donnée ne quitte les bureaux.\n\nPensé pour les banques, les institutions de microfinance, les administrations et toute organisation qui gère des documents confidentiels.",
    en: {
      title: "Secure Internal AI Assistant",
      category: "AI on your internal documents",
      shortDescription:
        "Employees ask questions in their own words. The assistant answers from the institution's internal documents, citing the document and the page. Everything stays on the institution's computer: nothing is sent to the internet.",
      highlights: [
        "Answers drawn only from your documents, with source and page",
        "The exact passage highlighted in the PDF, in one click",
        "Says clearly when the information does not exist",
        "100% local, password-protected access",
      ],
      tags: ["Generative AI", "Document search", "100% local"],
    },
    ar: {
      category: "ذكاء اصطناعي على وثائقكم الداخلية",
      shortDescription:
        "يطرح الموظفون أسئلتهم بكلماتهم الخاصة، فيجيب المساعد انطلاقًا من الوثائق الداخلية للمؤسسة مع ذكر الوثيقة والصفحة. كل شيء يبقى على حاسوب المؤسسة: لا شيء يُرسَل إلى الإنترنت.",
      highlights: [
        "إجابات مأخوذة من وثائقكم فقط، مع المصدر والصفحة",
        "المقطع المطلوب مظلَّل في ملف PDF بنقرة واحدة",
        "يقول بوضوح عندما لا توجد المعلومة",
        "يعمل محليًا 100٪ ودخوله محمي بكلمة مرور",
      ],
      tags: ["ذكاء اصطناعي توليدي", "بحث في الوثائق", "محلي 100٪"],
    },
    highlights: [
      "Réponses tirées uniquement de vos documents, avec la source et la page",
      "Le passage exact surligné dans le PDF, en un clic",
      "Dit clairement quand l'information n'existe pas",
      "100 % local, accès protégé par mot de passe",
    ],
    tags: ["IA générative", "Recherche documentaire", "100 % local"],
    images: [
      "/images/portfolio/assistant-1.jpg",
      "/images/portfolio/assistant-2.jpg",
      "/images/portfolio/assistant-3.jpg",
      "/images/portfolio/assistant-4.jpg",
      "/images/portfolio/assistant-5.jpg",
    ],
    // Vidéo de démonstration réelle (fichiers dans /public/videos/)
    videoSrc: "/videos/assistant-ia-demo.mp4",
    poster: "/videos/assistant-ia-demo-poster.jpg",
  },
  {
    id: 8,
    title: "Analyse et prévision",
    category: "Tableaux de bord et prévisions",
    shortDescription:
      "Vos ventes, vos stocks ou vos programmes deviennent un tableau de bord clair, avec des prévisions, pour décider à partir de chiffres plutôt que de fichiers Excel éparpillés.",
    fullDescription:
      "Analyse et prévision transforme les données d'une organisation (ventes, stocks, programmes) en tableaux de bord lisibles et en prévisions.\n\nAu lieu de fichiers Excel dispersés, le responsable voit en un coup d'œil où en est son activité et ce qui va probablement se passer ensuite, pour anticiper et décider sur des chiffres.\n\nPensé pour les commerces, les ONG et les organisations qui accumulent des données sans pouvoir les exploiter.",
    en: {
      title: "Analytics and Forecasting",
      category: "Dashboards and forecasts",
      shortDescription:
        "Your sales, stock or programs become a clear dashboard, with forecasts, so you decide from figures instead of scattered Excel files.",
      highlights: [
        "Clear dashboards built from your own data",
        "Forecasts to anticipate what comes next",
        "Decisions based on figures",
        "Replaces scattered Excel files",
      ],
      tags: ["Dashboard", "Forecasting", "Data"],
    },
    ar: {
      title: "التحليل والتوقع",
      category: "لوحات متابعة وتوقعات",
      shortDescription:
        "تتحوّل مبيعاتكم ومخزونكم وبرامجكم إلى لوحة متابعة واضحة مع توقعات، لتقرّروا انطلاقًا من الأرقام لا من ملفات Excel المتفرقة.",
      highlights: [
        "لوحات متابعة واضحة مبنية على بياناتكم",
        "توقعات لاستباق ما سيحدث",
        "قرارات مبنية على الأرقام",
        "بديل عن ملفات Excel المتفرقة",
      ],
      tags: ["لوحة متابعة", "التوقع", "البيانات"],
    },
    highlights: [
      "Tableaux de bord clairs, construits sur vos propres données",
      "Prévisions pour anticiper la suite",
      "Des décisions fondées sur des chiffres",
      "Fini les fichiers Excel éparpillés",
    ],
    tags: ["Tableau de bord", "Prévision", "Données"],
    images: ["/images/portfolio/analyse-prevision-demo-poster.jpg"],
    videoSrc: "/videos/analyse-prevision-demo.mp4",
    poster: "/images/portfolio/analyse-prevision-demo-poster.jpg",
  },
  {
    id: 2,
    title: "Jeff Computer",
    category: "Site e-commerce",
    shortDescription:
      "Boutique en ligne d'ordinateurs portables reconditionnés : catalogue filtrable par marque, fiches produits claires et prix affichés en FCFA.",
    fullDescription:
      "Jeff Computer est un site e-commerce développé pour un vendeur d'ordinateurs portables reconditionnés, aujourd'hui en ligne et utilisé activement pour présenter et vendre ses produits.\n\nLe site met l'accent sur la clarté de l'offre : chaque ordinateur est présenté avec ses caractéristiques techniques essentielles (processeur, RAM, stockage, écran) et son prix directement affiché en FCFA, sans étape cachée. Un système de filtre par catégorie (marques HP, Dell, Lenovo...) permet aux visiteurs de retrouver rapidement le modèle qui correspond à leur besoin et à leur budget.\n\nUne barre de recherche, un bouton de contact direct toujours visible et une fiche produit extensible (\"Voir plus\") complètent l'expérience pour faciliter la prise de contact et la conversion, même pour des visiteurs peu familiers avec les achats en ligne.",
    en: {
      category: "E-commerce website",
      shortDescription:
        "Online store for refurbished laptops: catalog filterable by brand, clear product pages and prices shown in FCFA.",
      highlights: ["Catalog filterable by brand", "Prices shown in FCFA", "Direct contact always visible"],
      tags: ["E-commerce", "Responsive", "SEO"],
    },
    ar: {
      category: "متجر إلكتروني",
      shortDescription:
        "متجر إلكتروني لحواسيب محمولة مُجدَّدة: كتالوج مصنَّف حسب العلامة، صفحات منتجات واضحة وأسعار بالفرنك الإفريقي.",
      highlights: ["كتالوج مصنَّف حسب العلامة", "أسعار بالفرنك الإفريقي", "تواصل مباشر ظاهر دائمًا"],
      tags: ["تجارة إلكترونية", "متجاوب مع الهاتف", "SEO"],
    },
    highlights: [
      "Catalogue filtrable par marque",
      "Prix affichés en FCFA",
      "Contact direct toujours visible",
    ],
    tags: ["E-commerce", "Responsive", "SEO"],
    images: [
      "/images/portfolio/jeffcomputer-1.png",
      "/images/portfolio/jeffcomputer-2.png",
      "/images/portfolio/jeffcomputer-3.png",
    ],
    url: "https://vente-ordinateur-jeff.vercel.app/",
  },
  {
    id: 3,
    title: "URCHINGE",
    category: "Site vitrine scientifique",
    shortDescription:
      "Site d'un laboratoire de recherche en chimie : projets, équipe et équipements, avec une recherche filtrable par statut et par domaine.",
    fullDescription:
      "URCHINGE est le site vitrine développé pour un laboratoire de recherche en chimie, conçu pour refléter son sérieux scientifique et faciliter la découverte de ses travaux par des partenaires, chercheurs ou étudiants.\n\nLe cœur du site est sa section Projets de Recherche : chaque projet est présenté avec sa durée, le nombre de chercheurs impliqués, son domaine (chimie organique, etc.), son statut d'avancement et ses partenaires institutionnels (comme le CNRS ou l'Université de Paris). Une recherche par mot-clé et des filtres par statut et par domaine permettent de naviguer facilement dans l'ensemble des recherches menées.\n\nLe site regroupe aussi les sections Équipe, Équipement et Actualités, donnant une vue complète et professionnelle de l'activité du laboratoire — un outil de crédibilité autant qu'une vitrine.",
    en: {
      category: "Scientific showcase website",
      shortDescription:
        "Website for a chemistry research laboratory: projects, team and equipment, with search filterable by status and field.",
      highlights: ["Filterable research projects", "Team and equipment presentation", "News section"],
      tags: ["Institutional website", "Research", "Filters"],
    },
    ar: {
      category: "موقع علمي مؤسساتي",
      shortDescription:
        "موقع مختبر بحث في الكيمياء: المشاريع والفريق والتجهيزات، مع بحث مصنَّف حسب الحالة والمجال.",
      highlights: ["مشاريع بحث قابلة للتصفية", "تقديم الفريق والتجهيزات", "قسم الأخبار"],
      tags: ["موقع مؤسساتي", "بحث علمي", "تصفية"],
    },
    highlights: [
      "Projets de recherche filtrables",
      "Présentation de l'équipe et des équipements",
      "Section actualités",
    ],
    tags: ["Site institutionnel", "Recherche", "Filtres"],
    images: [
      "/images/portfolio/urchinge-1.png",
      "/images/portfolio/urchinge-2.png",
    ],
    url: "https://lab-tmp.vercel.app/",
  },
];