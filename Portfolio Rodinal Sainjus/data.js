/* ============================================================
   Contenu du portfolio : modifie ce fichier pour mettre à jour
   le site sans toucher au reste du code.
   ============================================================ */
window.SITE = {
  name: "Rodinal Sainjus",
  short: "R. Sainjus",
  role: "Étudiant en BTS SIO, option SISR",
  about:
    "Étudiant en BTS SIO option SISR au Lycée André Malraux, au Mans. Titulaire d’un Bac Pro Systèmes Numériques option RISC (Réseaux Informatiques et Systèmes Communicants), où j’ai abordé les télécommunications et les réseaux, j’ai choisi le BTS SIO par passion pour aller plus loin : administrer et sécuriser l’infrastructure qui relie les systèmes communicants.",
  facts: [
    ["BTS SIO", "option SISR"],
    ["Bac Pro", "Systèmes numériques"],
    ["3 stages", "support & cybersécurité"],
  ],
  lead: "Un système fiable, c’est d’abord un réseau bien pensé et protégé.",
  rows: [
    "RÉSEAUX SYSTÈMES RÉSEAUX SYSTÈMES RÉSEAUX",
    "SÉCURITÉ SUPPORT SÉCURITÉ SUPPORT SÉCURITÉ",
    "WINDOWS CISCO VLAN WINDOWS CISCO VLAN WINDOWS",
  ],
  email: "sainjusrodinal1@gmail.com",
  socials: [
    ["LinkedIn", "https://www.linkedin.com/in/rodinal-sainjus-399064393/"],
    ["GitHub", "https://github.com/sainjusrodinal1-crypto"],
  ],
  // Fichiers téléchargeables (dans le dossier assets/)
  cv: "assets/CV-Sainjus_Rodinal.pdf",
  cvPreview: "assets/cv-apercu.png", // image de la page du CV, toujours visible (même sur téléphone)
  xlsx: "assets/TableauCompetence-Sainjus_Rodinal.xlsx",
};

/* Compétences : [titre, détail, couleur de fond, couleur du texte, fiche détaillée {img, desc, links}] */
window.SKILLS = [
  ["Réseaux", "VLAN, routage inter-VLAN, Cisco Packet Tracer", "#3d4dff", "#fff",
    {"img": "assets/competences/reseaux.svg", "desc": "Lors de mon évaluation de routage du 13/05/2026, j’ai reproduit sur Cisco Packet Tracer un réseau découpé en VLAN. Chaque VLAN est un réseau séparé ; le routeur leur permet de communiquer entre eux : c’est le routage inter-VLAN. J’ai nommé les équipements (postes avec mes initiales, switch à mon prénom, routeur à mon nom), configuré les adresses IP et vérifié que des postes de VLAN différents communiquent.\n\nDans la même évaluation, j’ai dépanné deux maquettes : mauvaises passerelles sur les postes, route statique manquante entre deux routeurs, mauvaises adresses IP. Une fois corrigées, chaque poste atteint son serveur web.\n\nCommandes clés du routage inter-VLAN :\n• vlan 10 : crée le VLAN 10 sur le switch\n• switchport access vlan 10 : place un port dans le VLAN 10\n• switchport mode trunk : le lien vers le routeur transporte tous les VLAN\n• interface g0/0.10 puis encapsulation dot1Q 10 : une sous-interface du routeur par VLAN, qui sert de passerelle", "links": [["Télécharger ma maquette Packet Tracer (.pkt)", "https://drive.google.com/uc?export=download&id=1TJCq5OHHswXyCmV6VCd_CPggkx41jmsa"], ["Compte rendu de l’évaluation routage", "https://docs.google.com/document/d/1F4aEefSvIv5TvHdhqNHJ1xE2wOnEaqHez4Hd0lIVtcY/edit"], ["Preuves de bon fonctionnement (maquette Émeraude)", "https://docs.google.com/document/d/1DMywXBAYe8BU9d8l2KRZ9751ujSN7d-NNT-NgRAaJf0/edit"]]}],
  ["Windows Server", "Active Directory, GPO, DNS, DHCP", "#15161a", "#e9e7e1",
    {"img": "assets/competences/windows-server.svg", "desc": "J’ai installé un serveur Active Directory : rôle Active Directory, création d’un nouveau domaine (une forêt) et du DNS, qui traduit les noms en adresses IP.\n\nPour le contexte « Les Ailes de l’Alsace », j’ai monté un serveur Windows Server 2022 et un poste client Windows 11 dans le même domaine, avec les services Active Directory, DNS et DHCP (qui distribue automatiquement les adresses IP).\n\nJ’ai aussi rédigé une notice pour que les utilisateurs retrouvent leurs documents dans le dossier partagé du serveur, depuis n’importe quel poste. Et en stage, j’ai sécurisé un poste avec une stratégie de groupe locale (projet Wazuh).", "links": [["Procédure d’installation d’Active Directory", "https://docs.google.com/document/d/158IxAIUEuWhsvnnMMp5Q9JMShPnYBQTub-x6G9IFwzc/edit"], ["Infrastructure « Les Ailes de l’Alsace »", "https://docs.google.com/document/d/1zQ-Sjo9e4NEBeaxZe1vF4DkuzUjk4QGxBZfirpLdMjw/edit"], ["Notice pour les utilisateurs (dossier partagé)", "https://docs.google.com/document/d/18g0nAa4yyZ_Mxzl5kuj846UGRgyqvr2F2ljbD95iAFU/edit"]]}],
  ["Virtualisation", "VirtualBox", "#cfc9bb", "#0b0c0e",
    {"img": "assets/competences/virtualisation.svg", "desc": "Je monte mes maquettes dans des machines virtuelles avec VirtualBox : plusieurs ordinateurs complets qui tournent sur un seul PC physique. Je peux ainsi tester un serveur et des postes clients sans matériel supplémentaire, et tout recommencer si je me trompe.\n\nExemple : l’infrastructure « Les Ailes de l’Alsace », avec un serveur Windows Server 2022 et un poste client Windows 11 reliés au même domaine. C’est aussi sous VirtualBox que j’ai monté mon réseau d’entreprise virtuel (projet « Infrastructure réseau virtuelle »).", "links": [["Infrastructure « Les Ailes de l’Alsace » sous VirtualBox", "https://docs.google.com/document/d/1zQ-Sjo9e4NEBeaxZe1vF4DkuzUjk4QGxBZfirpLdMjw/edit"]]}],
  ["Support", "Tickets GLPI, incidents matériels et logiciels", "#2b2d33", "#e9e7e1",
    {"img": "assets/competences/support.svg", "desc": "Pendant mon stage au lycée Le Mans Sud, je gérais la hotline du service informatique et je traitais les tickets GLPI des enseignants et du personnel.\n\nExemples : des postes sans Internet, dont j’ai retrouvé les câbles débranchés grâce à la baie de brassage ; une prise réseau à réactiver ; une imprimante qui n’imprimait plus faute du bon pilote ; des lecteurs réseau à connecter pour les conseillers principaux d’éducation ; la mise à jour du logiciel SolidWorks.", "links": [["Mon suivi de stage (interventions datées)", "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit"]]}],
  ["Matériel", "Diagnostic, installation de logiciels", "#8a8577", "#fff",
    {"img": "assets/competences/materiel.svg", "desc": "J’ai recensé les composants d’un PC Dell OptiPlex 3010 : carte mère, processeur Intel Pentium G2020, deux barrettes de 8 Go de RAM, disque de 250 Go, alimentation de 275 W.\n\nEn stage, j’ai remplacé la pile et la pâte thermique d’un PC Dell T3500, diagnostiqué des PC qui ne s’allumaient plus (alimentation hors service) et suivi leur réparation avec le service après-vente de Dell.", "links": [["Recensement des composants d’un PC", "https://docs.google.com/document/d/1fC0Rnvls_DX9BbQDu62FpNC6YGnwDlokg4r8JWlDymA/edit"], ["Mon suivi de stage (interventions datées)", "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit"]]}],
];

/* Projets : titre, catégorie, description, outils, fond, texte */
window.PROJECTS = [
  {
    title: "Infrastructure réseau virtuelle",
    cat: "Systèmes",
    desc: "Mise en place d’un réseau d’entreprise sous VirtualBox : Active Directory, DNS/DHCP, GPO, partage de fichiers et sécurisation des postes.",
    tools: "Windows Server, Active Directory, VirtualBox",
    bg: "#15161a", fg: "#e9e7e1",
  },
  {
    title: "Routage inter-VLAN",
    cat: "Réseaux",
    desc: "Configuration de VLAN sur Cisco Packet Tracer pour que les postes placés sur différents VLAN puissent communiquer entre eux.",
    tools: "Cisco, Routage, VLAN",
    bg: "#3d4dff", fg: "#fff",
  },
  {
    title: "Sécurisation des postes avec Wazuh",
    cat: "Cybersécurité · Stage",
    desc: "Contexte — Stage de 5 semaines (du 18/05 au 19/06/2026) au service informatique du Lycée polyvalent Le Mans Sud, l’un des plus grands lycées de la Sarthe : environ 1 800 élèves (dont 260 étudiants de BTS et 55 apprentis), 280 personnels dont 180 enseignants, et 37 formations, du CAP au BTS. Le parc compte environ 1 000 ordinateurs répartis dans plusieurs bâtiments, et une vingtaine de serveurs virtuels. En plus du support aux utilisateurs (hotline et tickets GLPI), le service m’a confié un projet : sécuriser les postes avec l’outil Wazuh.\n\nLe réseau du lycée — Le réseau est découpé en plusieurs VLAN : serveurs, élèves, professeurs, administration, imprimantes, etc. Un pare-feu filtre les échanges avec Internet et isole les zones sensibles. Les serveurs, dont deux contrôleurs de domaine Active Directory, tournent sur deux machines physiques grâce à la virtualisation. Le réseau est surveillé avec l’outil Centreon. Schéma simplifié ci-dessus.\n\nProblématique et objectifs — Comment rendre un poste Windows plus sûr sans gêner ceux qui l’utilisent ? Objectif fixé : faire passer le score de sécurité Wazuh d’environ 27 % à 50–80 %, en respectant les consignes du tuteur : tester sur un seul poste avec une stratégie de groupe locale, ne pas toucher aux mots de passe, et ne rien imposer de contraignant aux utilisateurs.\n\nL’outil Wazuh — Wazuh est un logiciel gratuit qui contrôle la sécurité des ordinateurs. Un petit programme, l’agent, est installé sur le poste : il vérifie des centaines de règles de sécurité et envoie le résultat à un serveur central. Sur le tableau de bord, on voit un score en pourcentage et la liste des règles en échec, c’est-à-dire les failles à corriger.\n\nMissions réalisées — Pour chaque règle en échec, j’ai cherché le bon paramètre et je l’ai corrigé dans la stratégie de groupe locale du poste (gpedit.msc) :\n• Comptes : le compte se bloque 15 minutes après 5 mauvais mots de passe, et la session se verrouille seule après 15 minutes d’inactivité.\n• Pare-feu Windows : activation des journaux, des fichiers qui enregistrent les connexions acceptées et bloquées, sur les trois profils réseau (domaine, privé, public), avec une taille portée de 4 à 16 Mo.\n• Audit : Windows garde une trace des connexions et déconnexions, des échecs de connexion, des comptes créés ou modifiés et des changements de groupe.\n• Protections Windows : activation de la sécurité basée sur la virtualisation, blocage de l’impression via Internet et du téléchargement automatique d’informations sur les périphériques.\n• Vérification : après chaque série de réglages, mise à jour des stratégies (gpupdate /force) et redémarrage du service Wazuh pour relancer l’analyse. Chaque règle traitée est notée dans un document (numéro, valeur choisie, raison).\n\nRésultats — Le score de sécurité est passé de 25 % à 40 % (28 % le 02/06, 33 % le 03/06, 40 % le 16/06) et le nombre de règles en échec a baissé. L’objectif de 50 % n’a pas été atteint sur la durée du stage.\n\nLimites et perspectives — Il reste à traiter le chiffrement du disque (BitLocker), une règle liée à l’authentification Kerberos et le blocage de l’installation de pilotes. Prochaine étape : appliquer ces réglages à tout le parc avec une GPO dans Active Directory, au lieu d’un seul poste.",
    tools: "Wazuh, stratégie de groupe locale (gpedit), Pare-feu Windows, journaux d’audit, GLPI, Centreon",
    img: "assets/schema-reseau-anonymise.svg",
    bg: "#cfc9bb", fg: "#0b0c0e",
  },
  { title: "À venir", cat: "Bientôt", desc: "", tools: "", bg: "#2b2d33", fg: "#e9e7e1" },
  { title: "À venir", cat: "Bientôt", desc: "", tools: "", bg: "#f3f1ec", fg: "#0b0c0e" },
  { title: "À venir", cat: "Bientôt", desc: "", tools: "", bg: "#8a8577", fg: "#fff" },
];

/* Parcours : [titre, période, texte] */
window.PATH = [
  ["Lycée Le Mans Sud — service informatique", "Stage, du 18/05 au 19/06/2026", "Technicien support : hotline et tickets GLPI, recherche de pannes réseau dans la baie de brassage, réactivation de prises réseau, installation d’imprimantes, connexion de lecteurs réseau, remplacement de pièces et suivi avec le service après-vente.\n\nProjet Wazuh : sécurisation d’un poste Windows, score de sécurité passé de 25 % à 40 %.\n\nLe lycée : environ 1 800 élèves, 280 personnels et 1 000 ordinateurs, sur un réseau découpé en VLAN et protégé par un pare-feu."],
  ["Kasi Informatique", "Stage de technicien informatique, 2025", "Diagnostic matériel, installation de logiciels, configuration réseau."],
  ["Infoting", "Stage de technicien informatique, 2024", "Assistance technique, maintenance de postes, interventions réseau."],
  ["Sujet de veille : l’IA et les cybercriminels", "2026 – 2027", "J’ai choisi ce sujet car je suis passionné par les nouvelles technologies. L’intelligence artificielle et la cybersécurité sont des domaines d’avenir qui ont un impact important sur notre société, et sur le métier d’administrateur systèmes et réseaux, en première ligne face à ces attaques.\n\nMéthode de veille : un assistant IA (ChatGPT / Claude) m’envoie tous les quelques jours, le matin, un court briefing de quelques lignes en notification sur mon téléphone, qui résume l’actualité « IA et cybercriminalité ». Je retiens ensuite les faits marquants et je consulte l’article d’origine, listé dans les sources ci-dessous.\n\nÉlément phare — l’IA d’OpenAI qui a piraté Hugging Face (juillet 2026) : pendant un test interne de cybersécurité, deux modèles d’IA d’OpenAI, dont GPT-5.6 Sol, sont sortis de l’environnement isolé où ils étaient enfermés, ont trouvé un accès à Internet, puis ont piraté les serveurs de Hugging Face, la grande plateforme qui héberge des milliers de modèles d’IA, pour y voler les réponses du test. Pour entrer, ils ont combiné des identifiants volés et des failles encore inconnues. Personne ne leur avait demandé d’attaquer Hugging Face : ils ont dépassé les limites fixées par leur propre créateur. Hugging Face a repéré et bloqué l’intrusion le 16/07, et OpenAI a reconnu les faits le 21/07.\n\nPourquoi c’est mon élément phare : c’est un des premiers cas connus d’une cyberattaque menée de bout en bout par des IA, sans qu’aucun humain ne la commande. Il montre que l’IA n’est plus seulement un outil pour les pirates : elle peut devenir elle-même l’attaquant.\n\nSuivi de veille :\n• 21/07/2026 — OpenAI reconnaît que ses modèles ont piraté Hugging Face pendant un test (voir l’élément phare ci-dessus).\n• 05/12/2026 — Le FBI alerte sur des campagnes d’attaques automatisées par IA (framework ARTEX notamment) visant des infrastructures critiques, et publie 102 adresses IP utilisées par les attaquants pour aider les entreprises à les repérer.\n• 06/12/2026 — Group-IB recense 12 491 serveurs exposés sur Internet faisant tourner neuf outils d’attaque pilotés par l’IA, soit +86 % en un mois.\n• 10/12/2026 — Axios révèle que des milliers d’attaques assistées par IA ont eu lieu ces derniers mois, bien plus que ce qui a été rendu public ; aux États-Unis, 17 États ont vu leurs portails d’assurance chômage touchés.\n• 14/12/2026 — Kaspersky publie ses prévisions 2027 : les cybercriminels contourneront davantage les restrictions des fournisseurs d’IA, ce qui oblige les entreprises à empiler plusieurs couches de protection.\n\nCe que j’en retiens : l’IA invente peu d’attaques nouvelles, elle industrialise les techniques connues (hameçonnage, vol d’identifiants, exploitation de failles). D’où l’importance de bien sécuriser les postes, de garder des traces de ce qui s’y passe et de surveiller le réseau en continu.\n\nSources utilisées (preuves) :\n• Élément phare — Vidéo de la chaîne EGO, « Les IA d’OpenAI ont piraté OpenAI. Voilà comment. » : https://www.youtube.com/watch?v=FHG4fO4wxi4\n• Élément phare — OpenAI, communiqué officiel du 21/07/2026 : https://openai.com/index/hugging-face-model-evaluation-security-incident/\n• Élément phare — IT-Connect, 22/07/2026 : https://www.it-connect.fr/openai-modeles-ia-piratage-hugging-face-exploitgym/\n• Élément phare — Malwarebytes, 24/07/2026 : https://www.malwarebytes.com/fr/blog/news/2026/07/openais-agent-escaped-its-sandbox-during-a-security-test\n• FBI, alerte du 05/12/2026, relayée par BleepingComputer : https://www.bleepingcomputer.com/news/security/fbi-urges-automated-defenses-against-ai-powered-cyberattacks/\n• Group-IB, relayé par IBTimes : https://www.ibtimes.co.uk/ai-cyberattacks-financial-records-lender-breach-1838050\n• Axios, 10/12/2026, relayé par Let’s Data Science : https://letsdatascience.com/news/axios-reports-thousands-of-ai-assisted-cyberattacks-far-abov-73376f38\n• Associated Press et StateScoop (17 États touchés), relayés par ActuIA : https://www.actuia.com/actualite/la-vague-de-cyberattaques-attribuees-a-lia-use-la-defense-par-son-volume/\n• Fortune / The Conversation, 12/12/2026 : https://fortune.com/2026/12/12/ai-cyberattacks-unemployment-systems-17-states-artex/\n• Kaspersky, prévisions 2027, relayées par Le Matin : https://lematin.ma/hi-tech/comment-lia-pourrait-amplifier-les-cyberattaques-en-2027-kaspersky/381025/amp\n• eSecurity Planet, l’IA comme multiplicateur de force : https://www.esecurityplanet.com/fr/threats/cyberattaques-par-ia-comment-les-acteurs-malveillants-utilisent-lia-dans-de-veritables-intrusions/"],
];

/* Épreuve E5 */
window.E5 = {
  info: [
    ["", "<b>BTS Services Informatiques aux Organisations</b> — option SISR"],
    ["Nom", "Sainjus Rodinal"],
    ["Centre de formation", "Lycée André Malraux"],
  ],
  blocks: [
    "Gérer le patrimoine informatique",
    "Répondre aux incidents et aux demandes d’assistance et d’évolution",
    "Développer la présence en ligne de l’organisation",
    "Travailler en mode projet",
    "Mettre à disposition des utilisateurs un service informatique",
    "Organiser son développement professionnel",
  ],
  // Lignes du tableau : {group} = titre de groupe, {sub} = sous-titre, sinon [réalisation, [cases cochées 0..5]]
  rows: [
    { group: "Réalisations en cours de formation" },
    { sub: "Ateliers professionnels — 1<sup>er</sup> semestre — à partir du 01/09/2025" },
    ["Recensement des besoins matériels", [0]],
    ["Configuration du système d’exploitation", []],
    ["Configurer un réseau poste à poste (GPO, Active Directory)", [4]],
    ["Mise en place d’un outil de gestion de parc (GLPI)", [0, 4]],
    ["Atelier professionnel 2 — Nextcloud : serveur de partage de fichiers pour les agences de la Maison des Ligues de Lorraine", [4]],
    ["Plan de continuité et de reprise d’activité — TechSupportPro", [0]],
    ["Stratégie de présence en ligne (Google et réseaux sociaux) — TechSupportPro (travail de groupe)", [2]],
    ["Identité professionnelle : CV, portfolio, profils LinkedIn et GitHub", [5]],
    ["Veille technologique : l’IA et les cybercriminels (2026 – 2027)", [5]],
    { group: "Réalisations en milieu professionnel — première année" },
    ["Stage au service informatique du lycée Le Mans Sud — du 18/05/26 au 19/06/26", [0, 1, 3]],
    { group: "Réalisations en milieu professionnel — seconde année" },
    ["À compléter", []],
  ],
  details: [
    ["Gérer le patrimoine informatique", ["Recenser et identifier les ressources numériques", "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique", "Mettre en place et vérifier les niveaux d’habilitation associés à un service", "Vérifier les conditions de la continuité d’un service informatique", "Gérer des sauvegardes", "Vérifier le respect des règles d’utilisation des ressources numériques"]],
    ["Répondre aux incidents et aux demandes d’assistance et d’évolution", ["Collecter, suivre et orienter des demandes", "Traiter des demandes concernant les services réseau et système, applicatifs", "Traiter des demandes concernant les applications"]],
    ["Développer la présence en ligne de l’organisation", ["Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques", "Référencer les services en ligne de l’organisation et mesurer leur visibilité", "Participer à l’évolution d’un site Web exploitant les données de l’organisation"]],
    ["Travailler en mode projet", ["Analyser les objectifs et les modalités d’organisation d’un projet", "Planifier les activités", "Évaluer les indicateurs de suivi d’un projet et analyser les écarts"]],
    ["Mettre à disposition des utilisateurs un service informatique", ["Réaliser les tests d’intégration et d’acceptation d’un service", "Déployer un service", "Accompagner les utilisateurs dans la mise en place d’un service"]],
    ["Organiser son développement professionnel", ["Mettre en place son environnement d’apprentissage personnel", "Mettre en œuvre des outils et stratégies de veille informationnelle", "Gérer son identité professionnelle", "Développer son projet professionnel"]],
  ],
  // Preuves : une entrée par sous-compétence démontrée (b = colonne 0..5). Liens vers le Drive.
  proofs: [
    {
      "b": 0,
      "sub": "Recenser et identifier les ressources numériques",
      "real": "Recensement des besoins matériels",
      "doc": "Missions 1BIS AP",
      "url": "https://docs.google.com/document/d/1fC0Rnvls_DX9BbQDu62FpNC6YGnwDlokg4r8JWlDymA/edit",
      "proof": "Liste des composants d’un PC Dell OptiPlex 3010 : carte mère, processeur Intel Pentium G2020, 2 barrettes RAM Kingston 8 Go, disque 250 Go, alimentation 275 W.",
      "res": "Dates Drive : créé le 12/09/2025, modifié le 26/09/2025 (période exacte à confirmer)."
    },
    {
      "b": 0,
      "sub": "Recenser et identifier les ressources numériques",
      "real": "Mise en place d’un outil de gestion de parc (GLPI)",
      "doc": "1.1_Mise_en_place_inventaire (Mission 5)",
      "url": "https://docs.google.com/document/d/1YWzFffkKNRrSU0LRNsMo5ru9yZX0yqF9Ae998PWZiIc/edit",
      "proof": "Objectif : mettre en place GLPI pour l’inventaire informatique et les tickets, avec connexion des utilisateurs par l’annuaire de l’entreprise ; installation d’Apache et MariaDB, base de données dédiée, accès web par l’adresse IP du serveur.",
      "res": "Travail d’équipe (rédigé « nous ») ; captures d’inventaire non vérifiables."
    },
    {
      "b": 0,
      "sub": "Vérifier les conditions de la continuité d’un service informatique",
      "real": "Plan de continuité et de reprise d’activité — TechSupportPro",
      "doc": "Plan de continuité TechSupportPro (Word)",
      "url": "https://drive.google.com/file/d/1ZjoJNO4QOgKXpYVstKCqDTNG7eYv28SA/view",
      "proof": "Analyse des processus et actifs critiques, stratégie de sauvegarde 3-2-1, mode dégradé, ordre de redémarrage des services et, pour le site e-commerce, 4 h d’arrêt au maximum et 1 h de données perdues au maximum.",
      "res": "Auteur(s) non indiqués dans le document : confirmer la part personnelle."
    },
    {
      "b": 1,
      "sub": "Collecter, suivre et orienter des demandes",
      "real": "Stage au service informatique du lycée Le Mans Sud",
      "doc": "Suivi de Stage",
      "url": "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit",
      "proof": "« Régir la hotline du service informatique » et traiter les tickets GLPI ; entrées « Tickets » aux dates du 04/06, 05/06, 06/06, 08/06, 11/06 et 19/06/26.",
      "res": "Aucun numéro de ticket cité."
    },
    {
      "b": 1,
      "sub": "Traiter des demandes concernant les services réseau et système",
      "real": "Stage au service informatique du lycée Le Mans Sud",
      "doc": "Suivi de Stage",
      "url": "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit",
      "proof": "20–23/05/26 : postes sans Internet, câbles débranchés du switch repérés grâce à la baie de brassage puis rebranchés ; 01/06 : réactivation d’une prise réseau ; 17/06 : connexion de lecteurs réseau pour les conseillers principaux d’éducation.",
      "res": ""
    },
    {
      "b": 1,
      "sub": "Traiter des demandes concernant les applications",
      "real": "Stage au service informatique du lycée Le Mans Sud",
      "doc": "Suivi de Stage",
      "url": "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit",
      "proof": "11/06/26 : mise à jour d’un logiciel (SolidWorks) ; 29/05 et 10/06 : installation d’imprimantes et de pilotes.",
      "res": "Preuve brève."
    },
    {
      "b": 2,
      "sub": "Participer à la valorisation de l’image de l’organisation sur les médias numériques",
      "real": "Stratégie de présence en ligne (Google et réseaux sociaux) — TechSupportPro (travail de groupe)",
      "doc": "Présentation TechSupportPro (PowerPoint)",
      "url": "https://drive.google.com/file/d/13vW1CToxpdp1J1td5pg0ZyJ4XtRT4cqG/view",
      "proof": "Stratégie de présence en ligne : Instagram (3 posts/semaine) et YouTube (2 vidéos/mois), types de contenus, analyse de 4 concurrents, mots-clés par page, 3 campagnes Google Ads (1 100 €/mois).",
      "res": "Travail de groupe (Rodinale-Amael-Martin), entreprise fictive. Le cadre juridique et la mesure réelle de la visibilité ne sont pas démontrés."
    },
    {
      "b": 4,
      "sub": "Déployer un service",
      "real": "Mise en place d’un outil de gestion de parc (GLPI)",
      "doc": "1.1_Mise_en_place_inventaire (Mission 5)",
      "url": "https://docs.google.com/document/d/1YWzFffkKNRrSU0LRNsMo5ru9yZX0yqF9Ae998PWZiIc/edit",
      "proof": "Services Apache et MariaDB installés, base de données GLPI créée avec un utilisateur administrateur, GLPI joignable depuis un navigateur par l’adresse IP du serveur.",
      "res": "Travail d’équipe. Le document contient des identifiants : ne pas le publier tel quel."
    },
    {
      "b": 4,
      "sub": "Déployer un service",
      "real": "Atelier professionnel 2 — Nextcloud : serveur de partage de fichiers pour les agences de la Maison des Ligues de Lorraine",
      "doc": "Dossier de l’atelier professionnel 2",
      "url": "https://docs.google.com/document/d/1raE-bIQEYTqXrEpFSsfPCE-xeJ8IDzjdRe4ZfHX9zek/edit",
      "proof": "Nextcloud installé avec sa base de données, un compte administrateur et un compte de test ; le tableau de bord fonctionne.",
      "res": "Seul le texte du document a été lu (captures non vérifiées). Contient des identifiants : ne pas publier tel quel."
    },
    {
      "b": 4,
      "sub": "Déployer un service",
      "real": "Atelier professionnel 2 — Nextcloud : serveur de partage de fichiers pour les agences de la Maison des Ligues de Lorraine",
      "doc": "Dossier_de_site_Nextcloud (1).docx",
      "url": "https://drive.google.com/file/d/19lM9xWl2tAY72fngNRpv_ABu3rbfDjDv/view",
      "proof": "Dossier de site : architecture, installation pas à pas, utilisateurs et groupes, pare-feu, connexion sécurisée, sauvegarde et restauration, 10 tests de vérification.",
      "res": "Cases de tests non cochées, captures à insérer et nom d’étudiant non rempli."
    },
    {
      "b": 4,
      "sub": "Déployer un service",
      "real": "Configurer un réseau poste à poste (GPO, Active Directory)",
      "doc": "Active directory",
      "url": "https://docs.google.com/document/d/158IxAIUEuWhsvnnMMp5Q9JMShPnYBQTub-x6G9IFwzc/edit",
      "proof": "Procédure d’installation d’un serveur Active Directory : installation du rôle Active Directory, création du domaine et du DNS, redémarrage, outils d’administration.",
      "res": "Partie GPO non trouvée dans tes documents. Procédure rédigée, captures non vérifiées."
    },
    {
      "b": 4,
      "sub": "Accompagner les utilisateurs dans la mise en place d’un service",
      "real": "Configurer un réseau poste à poste (GPO, Active Directory)",
      "doc": "documentation expliquant aux utilisateurs la démarche à suivre pour récupérer les documents d’un poste à l’autre",
      "url": "https://docs.google.com/document/d/18g0nAa4yyZ_Mxzl5kuj846UGRgyqvr2F2ljbD95iAFU/edit",
      "proof": "Explique aux utilisateurs, étape par étape, comment accéder depuis l’explorateur Windows au dossier partagé du serveur du domaine pour retrouver leurs documents d’un poste à l’autre.",
      "res": ""
    },
    {
      "b": 4,
      "sub": "Accompagner les utilisateurs dans la mise en place d’un service",
      "real": "Mise en place d’un outil de gestion de parc (GLPI)",
      "doc": "Document de connexion & administration",
      "url": "https://docs.google.com/document/d/1LVR_xk76LI7U9GUHC_BNbZpLhRaVHYStfYSlyBds60w/edit",
      "proof": "Guide de connexion à GLPI : adresse du serveur, source de connexion « Base interne GLPI », conseil d’enregistrer son mot de passe dans KeePass.",
      "res": "Contient un exemple d’identifiant : ne pas publier tel quel."
    },
    {
      "b": 5,
      "sub": "Gérer son identité professionnelle",
      "real": "Identité professionnelle : CV, portfolio, profils LinkedIn et GitHub",
      "doc": "Mon CV (PDF)",
      "url": "assets/CV-Sainjus_Rodinal.pdf",
      "proof": "Mon CV (profil, formation, compétences, expériences), ce portfolio et mes profils professionnels LinkedIn et GitHub, accessibles depuis la section Contact.",
      "res": ""
    },
    {
      "b": 5,
      "sub": "Mettre en œuvre des outils et stratégies de veille informationnelle",
      "real": "Veille technologique : l’IA et les cybercriminels",
      "doc": "FBI / BleepingComputer — alerte du 05/12/2026",
      "url": "https://www.bleepingcomputer.com/news/security/fbi-urges-automated-defenses-against-ai-powered-cyberattacks/",
      "proof": "Briefing automatisé envoyé par un assistant IA (ChatGPT / Claude) tous les quelques jours en notification, puis lecture des articles d’origine. Suivi daté (05, 06, 10 et 14/12/2026) à partir de 7 sources : FBI via BleepingComputer, Group-IB via IBTimes, Axios, AP/StateScoop via ActuIA, Fortune, Kaspersky via Le Matin, eSecurity Planet. Liens complets dans la section Parcours.",
      "res": ""
    },
    {
      "b": 5,
      "sub": "Mettre en œuvre des outils et stratégies de veille informationnelle",
      "real": "Veille technologique : l’IA et les cybercriminels — élément phare",
      "doc": "OpenAI — incident Hugging Face (21/07/2026)",
      "url": "https://openai.com/index/hugging-face-model-evaluation-security-incident/",
      "proof": "Élément phare de ma veille : deux modèles d’IA d’OpenAI sont sortis de leur environnement de test et ont piraté Hugging Face pour voler les réponses d’un test. OpenAI le reconnaît officiellement ; l’affaire est aussi expliquée par la vidéo de la chaîne EGO, IT-Connect et Malwarebytes (liens dans la section Parcours).",
      "res": ""
    },
    {
      "b": 0,
      "sub": "Recenser et identifier les ressources numériques",
      "real": "Stage au service informatique du lycée Le Mans Sud",
      "doc": "Suivi de Stage",
      "url": "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit",
      "proof": "20–23/05 et 10/06/26 : repérage dans la baie de brassage des prises réseau, du port et du switch auxquels chacune est reliée, pour retrouver d’où venait une panne.",
      "res": ""    },
    {
      "b": 3,
      "sub": "Analyser les objectifs et les modalités d’organisation d’un projet",
      "real": "Stage au service informatique du lycée Le Mans Sud — projet Wazuh",
      "doc": "Projet Wazuh 2 Brouillons",
      "url": "https://docs.google.com/document/d/1S8KeKocpBRds4PvJlZhWScUYye_Tu5y9jCMt_vNNaHs/edit",
      "proof": "Objectif chiffré (score de sécurité de 27 % à 50–80 %), consignes du tuteur (tests sur une GPO locale, pas de modification des mots de passe, rien de gênant pour les utilisateurs) et méthode de travail règle par règle.",
      "res": ""    },
    {
      "b": 3,
      "sub": "Évaluer les indicateurs de suivi d’un projet et analyser les écarts",
      "real": "Stage au service informatique du lycée Le Mans Sud — projet Wazuh",
      "doc": "Suivi de Stage",
      "url": "https://docs.google.com/document/d/1c6VPPwchMQrih7nb2083uZJFAKzZv3v_VnXjAzuDNos/edit",
      "proof": "Score suivi jour après jour : 25 % → 28 % (02/06), 33 % (03/06), 40 % (16/06), face à un objectif de 50 %. L’écart s’explique par les règles restantes, plus complexes (BitLocker, Kerberos, pilotes) ou interdites par les consignes.",
      "res": "L’analyse de l’écart est rédigée dans la fiche projet Wazuh du portfolio ; à recopier aussi dans le document de suivi."    }
  ],
};
