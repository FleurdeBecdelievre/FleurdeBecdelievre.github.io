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
    accroche: "Un atelier théorique et pratique, où un thème est porté à la scène chaque année : mise en scène, dramaturgie, lumière, scénographie et interprétation.", // petit texte qui apparaît au survol sur l'accueil
    texte: [
      "L’atelier propose un travail à la fois théorique et pratique à partir d’un thème qui est porté à la scène en fin d’année. Durant tout le processus, les participant·es sont invité·es à se poser la question de la présence du corps dans un espace spécifique qui est celui défini par le discours musical. Toute forme d’expression musicale, théâtrale, chorégraphique est prise en compte.",
      "J’ai eu la possibilité de participer à l’élaboration d’un spectacle en occupant les fonctions suivantes : metteure en scène, dramaturge, éclairagiste, scénographe, interprète (chant, théâtre)."
    ],
    citation: "",
    fiche: [
      ["Rôle", "Metteure en scène, dramaturge et scénographe"],
      ["Cadre", "Atelier dramaturgie, Université Paris 8 (Musicologie)"],
      ["Direction pédagogique", "Carmelo Agnello"],
      ["Spectacles", ["Récits en scène : les dessous de la parole (2023)", "Des mots, des voix… (juin 2024)", "Corps à cœurs (juin 2026)"]],
      ["Années", "2023 – 2026"]
    ],
    pdf: null,                      // null = pas de bouton PDF pour ce projet
    imageAccueil: "images/atelier-repetition.jpg",
    images: [
      ["images/atelier-repetition.jpg", "En répétition"],
      ["images/atelier-des-mots-des-voix.jpg", "Des mots, des voix…, affiche, juin 2024"],
      ["images/atelier-corps-a-coeurs.jpg", "Corps à cœurs, affiche, juin 2026"]
    ]
  },
  {
    id: "la-danse-des-morts",
    numero: "II",
    titre: "La Danse des morts",
    couleur: "bordeaux",
    sousTitre: "Arthur Honegger",
    accroche: "Dans une église, un tourbillon infernal de voix et de danseurs : la mort s’y déplace comme un murmure d’étourneaux.",
    texte: [
      "Projet artistique dans le cadre du cours « Histoire dans la Musique et la Musique dans l’Histoire » de Clotilde Verwaerde à l’Université Paris 8.",
      "La scène se passe dans une église, monument qui permet une spatialisation des voix et une proximité avec le spectateur. Il se dégage de cette œuvre un tourbillon infernal grâce à l’écriture musicale de l’orchestre et à l’écriture polyphonique du chœur.",
      "Ce vertige est incarné par des danseurs, qui représentent la mort et des personnages du XXᵉ siècle. Pour la mort, celle-ci se déplace en groupe comme un murmure d’étourneaux. Il y a également des danses traditionnelles du Moyen Âge qui se transforment petit à petit en danses triviales inspirées de la chorégraphie du Sacre du printemps."
    ],
    citation: "La mort se déplace en groupe comme un murmure d’étourneaux.",
    fiche: [
      ["Œuvre", "La Danse des morts, H. 131 : II. Danse des morts"],
      ["Compositeur", "Arthur Honegger"],
      ["Cadre", "Cours de Clotilde Verwaerde, Université Paris 8"],
      ["Rôle", "À compléter"],
      ["Année", "À compléter"]
    ],
    pdf: "",                        // ← mettre ici le lien du PDF
    imageAccueil: "images/danse-des-morts-1.jpg",
    images: [
      ["images/danse-des-morts-1.jpg", "Gravure, « Der König »"],
      ["images/danse-des-morts-2.jpg", "Gravure, danse macabre"]
    ]
  },
  {
    id: "elisir-d-amore",
    numero: "III",
    titre: "L’Elisir d’Amore",
    couleur: "vert",
    sousTitre: "Gaetano Donizetti",
    accroche: "L’Elisir d’Amore relu à la lumière de la Commedia dell’Arte : masques, contrastes et personnages au bord de la caricature.",
    texte: [
      "Projet artistique de fin de Licence de Musicologie à l’Université Paris 8.",
      "La plupart des représentations de L’Elisir d’Amore représentent la campagne avec les bottes de paille et le soleil. Finalement, en lisant la genèse de cette œuvre, je me suis aperçue de la forte influence de la Commedia dell’Arte sur les personnages et sur l’histoire.",
      "J’ai poussé cette réflexion jusqu’au bout. C’est une gageure, car il ne faut pas tomber dans la caricature, sinon l’empathie et l’identification du spectateur ne se feront pas. Mais nous pouvons jouer avec tous les contrastes que donne cette thématique : porter ou non un masque à certains moments, la caractérisation des personnages qui rend le moment comique, représentation ou non-représentation… Il y a une forte palette à explorer."
    ],
    citation: "Il y a une forte palette à explorer.",
    fiche: [
      ["Œuvre", "L’Elisir d’Amore, Donizetti"],
      ["Cadre", "Projet de fin de Licence de Musicologie, Université Paris 8"],
      ["Rôle", "À compléter"],
      ["Année", "À compléter"]
    ],
    pdf: "",                        // ← mettre ici le lien du PDF
    imageAccueil: "images/elisir-1.jpg",
    images: [
      ["images/elisir-1.jpg", "Référence picturale"],
      ["images/elisir-2.jpg", "Référence picturale, personnages"],
      ["images/elisir-3.jpg", "Scène comique, les escaliers du proscenium divergent"]
    ]
  },
  {
    id: "don-giovanni",
    numero: "IV",
    titre: "Don Giovanni",
    couleur: "bordeaux",
    sousTitre: "Wolfgang Amadeus Mozart",
    accroche: "Assister à la création de la mise en scène : dramaturgie, chorégraphies et direction d’acteurs aux côtés du metteur en scène.",
    texte: [
      "Assister à la création de la mise en scène et collaborer avec le metteur en scène sur la dramaturgie, les chorégraphies et la direction d’acteurs."
    ],
    citation: "",
    fiche: [
      ["Œuvre", "Don Giovanni, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Festival des Soirées Lyriques de Sanxay"],
      ["Dates", "Novembre 2022 – août 2023"]
    ],
    pdf: null,
    imageAccueil: "images/don-giovanni-spectacle-1.jpg",
    images: [
      ["images/don-giovanni-travail-1.jpg", "En travail"],
      ["images/don-giovanni-spectacle-1.jpg", "Spectacle"],
      ["images/don-giovanni-spectacle-2.jpg", "Spectacle, vue d’ensemble du plateau"],
      ["images/don-giovanni-spectacle-3.jpg", "Spectacle"]
    ]
  },
  {
    id: "enlevement-au-serail",
    numero: "V",
    titre: "L’Enlèvement au Sérail",
    couleur: "vert",
    sousTitre: "Wolfgang Amadeus Mozart",
    accroche: "Un sérail fantasmé, souvenir du Pacha Selim : une comédie de cages légères, entre opéra bouffe et opéra seria.",
    texte: [
      "Collaboration avec le metteur en scène sur l’adaptation des dialogues en français. Assister sur la direction d’acteurs dans les parties parlées et chantées.",
      "Tout l’opéra est une réminiscence de ce que le Pacha Selim a vécu avec Konstanze. C’est une mise en scène fondée autour de ce personnage, qui est le seul à ne pas chanter dans l’opéra. Nous avons insisté sur le jeu d’acteur et l’évolution des sentiments du personnage.",
      "Pour le décor, nous avons eu l’idée du souvenir : le sérail est fantasmé, comme on l’imaginait au XVIIIᵉ siècle. C’est une prison, mais nous avons joué sur le thème du rêve en faisant des cages en moucharabieh, donc légères et avec des transparences.",
      "Nous avons traité cet opéra comme une comédie, dans les dialogues et les chorégraphies, avec le contraste entre les personnages de l’opéra bouffe (Pedrillo, Blondchen, Osmin) et ceux de l’opéra seria (Konstanze et Belmonte)."
    ],
    citation: "Tout l’opéra est une réminiscence de ce que le Pacha Selim a vécu avec Konstanze.",
    fiche: [
      ["Œuvre", "Die Entführung aus dem Serail, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Opéra de Saint-Étienne"],
      ["Dates", "Janvier – juin 2025"]
    ],
    pdf: null,
    imageAccueil: "images/enlevement-1.jpg",
    images: [
      ["images/enlevement-1.jpg", "Spectacle"],
      ["images/enlevement-2.jpg", "Spectacle, rideau"]
    ]
  }
];
