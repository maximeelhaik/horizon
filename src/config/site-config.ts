/**
 * SITE CONFIGURATION
 * All texts and SEO variables for the Horizon site.
 * Harmonized for fabrica visual style with Horizon persona.
 */
export const SITE_CONFIG = {
  brand: {
    name: "Horizon",
    slogan: "Une image qui ressemble à ce que vous faites vraiment.",
    description: "Horizon est un studio créatif parisien. On construit des identités de marque pour des structures qui ont du fond — direction artistique, photographie éditoriale, design graphique, site web. En un seul projet, pensé d'un bout à l'autre.",
    foundingYear: 2024,
    location: "Paris, FR",
  },
  navigation: [
    { label: "Studio", href: "#studio" },
    { label: "Projets", href: "#projets" },
    { label: "Offres", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    title: "Horizon®",
    subtitle: "L'image que vous méritez, construite d'un seul tenant.",
    paragraph: "Vous savez ce que vous faites. La question, c'est si ça se voit. Horizon construit des identités de marque pour des lieux, des artisans et des créateurs parisiens — sans silo entre les disciplines, et sans vous faire choisir entre votre vision et votre budget.",
    cta: "Parler de votre projet",
  },
  stats: [
    { value: "15+", label: "Projets livrés" },
    { value: "4", label: "Disciplines en un seul studio" },
    { value: "100%", label: "Projets pensés de A à Z" },
    { value: "Paris", label: "Ancré ici, visible partout" },
  ],
  services: [
    {
      id: "001",
      title: "L'Origine",
      description: "Vous démarrez. Vous avez l'univers, la vision, peut-être quelques clients. Ce qu'il manque, c'est une image qui tient. On construit votre identité de marque complète : direction artistique, logo, photographie éditoriale, site web. Un seul projet, pas dix prestataires.",
      categories: ["Branding", "Stratégie", "Photographie", "Logo design", "Typographie", "Web Design"]
    },
    {
      id: "002",
      title: "L'Évolution",
      description: "Ce que vous montrez ne correspond plus à ce que vous faites. Vous avez évolué — votre image, non. On audite l'existant, on déconstruit ce qui date, et on recompose une identité plus juste, sans repartir de zéro.",
      categories: ["Audit d'image", "Évolution graphique", "Direction Photo", "Mise à jour web"]
    },
    {
      id: "003",
      title: "Direction Artistique",
      description: "Vous produisez du contenu. Régulièrement. Mais sans fil conducteur, chaque post repart de zéro. On pose un cadre esthétique clair — moodboards, tons, formats — pour que tout ce que vous publiez soit reconnaissable au premier coup d'œil.",
      categories: ["Moodboards", "Ligne éditoriale", "Curating", "Content Design"]
    }
  ],
  projects: [
    {
      slug: "boltshift",
      title: "Boltshift.",
      year: "2025",
      client: "Boltshift AI",
      categories: ["IA", "Branding", "Web"],
      challenge: "Boltshift est une entreprise pionnière dans l'IA générative. Leur identité ne reflétait ni la puissance technologique ni l'élégance de leurs modèles. Nous devions créer une image premium pour une industrie complexe.",
      result: "Une refonte complète de leur plateforme web, appuyée par une direction artistique sombre et fluide. Les animations organiques traduisent la pensée de la machine tout en restant fondamentalement humaines.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1634260580980-df89b9d038cc?q=80&w=1000&auto=format&fit=crop"
      ]
    },
    {
      slug: "ephemeral",
      title: "Ephemeral.",
      year: "2025",
      client: "Galerie Ephemeral",
      categories: ["Photographie", "Graphisme"],
      challenge: "Une galerie d'art contemporain éphémère cherchait à documenter et promouvoir ses expositions. Le défi était de s'effacer au profit des œuvres tout en affirmant une identité forte.",
      result: "Une direction photographique immersive et un design graphique minimaliste basé sur la grille. Tout est fait pour laisser la place à l'art, encadré par des lignes architecturales invisibles.",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507643179773-3e975d7ac515?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop"
      ]
    },
    {
      slug: "powersurge",
      title: "Powersurge.",
      year: "2024",
      client: "Atelier Powersurge",
      categories: ["Branding", "Direction Artistique"],
      challenge: "Powersurge redéfinit la céramique moderne de manière sculpturale et imposante. Leur marque était trop classique et étouffait la force de leurs propres pièces.",
      result: "Un rebranding jouant sur l'aspect minéral et brutaliste, avec une sélection de polices de caractères fortes et une palette de couleurs reprenant la texture de la terre cuite.",
      image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1563200780-60b2ebcf9dca?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1481408018744-b873d6e5a639?q=80&w=1000&auto=format&fit=crop"
      ]
    },
    {
      slug: "mastermail",
      title: "Mastermail.",
      year: "2024",
      client: "Mastermail SaaS",
      categories: ["Web", "IA"],
      challenge: "Mastermail est un outil d'automatisation dopé à l'IA pour professionnels. Le flux utilisateur était complexe et l'interface manquait d'une touche de sophistication.",
      result: "Une plateforme web élégante, des interactions affinées à la main et une refonte complète de leur funnel de conversion, menant à une augmentation massive de leur rétention.",
      image: "https://images.unsplash.com/photo-1579546128583-a24a660efe3f?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"
      ]
    }
  ],
  footer: {
    address: "75001 Paris, France",
    email: "hello@horizon-studio.com",
    socials: [
      { platform: "Instagram", url: "#" },
      { platform: "LinkedIn", url: "#" },
      { platform: "X", url: "#" },
    ]
  },
  team: {
    founder: {
      name: "Max Elhaik",
      role: "Fondateur",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      cta: "Contact",
      signature: "Maxime Elhaik", // For future signature use
    }
  }
};
