/* =====================================================================
   CONTENU DU SITE — c'est le seul fichier à modifier pour changer les textes.
   ---------------------------------------------------------------------
   • Remplacez les « Lorem ipsum » par les vrais textes, entre guillemets.
   • Pour une apostrophe dans un texte, utilisez ’ (apostrophe typographique)
     ou écrivez \' .
   • pdf : chemin ou lien vers le dossier PDF (ex. "documents/danse-des-morts.pdf"
     ou "https://…"). Laissez "" tant qu'il n'y a pas de PDF : le bouton
     s'affiche alors comme « Dossier PDF à venir ».
   • fiche : chaque ligne est ["Intitulé", "valeur"] ; pour plusieurs lignes,
     mettez une liste : ["Missions", ["ligne 1", "ligne 2"]].
   • couleur : "vert" ou "bordeaux" (alternance comme dans le modèle).
   • Pour mettre un mot en italique, entourez-le d'étoiles : *Sacre du printemps*.
   • accroche : la petite phrase en italique, affichée à la fois sur l'accueil
     (au survol) et à la fin du texte du projet.
   • livret : affiché sous le nom du compositeur, un peu plus petit.
   • equipe : blocs de crédits sous le texte. Chaque bloc est
     ["Titre", [ ["Rôle", "Nom"], "ligne simple", … ]]  (titre "" = pas de titre).
   • lien : ["Texte du bouton", "https://…"] pour renvoyer vers un site extérieur.
   • note : petite ligne en italique sous le texte (ex. source d'une citation).
   • creditPhotos : ajouté à la légende de chaque photo du projet.
   ===================================================================== */


const SITE = {
  nom: "Fleur de Becdelièvre",
  surtitre: "Portfolio",
  metier: "Metteure en scène et assistante metteur en scène",
  photoAccueil: "images/accueil-page-de-garde.jpg",
  cv: "documents/CV-Fleur-de-Becdelievre.pdf", // laissez "" pour masquer le bouton CV
  contact: "f.debecdelievre86@gmail.com" // ex. "fleur@exemple.fr" — laissez "" pour ne rien afficher
};

const PROJETS = [
  {
    id: "atelier-dramaturgique",
    numero: "I",
    titre: "Atelier Dramaturgique",
    couleur: "vert",
    sousTitre: "Université Paris 8",
    accroche: "Du corps à la scène : habiter l’espace que dessine la musique.",
    texte: [
      "L’atelier propose un travail à la fois théorique et pratique à partir d’un thème qui est porté à la scène en fin d’année. Durant tout le processus, les participant·es sont invité·es à se poser la question de la présence du corps dans un espace spécifique qui est celui défini par le discours musical. Toute forme d’expression musicale, théâtrale, chorégraphique est prise en compte.",
      "J’ai eu la possibilité de participer à l’élaboration d’un spectacle en occupant les fonctions suivantes : metteure en scène, dramaturge, éclairagiste, scénographe, interprète (chant, théâtre)."
    ],
    fiche: [
      ["Rôle", "Metteure en scène, dramaturge et éclairagiste"],
      ["Cadre", "Atelier dramaturgie (Musicologie), Université Paris 8"],
      ["Direction pédagogique", "Carmelo Agnello"],
      ["Spectacles", ["*L’Écho d’une absence* (2022)", "*Récits en scène : les dessous de la parole* (2023)", "*Des mots, des voix…* (2024)", "*Corps à cœurs* (2026)"]],
      ["Années", "2022 – 2026"]
    ],
    pdf: null,                      // null = pas de bouton PDF pour ce projet
    imageAccueil: "images/atelier-repetition.jpg",
    images: [
      ["images/atelier-repetition.jpg", "En répétition"],
      ["images/atelier-echo-d-une-absence-2022.jpg", "*L’Écho d’une absence*, juin 2022"],
      ["images/atelier-des-mots-des-voix.jpg", "*Des mots, des voix…*, juin 2024"],
      ["images/atelier-corps-a-coeurs.jpg", "*Corps à cœurs*, juin 2026"]
    ]
  },
  {
    id: "la-danse-des-morts",
    numero: "II",
    titre: "La Danse des morts",
    couleur: "bordeaux",
    sousTitre: "Arthur Honegger",
    accroche: "Chœur, orchestre et danseurs s’unissent dans le tourbillon infernal de cette danse macabre.",
    texte: [
      "Projet artistique dans le cadre du cours « Histoire dans la Musique et la Musique dans l’Histoire » de Clotilde Verwaerde à l’Université Paris 8.",
      "La scène se passe dans une église, monument qui permet une spatialisation des voix et une proximité avec le spectateur. Il se dégage de cette œuvre un tourbillon infernal grâce à l’écriture musicale de l’orchestre et à l’écriture polyphonique du chœur.",
      "Ce vertige est incarné par des danseurs, qui représentent la mort et des personnages du XXᵉ siècle. Pour la mort, celle-ci se déplace en groupe comme un murmure d’étourneaux. Il y a également des danses traditionnelles du Moyen Âge qui se transforment petit à petit en danses triviales inspirées de la chorégraphie du *Sacre du printemps*."
    ],
    fiche: [
      ["Œuvre", "*La Danse des morts*, H. 131 : II. Danse des morts"],
      ["Compositeur", "Arthur Honegger"],
      ["Cadre", "Cours Histoire dans la Musique et la Musique dans l’Histoire (Musicologie), Université Paris 8"],
      ["Rôle", "Metteure en scène"],
      ["Année", "2025"]
    ],
    pdf: "documents/La-Danse-des-morts-note-d-intention.pdf",
    imageAccueil: "images/danse-des-morts-1.jpg",
    images: [
      ["images/danse-des-morts-1.jpg", "Gravure, « Der König », Grand-Bâle en 1616, Merian, éditions de 1621-1649-1725"],
      ["images/danse-des-morts-2.jpg", "Gravure, danse macabre, Grand-Bâle en 1616, Merian, éditions de 1621-1649-1725"]
    ]
  },
  {
    id: "elisir-d-amore",
    numero: "III",
    titre: "L’Elisir d’Amore",
    couleur: "vert",
    sousTitre: "Gaetano Donizetti",
    accroche: "« Charlatan, fanfaron, amoureux timide : on rit sous le masque, on aime sans fard. »",
    texte: [
      "Projet artistique de fin de Licence de Musicologie à l’Université Paris 8.",
      "La plupart des représentations de *L’Elisir d’Amore* représentent la campagne avec les bottes de paille et le soleil. Finalement, en lisant la genèse de cette œuvre, je me suis aperçue de la forte influence de la Commedia dell’Arte sur les personnages et sur l’histoire.",
      "J’ai poussé cette réflexion jusqu’au bout. C’est une gageure, car il ne faut pas tomber dans la caricature, sinon l’empathie et l’identification du spectateur ne se feront pas. Mais nous pouvons jouer avec tous les contrastes que donne cette thématique : porter ou non un masque à certains moments, la caractérisation des personnages qui rend le moment comique, représentation ou non-représentation… Il y a une forte palette à explorer."
    ],
    fiche: [
      ["Œuvre", "*L’Elisir d’Amore*, Donizetti"],
      ["Cadre", "Projet de fin de Licence (Musicologie), Université Paris 8"],
      ["Rôle", "Metteure en scène"],
      ["Année", "2026"]
    ],
    pdf: "documents/L-Elisir-d-Amore-projet-de-mise-en-scene.pdf?v=2",
    imageAccueil: "images/elisir-1.jpg",
    images: [
      ["images/elisir-1.jpg", "*Scène de la Comédie Italienne*, 1753, Nicolas LANCRET"],
      ["images/elisir-2.jpg", "*Les acteurs de la Comédie italienne*, 1734, Nicolas LANCRET"],
      ["images/elisir-3.jpg", "*Scena comica*, 1545, Sebastiano Serlio"]
    ]
  },
  {
    id: "don-giovanni",
    numero: "IV",
    titre: "Don Giovanni",
    couleur: "bordeaux",
    sousTitre: "Wolfgang Amadeus Mozart",
    livret: "Livret de Lorenzo da Ponte",
    accroche: "Assister à la création de la mise en scène : dramaturgie, chorégraphies et direction d’acteurs aux côtés du metteur en scène.",
    sansPhrase: true,               // pas de petite phrase en italique à la fin du texte
    texte: [
      "Assister à la création de la mise en scène et collaborer avec le metteur en scène sur la dramaturgie, les chorégraphies et la direction d’acteur.",
      "*Don Giovanni* est un *dramma giocoso*, un drame joyeux, mais celui-ci s’ouvre sur un assassinat. « Ça reste une comédie, mais dans un écrin sombre. »",
      "L’action se situe au XVIIIᵉ siècle, « classique mais pas si élégant que ça, plutôt inspiré de Goya ». Le décor, central dans cette mise en scène, prend la forme d’une estrade entourée de rideaux. Sur le plan pratique, il facilite les changements de lieu. Mais il est aussi porteur de sens : il figure le grand lit à baldaquin de Don Giovanni et fait naître un théâtre dans le théâtre, mise en abyme du jeu du séducteur.",
      "Seul personnage vêtu de rouge, Don Giovanni se détache des autres protagonistes, habillés de gris et de bleu. « C’est un feu follet, une machine de séduction, toujours en mouvement. Alors que le reste du monde est en deuil, il représente l’énergie vitale par excellence. »"
    ],
    note: "Citations de Jean-Christophe MAST (metteur en scène)",
    fiche: [
      ["Œuvre", "*Don Giovanni*, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Festival des Soirées Lyriques de Sanxay"],
      ["Dates", "Novembre 2022 – août 2023"]
    ],
    equipe: [
      ["Équipe artistique", [
        ["Direction musicale", "Marc Leroy-Calatayud"],
        ["Mise en scène", "Jean-Christophe Mast"],
        ["Scénographie et costumes", "Jérôme Bourdin"],
        ["Création lumières", "Pascal Noël"],
        ["Création maquillage et perruques", "Sandrine Legrand, Angel Humeau"],
        ["Assistante à la mise en scène", "Fleur de Becdelièvre"]
      ]],
      ["Distribution", [
        ["Don Giovanni", "Florian Sempey"],
        ["Donna Anna", "Klara Kolonits"],
        ["Leporello", "Adrian Sampetrean"],
        ["Donna Elvira", "Andreea Soare"],
        ["Don Ottavio", "Granit Musliu"],
        ["Zerlina", "Charlotte Bonnet"],
        ["Masetto / Commandeur", "Adrien Mathonat"]
      ]],
      ["", [
        "Orchestre et chœur des Soirées Lyriques de Sanxay",
        ["Chef de chœur", "Stefano Visconti"]
      ]]
    ],
    pdf: null,
    creditPhotos: "Cyril Cosson - Soirées Lyriques de Sanxay",
    imageAccueil: "images/don-giovanni-spectacle-1.jpg",
    images: [
      ["images/don-giovanni-travail-1.jpg", "Jean-Christophe Mast (metteur en scène), Fleur de Becdelièvre, Elias Champain (régisseur plateau)"],
      ["images/don-giovanni-spectacle-1.jpg", "Charlotte Bonnet (Zerlina), Adrien Mathonat (Masetto), chœur des Soirées Lyriques de Sanxay"],
      ["images/don-giovanni-spectacle-2.jpg", "Florian Sempey (Don Giovanni), Adrian Sampetrean (Leporello)"],
      ["images/don-giovanni-spectacle-3.jpg", "Florian Sempey (Don Giovanni)"]
    ]
  },
  {
    id: "enlevement-au-serail",
    numero: "V",
    titre: "L’Enlèvement au Sérail",
    couleur: "vert",
    sousTitre: "Wolfgang Amadeus Mozart",
    livret: "Livret de Johann Gottlieb Stephanie",
    accroche: "Entre opéra bouffe et opéra seria, le souvenir du Pacha Selim nous ouvre les portes du sérail.",
    texte: [
      "Collaboration avec le metteur en scène sur l’adaptation des dialogues en français. Assister sur la direction d’acteur dans les parties parlées et chantées.",
      "“Dans notre mise en scène, le sérail devient un palais-cage : des cages suspendues et diaphanes où chaque personnage est captif de son désir, de sa fidélité ou de sa brutalité. Nous avons tendu au maximum le contraste entre les personnages nobles hérités de l’opéra seria et les figures de l’opéra bouffe, dont la légèreté révèle souvent une vérité plus crue. Nous avons situé l’action dans un Orient des années 1920, à l’aube de la République turque, où un monde ancien vacille, à l’image des sentiments des personnages. Chez Mozart, il n’y a jamais d’amour pleinement heureux, seulement des cœurs qui essaient d’aimer, entre regrets et espoir.”"
    ],
    note: "Jean-Christophe MAST (metteur en scène)",
    fiche: [
      ["Œuvre", "*Die Entführung aus dem Serail*, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Opéra de Saint-Étienne"],
      ["Dates", "Janvier – juin 2025"]
    ],
    equipe: [
      ["Équipe artistique", [
        ["Direction musicale", "Giuseppe Grazioli"],
        ["Mise en scène", "Jean-Christophe Mast"],
        ["Décors, costumes", "Jérôme Bourdin"],
        ["Lumières", "Michel Theuil"],
        ["Création maquillage et coiffures", "Corinne Tasso"],
        ["Assistante à la mise en scène", "Fleur de Becdelièvre"]
      ]],
      ["Distribution", [
        ["Konstanze", "Ruth Iniesta"],
        ["Blondchen", "Marie-Eve Munger"],
        ["Belmonte", "Benoît-Joseph Meier"],
        ["Pedrillo", "Kaëlig Boché"],
        ["Osmin", "Sulkhan Jaiani"],
        ["Selim Bassa, le Pacha (rôle parlé)", "Denis Baronnet"]
      ]],
      ["", [
        "Orchestre Symphonique Saint-Étienne Loire",
        "Chœur Lyrique Saint-Étienne Loire",
        ["Direction", "Laurent Touche"],
        ["Décors et costumes réalisés par", "les ateliers de l’Opéra de Saint-Étienne"]
      ]]
    ],
    pdf: null,
    creditPhotos: "Cyrille Cauvet - Opéra de Saint-Etienne",
    imageAccueil: "images/enlevement-1.jpg",
    images: [
      ["images/enlevement-1.jpg", "Kaëlig Boché (Pedrillo), Sulkhan Jaiani (Osmin), artistes de la figuration"],
      ["images/enlevement-2.jpg", "Kaëlig Boché (Pedrillo), Sulkhan Jaiani (Osmin)"]
    ]
  }
];
