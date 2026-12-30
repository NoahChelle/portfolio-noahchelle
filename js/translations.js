// Système de traduction
const translations = {
    fr: {
        // Navigation
        "nav.home": "Accueil",
        "nav.projects": "Projets",
        "nav.skills": "Compétences & Expériences",
        "nav.contact": "Contact",
        "nav.downloadCV": "Télécharger CV",
        
        // Page d'accueil
        "home.title": "Noah Chelle",
        "home.subtitle": "En recherche d'un stage de 4 mois en XR, à partir du 13/04/2027",
        "home.bio1": "Je m'appelle <span class=\"highlight\">Noah Chelle</span>, j'ai <span class=\"highlight\">21 ans</span> et je viens d'<span class=\"highlight\">Orthez</span>, dans le sud de la France. Je suis en <span class=\"highlight\">première année de Master Humanités et Industries Créatives</span>, parcours <span class=\"highlight\">Pratiques Immersives et Interactives</span>, à Cannes, où je me spécialise dans le domaine de la <span class=\"highlight\">XR</span> et des <span class=\"highlight\">installations immersives</span>.",
        "home.bio2": "Avant le Master, j'ai suivi un <span class=\"highlight\">BUT Métiers du Multimédia et de l&#39;Internet</span> à Tarbes, spécialisé en <span class=\"highlight\">Dispositifs Interactifs et Web</span>. Cette formation pluridisciplinaire, complétée par mon Master actuel, me permet de maîtriser un large éventail de compétences et de suivre une <span class=\"highlight\">chaîne de production</span> dans sa globalité.",
"home.bio3": "J'ai eu l'occasion d'effectuer différents <span class=\"highlight\">stages</span> et <span class=\"highlight\">projets</span> qui m'ont permis de me professionnaliser. J'ai travaillé 15 semaines à l'<span class=\"highlight\">UTTOP</span> sur l'<span class=\"highlight\">UX/UI</span> d'une plateforme de création d'escape game pour la médiation scientifique. J'ai aussi effectué un stage de 8 semaines chez <span class=\"highlight\">Pyrénées Presse</span> où j'ai produit des visuels, tourné et monté des interviews, et participé à l'organisation d'un événement (<span class=\"highlight\">Trophées E-PY 2025</span>). J'ai enfin mené des projets professionnalisants, notamment un <span class=\"highlight\">jeu d'énigmes en VR</span> sur Unity ou l'écriture et la mise en place d'une <span class=\"highlight\">microfiction en AR</span> (projet en cours).",
        "home.skill1Title": "XR et moteurs de jeu",
        "home.skill1": "Réalité virtuelle (VR) et augmentée (AR) · Développement interactif · Prototypage sur moteur de jeu · Modélisation 3D et intégration d’assets",
        "home.skill2Title": "Design d’expérience",
        "home.skill2": "UX/UI design et maquettage · Game design · Level design · Narratologie · Narration transmedia et microfiction · Écriture de scénario",
        "home.skill3Title": "Création visuelle",
        "home.skill3": "Graphisme · Motion design · Capture vidéo · Montage vidéo",
        "home.skill4Title": "Développement web",
        "home.skill4": "Intégration web · Front-end · Back-end · Analyse de données",
        "home.bio4": "Je suis quelqu'un de <span class=\"highlight\">curieux</span> et <span class=\"highlight\">créatif</span>, et j'aime donner vie à des projets, seul ou en équipe. J'ai eu l'occasion d'explorer différents domaines du numérique, et je souhaite aujourd'hui me spécialiser davantage dans la <span class=\"highlight\">XR</span>. En dehors des écrans, je joue au <span class=\"highlight\">volley-ball</span> depuis 5 ans, un sport qui m'a appris la rigueur et l'esprit d'équipe. J'aime aussi la musique, les jeux vidéo, les mangas et le cinéma.",
        "home.seeProjects": "Voir mes projets",
        
        // Page projets
        "projects.title": "Mes Projets",
        "projects.bananaRun": "Banana Run",
        "projects.bananaRunDesc": "Conception d'un jeu de société",
        "projects.marioKart": "Trailer Mario Kart World",
        "projects.marioKartDesc": "Trailer sur un jeu-vidéo au choix en utilisant la motion capture",
        "projects.protonNeutron": "Proton Neutron",
        "projects.protonNeutronDesc": "Conception d'un jeu vidéo 'Zelda like' / 'Soul Like'",
        "projects.goblinAttack": "Goblin Attack",
        "projects.goblinAttackDesc": "Jeu type Survivors avec analyse de données en temps réel",
        "projects.horloger": "La Maison de l'Horloger",
        "projects.horlogerDesc": "Expérience immersive en VR sur les espaces impossibles",
        "projects.solaryth": "Solaryth : Kanoko",
        "projects.solarythDesc": "Fable poétique Solarpunk et BookNook connecté",
        "projects.pokemon": "Fantômaki",
        "projects.pokemonDesc": "Création d'un starter Pokémon",
        "projects.bigBag": "Big Bag Festival",
        "projects.bigBagDesc": "Conception d'une affiche interactive",
        "projects.justdance": "Background Just Dance",
        "projects.justdanceDesc": "Réalisation d'un fond animé de type Just Dance",
        "projects.gallery": "Galerie Créations Graphiques",
        "projects.galleryDesc": "Collection de mes designs, illustrations et créations visuelles",
        "projects.seeMore": "Voir plus",
        "projects.exploreGallery": "Explorer la galerie",
        
        // Page compétences
        "skills.title": "Compétences",
        "skills.expertise": "Domaines d'expertise",
        "skills.programming": "Langages de Programmation",
        "skills.software": "Logiciels & Outils",
        "skills.experience": "Expériences",
        "skills.photography": "Photographie",
        "skills.video": "Vidéo",
        "skills.graphicDesign": "Graphisme",
        "skills.webDesign": "Web Design",
        "skills.uiux": "UI/UX",
        "skills.projectManagement": "Gestion de projet",
        "skills.gameDesign": "Game/Narrative Design",
        "skills.vr": "Réalité Virtuelle",
        "skills.javascript": "JavaScript",
        "skills.python": "Python",
        "skills.htmlcss": "HTML/CSS",
        "skills.php": "PHP",
        "skills.json": "Json",
        "skills.cpp": "C++",
        "skills.photoshop": "Photoshop",
        "skills.illustrator": "Illustrator",
        "skills.premiere": "Premiere Pro",
        "skills.figma": "Figma",
        "skills.vscode": "Unity",
        "skills.afterEffects": "After Effects",
        "skills.baccalaureate": "Baccalauréat Général",
        "skills.baccalaureateDesc": "Spécialités Mathématiques, Anglais Monde Contemporain et Numérique Sciences Informatiques",
        "skills.but": "BUT Métiers du Multimédia et de l'Internet",
        "skills.butDesc": "Parcours Dispositif Interactif et Web",
        "skills.creasign": "Stage chez Créasign",
        "skills.creasignDesc": "Fabricants d’enseignes, adhésifs, textile, imprimerie et objets publicitaires - Stage de 4 semaines - Tâches diverses (floquage, pose autocollants…) - Graphisme pour les clients",
        "skills.pyrenees": "Stage chez Pyrénées Presse",
        "skills.pyreneesDesc": "Presse régionale - Stage de 8 semaines - Création de visuels images et vidéos pour les réseaux sociaux et les médias",
        "skills.uttop": "Stage à l'UTTOP - Escape the Classroom",
        "skills.uttopDesc": "L'UTTOP développe une plateforme appelée EtC (Escape the Classroom), en cours de finalisation. Cette plateforme permet de créer des scénarios ludiques pour différentes raisons pédagogiques comme la médiation scientifique ou la sensibilisation environnementale pour le Parc des Pyrénées. Mon rôle est de rendre plus accessible cette plateforme et de faciliter son utilisation. Cela prend en compte une refonte de l'interface, le design du portail de l'application et intégrer une assistance (page assistance et assistance intégrée). Ces designs sont réalisés sous forme de maquette à l'aide de Figma.",

        // Page contact
        "contact.title": "Contactez-moi",
        "contact.email": "📧 Email",
        "contact.linkedin": "💼 LinkedIn",
        "contact.cv": "📄 CV",
        "contact.seeProfile": "Voir mon profil",
        "contact.downloadPDF": "Télécharger PDF",
        "contact.formName": "Nom",
        "contact.formEmail": "Email",
        "contact.formMessage": "Message",
        "contact.sendMessage": "Envoyer le message",
        "contact.success": "✓ Message envoyé avec succès !",
        "contact.cvFrench": "📄 CV Français",
        "contact.cvEnglish": "📄 CV English",
        "contact.downloadFrench": "Télécharger PDF FR",
        "contact.downloadEnglish": "Télécharger PDF EN",

        // Pages de projets détaillées
        "projects.back": "← Retour aux projets",
        "projects.about": "À propos du projet",
        "projects.details": "Détails du projet",
        "projects.preview": "Aperçu du projet",
        "projects.technologies": "Technologies utilisées",
        "projects.skills": "Compétences et outils utilisés",
        "projects.play": "Jouer sur Itch.io",
        "projects.view": "Voir sur Itch.io",
        "projects.seeEvolutions": "Voir les évolutions",
        "projects.fullGallery": "Galerie complète",
        
        // Projet Banana Run
        "banana.description_1": "Banana Run est un jeu de société créé dans le cadre d'un projet universitaire. En équipe de 3 personnes, nous avons conçu un jeu de plateau complet ainsi que son univers centré sur des singes collectionneurs de bananes. Le jeu combine stratégie, chance et interaction entre les joueurs avec des mécaniques de collection, d'échange et de sabotage.",
        "banana.description_2": "Dans ce projet mon rôle a notamment été d'établir la conception des règles du jeu et de son univers. J'ai ensuite participé à la conception graphique et matérielle du jeu. Nous avons ensuite réalisé plusieurs tests afin d'équilibrer le jeu.",
        "banana.description2": "Incarnez un ouistiti recruté par le Chef Gorille et ramenez lui un maximum de bananes disséminées dans la jungle!",

        // Projet Mario Kart
        "mariokart.description_1": "Le but de ce projet de groupe était de créer un teaser de jeu vidéo en utilisant la motion capture. Inspiré par les publicités iPod de 2005, le projet devait mettre en scène des personnages en silhouettes noires avec des éléments clés mis en valeur par des couleurs vives. De plus la musique de fond devait être un assemblage de plusieurs musiques à partir d'une bibliothèque qui nous a été transmise.",
        "mariokart.description_2": "Dans ce projet, mon rôle a été de paramétrer et enregistrer les mouvements de motion capture à l'aide de Rokoko Studio et de réaliser la musique de fond.",
        "mariokart.description_3": "Une fois que les scènes ont été correctement intégrées et assemblées sur Blender, je me suis occupé du motion design sur After Effects et de l'assemblage de la vidéo finale.",
        
        // Projet Proton Neutron
        "proton.description_1": "Conception d'un jeu vidéo type Zelda-Like. L'exercice était de concevoir un jeu vidéo sur le thème \"10+\" et en respectant quelques contraintes. Le jeu devait être en pixel art et intégrer une mécanique pour que le joueur puisse poser des messages et qu'ils soient stockés dans une base de données (de la même manière que dans Dark Souls).",
        "proton.description_2": "Ce travail s'est réalisé en binôme et m'a permis d'être présent sur tous les secteurs de la réalisation d'un jeu vidéo. En premier temps au niveau de la conception game design, narration design et level design.",
        "proton.description_3": "Mais aussi sur toute la partie pixel art, développement du jeu, base de données et assets graphiques. Cet exercice m'a donné une expérience de réalisation de jeu vidéo de A à Z.",
        
        // Projet Pokémon (Fantômaki)
        "pokemon.description_1": "Conception d'un Pokémon avec des règles strictes qui influencent les choix de chara-design. Le Pokémon devait être un pokémon de départ (starter) avec un double type non restreint. Il fallait aussi réaliser ce Pokémon avec trois émotions différentes.",
        "pokemon.description_2": "Ce travail m'a permis de m'exercer à la réalisation de chara-design en suivant différentes étapes. En premier temps un travail de veille afin de réaliser un Pokémon cohérent et de partir sur de bonnes bases, puis imaginer sa posture en travaillant sur différentes positions, et enfin la réalisation finale me permettant de m'exercer sur des outils de graphisme.",
             
        // Projet Just Dance
        "justdance.description_1": "Réalisation d'un fond animé de type Just Dance sur la chanson \"Can't Take My Eyes Off You\" de Frankie Valli. J'ai décidé de créer un décor vectoriel de ville nocturne (bâtiments, lampadaires, lune) sur Adobe Illustrator.",
        "justdance.description_2": "L'animation est ensuite réalisée dans After Effects en synchronisant le fond et les lumières (lampadaires, fenêtres) sur la musique, et en ajoutant une transition de météo du nuageux à la pleine lune pour dynamiser la scène.",
        
        // Projet Big Bag Festival
        "bigbag.description_1": "Conception d'une affiche interactive pour le Big Bag Festival, un événement musical et artistique. Le projet repose sur l'intégration d'un QR Code dans une affiche au design minimaliste et vectoriel réalisé sous Illustrator.",
        "bigbag.description_2": "Lorsque l'utilisateur scanne le QR Code, il déclenche une animation dynamique (réalisée avec JavaScript) qui donne vie aux éléments graphiques de l'affiche, combinant ainsi le design print traditionnel avec une expérience digitale moderne.",
        "bigbag.description_3": "Mon rôle dans ce projet a été de définir la composition et la hiérarchie de l'affiche, puis les animations et interactions après scan du QR Code. Je me suis entièrement chargé d'animer l'affiche en javascript à l'aide de p5js. Notre objectif avec ce visuel et ces animations était de transmettre un message fort d'unité, montrant que la musique nous rassemble.",
        // Projet Goblin Attack
        "goblin.description_1": "Conception d'un jeu type Vampire Survivors articulé autour de collecte de données en temps réel. En binôme, je me suis chargé de l'aspect Game Design et le développement Unity, ainsi que de la partie dashboard et base de données.",
        "goblin.description_2": "Le dashboard permet d'analyser les métriques de jeu (comportement joueur, équilibrage des vagues). Ce projet a ensuite été installé lors des Journées Portes Ouvertes 2026 afin que les visiteurs puissent le tester.",
        "goblin.description_3": "Le dashboard se mettant à jour en temps réel, les joueurs pouvaient voir directement après leur partie leurs statistiques ainsi que leur classement.",

        // Projet La Maison de l'Horloger
        "horloger.description_1": "Expérience immersive en Réalité Virtuelle réalisée avec un Meta Quest 2 en deux semaines sur la thématique des 'Espaces Impossibles'. Incarnez un Horloger gardien de l'espace et du temps vivant seul dans sa maison. Les engrenages de la Grande Horloge ayant disparu, l'équilibre est rompu ce qui crée des distorsions de l'espace et du temps.",
        "horloger.description_2": "Dans ce projet réalisé à deux, notre approche a été de jouer avec ces déformations spatiales et temporelles afin de créer différentes énigmes. Je me suis chargé de la conception du Game Design et du Level Design et de l'intégration des mécaniques de jeu sur Unity.",
        "horloger.description_3": "Nous avons aussi conçu un Game Design Document expliquant toutes nos intentions. Lors de ce projet je me suis aussi initié aux effets visuels en m'occupant de la partie VFX.",


        // Projet Solaryth : Kanoko
        "solaryth.description1": "Fable poétique Solarpunk explorant les synergies entre nature et technologie à travers différents dispositifs : un Walking Simulator (Jeu Unity en 3D) et un BookNook connecté (diorama physique). Inspiré par l'esthétique de Miyazaki, le projet met en scène des esprits de la nature : les Esperits.",
        "solaryth.description2": "Au sein de ce projet, je me suis occupé de l'aspect interactif du BookNook (programmation IoT) en implémentant des capteurs de mouvement et un potentiomètre pour gérer l'éclairage et la pulsation lumineuse. De plus, j'ai soutenu les autres acteurs du projet en concevant le Narrative Design et en contribuant à la conception de l'UI du jeu vidéo.",
        "solaryth.description3": "J'ai réalisé le chara design d'un des Esperits de l'histoire en suivant un processus précis avant de l'intégrer dans le jeu : moodboard et concept-art (Milanote), modélisation 3D et texturage (Blender), animation (Mixamo). Mon intention était d'incarner la sagesse et la bienveillance représentée par une tortue. J'ai ensuite ajouté l'esthétique solarpunk mêlant des éléments organiques (mousse, champignon) et technologiques (carapace photovoltaïque). Son design circulaire renforce son aspect calme et inoffensif.",        
        
        // Galerie Graphique
        "gallery.title": "🎨 Galerie Créations Graphiques",
        "gallery.subtitle": "Collection de mes designs, illustrations et créations visuelles",

        "footer.legal": "Portfolio personnel. Tous droits réservés."

    },
    en: {
        // Navigation
        "nav.home": "Home",
        "nav.projects": "Projects",
        "nav.skills": "Skills & Experience",
        "nav.contact": "Contact",
        "nav.downloadCV": "Download CV",
        
        // Home page
        "home.title": "Noah Chelle",
        "home.subtitle": "Looking for a 4-month XR internship, starting April 13, 2027",
        "home.bio1": "My name is <span class=\"highlight\">Noah Chelle</span>, I am <span class=\"highlight\">21</span> and I come from <span class=\"highlight\">Orthez</span>, in the south of France. I am in the <span class=\"highlight\">first year of a Master’s in Humanities and Creative Industries</span>, specialising in <span class=\"highlight\">Immersive and Interactive Practices</span>, in Cannes, where I focus on <span class=\"highlight\">XR</span> and <span class=\"highlight\">immersive installations</span>.",
        "home.bio2": "Before the Master’s, I completed a <span class=\"highlight\">BUT in Multimedia and Internet Professions</span> in Tarbes, specialising in <span class=\"highlight\">Interactive Devices and Web</span>. This multidisciplinary programme, together with my current Master’s, gives me command of a wide range of skills and lets me follow a <span class=\"highlight\">production pipeline</span> from start to finish.",
        "home.bio3": "I have had the opportunity to complete several <span class=\"highlight\">internships</span> and <span class=\"highlight\">projects</span> that helped me become more professional. I spent 15 weeks at <span class=\"highlight\">UTTOP</span> working on the <span class=\"highlight\">UX/UI</span> of an educational escape game creation platform for science outreach. I also completed an 8-week internship at <span class=\"highlight\">Pyrénées Presse</span> where I produced visuals, shot and edited interviews, and helped organize an event (<span class=\"highlight\">Trophées E-PY 2025</span>). I also worked on career-oriented projects, including a <span class=\"highlight\">VR puzzle game</span> in Unity and writing and setting up an <span class=\"highlight\">AR microfiction</span> (ongoing project).",
        "home.skill1Title": "XR and game engines",
        "home.skill1": "Virtual reality (VR) and augmented reality (AR) · Interactive development · Game engine prototyping · 3D modelling and asset integration",
        "home.skill2Title": "Experience design",
        "home.skill2": "UX/UI design and prototyping · Game design · Level design · Narratology · Transmedia storytelling and microfiction · Scriptwriting",
        "home.skill3Title": "Visual creation",
        "home.skill3": "Graphic design · Motion design · Video shooting · Video editing",
        "home.skill4Title": "Web development",
        "home.skill4": "Web integration · Front-end · Back-end · Data analysis",
        "home.bio4": "I am <span class=\"highlight\">curious</span> and <span class=\"highlight\">creative</span>, and I love bringing projects to life, on my own or as part of a team. I have had the opportunity to explore various digital fields, and today I want to specialise further in <span class=\"highlight\">XR</span>. Away from screens, I have been playing <span class=\"highlight\">volleyball</span> for 5 years, a sport that has taught me discipline and team spirit. I also enjoy music, video games, manga and cinema.",
        "home.seeProjects": "See my projects",
        
        // Projects page
        "projects.title": "My Projects",
        "projects.bananaRun": "Banana Run",
        "projects.bananaRunDesc": "Board game design",
        "projects.marioKart": "Mario Kart World Trailer",
        "projects.marioKartDesc": "Trailer for a chosen video game using motion capture",
        "projects.protonNeutron": "Proton Neutron",
        "projects.protonNeutronDesc": "Design of a 'Zelda-like' / 'Souls-like' video game",
        "projects.goblinAttack": "Goblin Attack",
        "projects.goblinAttackDesc": "Survivors-like game with real-time data analysis",
        "projects.horloger": "The Watchmaker's House",
        "projects.horlogerDesc": "Immersive VR experience based on impossible spaces",
        "projects.solaryth": "Solaryth: Kanoko",
        "projects.solarythDesc": "Solarpunk poetic fable and connected BookNook",
        "projects.pokemon": "Fantômaki",
        "projects.pokemonDesc": "Creation of a Pokémon starter",
        "projects.bigBag": "Big Bag Festival",
        "projects.bigBagDesc": "Interactive poster design",
        "projects.justdance": "Background Just Dance",
        "projects.justdanceDesc": "Creation of an animated Just Dance background",
        "projects.gallery": "Graphic Creations Gallery",
        "projects.galleryDesc": "Collection of my designs, illustrations and visual creations",
        "projects.seeMore": "See more",
        "projects.exploreGallery": "Explore gallery",
        
        // Skills page
        "skills.title": "Skills",
        "skills.expertise": "Areas of Expertise",
        "skills.programming": "Programming Languages",
        "skills.software": "Software & Tools",
        "skills.experience": "Experience",
        "skills.photography": "Photography",
        "skills.video": "Video",
        "skills.graphicDesign": "Graphic Design",
        "skills.webDesign": "Web Design",
        "skills.uiux": "UI/UX",
        "skills.projectManagement": "Project Management",
        "skills.gameDesign": "Game/Narrative Design",
        "skills.vr": "Virtual Reality",
        "skills.javascript": "JavaScript",
        "skills.python": "Python",
        "skills.htmlcss": "HTML/CSS",
        "skills.php": "PHP",
        "skills.json": "JSON",
        "skills.cpp": "C++",
        "skills.photoshop": "Photoshop",
        "skills.illustrator": "Illustrator",
        "skills.premiere": "Premiere Pro",
        "skills.figma": "Figma",
        "skills.vscode": "Unity",
        "skills.afterEffects": "After Effects",
        "skills.baccalaureate": "General Baccalaureate",
        "skills.baccalaureateDesc": "Specialties: Mathematics, Contemporary English World and Digital Computer Science",
        "skills.but": "BUT in Multimedia and Internet Professions",
        "skills.butDesc": "Interactive Devices and Web",
        "skills.creasign": "Internship at Créasign",
        "skills.creasignDesc": "Signage, adhesives, textiles, printing and promotional items manufacturer - 4-week internship - Various tasks (flocking, sticker application...) - Graphic design for clients",
        "skills.pyrenees": "Internship at Pyrénées Presse",
        "skills.pyreneesDesc": "Regional press - 8-week internship - Creation of visuals (images and videos) for social media and media",
        "skills.uttop": "Internship at UTTOP - Escape the Classroom",
        "skills.uttopDesc": "The UTTOP is developing a platform called EtC (Escape the Classroom), which is currently in its final stages. This platform allows for the creation of gamified scenarios for various educational purposes, such as scientific outreach or environmental awareness for the Pyrenees National Park. My role is to make this platform more accessible and user-friendly. This includes a complete interface overhaul, designing the application’s portal, and integrating support features (both a dedicated help page and in-app assistance). These designs are being developed as mockups using Figma.",

        // Contact page
        "contact.title": "Contact Me",
        "contact.email": "📧 Email",
        "contact.linkedin": "💼 LinkedIn",
        "contact.cv": "📄 CV",
        "contact.seeProfile": "View my profile",
        "contact.downloadPDF": "Download PDF",
        "contact.formName": "Name",
        "contact.formEmail": "Email",
        "contact.formMessage": "Message",
        "contact.sendMessage": "Send message",
        "contact.success": "✓ Message sent successfully!",
        "contact.cvFrench": "📄 French CV",
        "contact.cvEnglish": "📄 English CV", 
        "contact.downloadFrench": "Download FR PDF",
        "contact.downloadEnglish": "Download EN PDF",

        // Project detail pages
        "projects.back": "← Back to projects",
        "projects.about": "About the project",
        "projects.details": "Project details",
        "projects.preview": "Project preview",
        "projects.technologies": "Technologies used",
        "projects.skills": "Skills and tools used",
        "projects.play": "Play on Itch.io",
        "projects.view": "View on Itch.io",
        "projects.seeEvolutions": "See evolutions",
        "projects.fullGallery": "Full gallery",
        
        // Projet Banana Run
        "banana.description_1": "Banana Run is a board game created for a university project. Working in a team of 3, we designed a complete board game with an original universe focused on monkeys collecting bananas. The game combines strategy, chance, and interaction between players with collection, exchange, and sabotage mechanics.",
        "banana.description_2": "In this project, my role specifically involved establishing the design of the game rules and its universe. I then participated in the graphic and material design of the game. We then conducted several tests to balance the gameplay.",
        "banana.description2": "Play as a marmoset recruited by the Gorilla Chief and bring him as many bananas as possible scattered across the jungle!",

        // Projet Mario Kart
        "mariokart.description_1": "The goal of this group project was to create a video game teaser using motion capture. Inspired by the 2005 iPod commercials, the project featured characters in black silhouettes with key elements highlighted in bright colors. Additionally, the background music had to be an assembly of several tracks from a library provided to us.",
        "mariokart.description_2": "In this project, my role was to set up and record motion capture movements using Rokoko Studio, and to create the background music.",
        "mariokart.description_3": "Once the scenes were correctly integrated and assembled in Blender, I handled the motion design in After Effects and the final video assembly.",
        
        // Projet Proton Neutron
        "proton.description_1": "Design of a Zelda-like video game. The exercise was to design a video game on the theme \"10+\" while respecting several constraints. The game had to be in pixel art and integrate a mechanic allowing players to leave messages stored in a database (similar to Dark Souls).",
        "proton.description_2": "This pair project allowed me to be involved in all sectors of video game creation. Initially in terms of game design, narrative design, and level design.",
        "proton.description_3": "But also regarding all the pixel art, game development, database management, and graphic assets. This exercise gave me experience in creating a video game from A to Z.",
        
        // Projet Pokémon (Fantômaki)
        "pokemon.description_1": "Design of a Pokémon with strict rules influencing character design choices. The Pokémon had to be a starter with an unrestricted dual type and three different emotions.",
        "pokemon.description_2": "This project allowed me to practice character design through different steps: research for consistency, sketching postures, and final realization using graphic tools.",
             
        // Projet Just Dance
        "justdance.description_1": "Creation of an animated Just Dance style background for the song \"Can't Take My Eyes Off You\" by Frankie Valli. I created a vector night cityscape in Adobe Illustrator.",
        "justdance.description_2": "The animation was then produced in After Effects, synchronizing lights with the music and adding weather transitions to make the scene more dynamic.",
        
        // Projet Big Bag Festival
        "bigbag.description_1": "Design of an interactive poster for the Big Bag Festival. The project integrates a QR Code into a minimalist vector poster created in Illustrator.",
        "bigbag.description_2": "Scanning the QR Code triggers a dynamic JavaScript animation that brings the graphic elements to life, merging traditional print design with a modern interactive experience.",
        "bigbag.description_3":"My role in this project was to define the composition and hierarchy of the poster, as well as the animations and interactions triggered after scanning the QR Code. I was entirely responsible for animating the poster in JavaScript using p5.js. Our goal with this visual and these animations was to convey a strong message of unity, showing that music brings us together.",
        // Projet Goblin Attack
        "goblin.description_1": "Design of a Survivors-like game focused on real-time data collection. In a duo, I handled the Game Design, Unity development, and the database and dashboard parts.",
        "goblin.description_2": "The dashboard analyzes game metrics (player behavior, wave balancing). The project was showcased at the 2026 Open House Days so visitors could test it.",
        "goblin.description_3": "As the dashboard updated in real-time, players could see their statistics and rankings immediately after their session.",

        // Projet La Maison de l'Horloger
        "horloger.description_1": "Immersive Virtual Reality experience (Meta Quest 2) based on the theme of 'Impossible Spaces'. Play as a watchmaker in a house where time and space distort. The gears of the Great Clock have disappeared, breaking the balance and creating space-time distortions.",
        "horloger.description_2": "In this duo project, our approach was to play with these distortions to create various puzzles. I handled Game/Level Design and Unity integration.",
        "horloger.description_3": "We also designed a Game Design Document explaining our intentions. I was also responsible for the entire VFX dimension of the game.",

        // Projet Solaryth : Kanoko
        "solaryth.description1": "A Solarpunk poetic fable exploring the synergies between nature and technology through different devices: a Walking Simulator (3D Unity game) and a connected BookNook (physical diorama). Inspired by Miyazaki's aesthetics, the project features  spirits called the Esperits.",
        "solaryth.description2": "Within this project, I handled the interactive aspect of the BookNook (IoT programming) by implementing motion sensors and a potentiometer to manage lighting and light pulses. Additionally, I supported other team members by designing the Narrative Design and contributing to the video game UI.",
        "solaryth.description3": "I created the character design for one of the story's Esperits following a precise process before integrating it into the game: moodboard and concept art (Milanote), 3D modeling and texturing (Blender), animation (Mixamo). My intention was to embody wisdom and benevolence through a turtle. I then added the solarpunk aesthetic mixing organic elements (moss, mushrooms) and technology (photovoltaic shell). Its circular design reinforces its calm and harmless appearance.",        
        
        // Graphic Gallery
        "gallery.title": "🎨 Graphic Creations Gallery",
        "gallery.subtitle": "Collection of my designs, illustrations and visual creations",

        "footer.legal": "Personal portfolio. All rights reserved."

    }
};