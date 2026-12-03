import property28743871 from "@/assets/property-28743871.webp";
import property15163372 from "@/assets/property-15163372.webp";

import property11366995 from "@/assets/property-11366995.webp";
import property19674845 from "@/assets/property-19674845.webp";
import property26501194 from "@/assets/property-26501194.webp";
import property21600052 from "@/assets/property-21600052.webp";
import property19326119 from "@/assets/property-19326119.webp";
import property16828271 from "@/assets/property-16828271.webp";
import property22872864 from "@/assets/property-22872864.webp";
import property18249217 from "@/assets/property-18249217.webp";
import property15159365 from "@/assets/property-15159365.webp";
import property22864394 from "@/assets/property-22864394.webp";
import property14821222 from "@/assets/property-14821222.webp";
import property12304022 from "@/assets/property-12304022.webp";
import property18600312 from "@/assets/property-18600312.webp";
import property23538045 from "@/assets/property-23538045.webp";
import property27781728 from "@/assets/property-27781728.webp";
import property26634717 from "@/assets/property-26634717.webp";
import property18774256 from "@/assets/property-18774256.webp";

export interface Property {
  id: string;
  address: string;
  city: string;
  price: string;
  type: string;
  bedrooms: string;
  bathrooms: string;
  powderRooms?: string;
  area: string;
  lotSize?: string;
  yearBuilt?: string;
  description: string;
  image: string;
  remaxUrl: string;
  mls: string;
  status: "active" | "sold" | "pending" | "rent" | "rented";
}

export const properties: Property[] = [
  {
    id: "11366995",
    address: "7 Rue du Chinook",
    city: "Gatineau (Hull, Plateau de la Capitale)",
    price: "949 900 $",
    type: "Triplex",
    bedrooms: "2",
    bathrooms: "1",
    area: "2 157 pi²",
    yearBuilt: "1999",
    description:
      "Rare triplex isolé avec garage dans le Plateau de la Capitale, à deux pas du parc de la Gatineau. 3 logements de 2 chambres chacun avec salle de bain et salle de lavage. Cour arrière privée sans voisins à l'arrière. Revenus sous le marché, potentiel d'optimisation intéressant.",
    image: property11366995,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/triplex-a-vendre/7-rue-du-chinook-gatineau-hull-plateau-de-la-capitale-11366995",
    mls: "11366995",
    status: "sold",
  },
  {
    id: "15163372",
    address: "32 Rue de Laperrière",
    city: "Gatineau (Limbour)",
    price: "649 900 $",
    type: "Maison à étages",
    bedrooms: "4",
    bathrooms: "2",
    powderRooms: "1",
    area: "1 639 pi²",
    lotSize: "47 271 pi²",
    yearBuilt: "1993",
    description:
      "Superbe propriété clé en main sur un vaste terrain d'un acre, adossée au golf Touraine. 4 chambres, 2 salles de bains, garage, aire ouverte cuisine/salle à manger, deux salons dont un avec foyer électrique. Sous-sol avec immense salle familiale.",
    image: property15163372,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-gatineau/32-rue-de-laperriere/15163372",
    mls: "15163372",
    status: "sold",
  },
  {
    id: "28743871",
    address: "10 Rue Laviolette",
    city: "Cantley",
    price: "559 800 $",
    type: "Split level - Paliers multiples",
    bedrooms: "3",
    bathrooms: "1",
    powderRooms: "1",
    area: "1 042 pi²",
    lotSize: "45 793 pi²",
    yearBuilt: "1995",
    description:
      "Un vrai coin de nature à quelques minutes de la ville : terrain boisé de 45 793 pi², sans voisins arrière, offrant intimité, calme et un mode de vie axé sur le plein air. Maison modernisée de 3 chambres, concept aire ouverte, garage et stationnement pour plusieurs véhicules.",
    image: property28743871,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/10-rue-laviolette-cantley-cantley-28743871",
    mls: "28743871",
    status: "sold",
  },
  {
    id: "18774256",
    address: "53 Rue Marie-Louise-McGregor",
    city: "Gatineau (Buckingham, Buckingham Est)",
    price: "389 900 $",
    type: "Maison de plain-pied",
    bedrooms: "3",
    bathrooms: "1",
    area: "1 240 pi²",
    lotSize: "396 m²",
    yearBuilt: "2008",
    description:
      "Maison de plain-pied construite en 2008 dans un secteur résidentiel de Buckingham Est. Les 3 chambres sont au rez-de-chaussée, comme la salle de lavage. La thermopompe murale et la génératrice restent avec la maison. Pour une voiture électrique, la borne de recharge est déjà installée et incluse. À l'arrière, la cour est privée. L'hôpital de Buckingham et l'autoroute 50 sont à proximité.",
    image: property18774256,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/53-rue-marie-louise-mcgregor-gatineau-buckingham-buckingham-est-18774256",
    mls: "18774256",
    status: "active",
  },
  {
    id: "26634717",
    address: "188 Rue des Hautes-Rives",
    city: "Gatineau (Aylmer, Vieux-Aylmer, Des Cèdres, Marina)",
    price: "2 485 $/mois",
    type: "Maison à étages (location)",
    bedrooms: "3",
    bathrooms: "1",
    powderRooms: "1",
    area: "1 455 pi²",
    lotSize: "4 718 pi²",
    yearBuilt: "1994",
    description:
      "Jumelé de 3 chambres à louer dans Des Cèdres, à Aylmer, disponible dès le 1er décembre 2026. La salle de bains de l'étage a une douche vitrée en coin et un bain autoportant, avec une salle d'eau au rez-de-chaussée. Le sous-sol aménagé ajoute une salle familiale et un bureau. La climatisation centrale est incluse, tout comme la laveuse et le lave-vaisselle. Côté extérieur, le terrain clôturé a une remise et deux places dans l'allée. Bail de 1 an, à distance de marche de la marina d'Aylmer et de la piste cyclable.",
    image: property26634717,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-louer-outaouais/188-rue-des-hautes-rives-gatineau-aylmer-vieux-aylmer-des-cedres-marina-26634717",
    mls: "26634717",
    status: "rent",
  },
  {
    id: "27781728",
    address: "307 Rue Champlain",
    city: "Gatineau (Hull, Île de Hull)",
    price: "529 900 $",
    type: "Triplex",
    bedrooms: "1",
    bathrooms: "1",
    area: "1 685 pi²",
    lotSize: "3 267 pi²",
    yearBuilt: "1903",
    description:
      "Triplex détaché de 1903 sur l'Île de Hull, près du parc Jacques-Cartier et des ponts vers Ottawa. Les trois logements sont loués, dont un loft sur deux niveaux, pour des revenus bruts de 35 400 $ par année. L'immeuble a gardé son caractère d'origine sur une rue résidentielle desservie par l'autobus, avec l'aqueduc et l'égout de la Ville et un terrain clôturé. Selon le vendeur, la salle de bain du logement 3 a été refaite au complet et une poutre de soutien a été ajoutée au vide sanitaire en 2025. Vente sans garantie légale.",
    image: property27781728,
    remaxUrl:
      "https://www.centris.ca/fr/triplex~a-vendre~gatineau-hull/27781728",
    mls: "27781728",
    status: "active",
  },
  {
    id: "23538045",
    address: "6 Ch. du Carrefour",
    city: "Pontiac (Luskville)",
    price: "76 500 $",
    type: "Terrain (résidentiel)",
    bedrooms: "—",
    bathrooms: "—",
    area: "—",
    lotSize: "44 845 pi²",
    yearBuilt: "—",
    description:
      "Terrain boisé d'environ 1 acre (4 166,2 m²) dans le secteur de la Plage Bélisle, à Luskville, à quelques minutes de marche de la rivière des Outaouais. La façade fait 67,65 m sur un chemin privé. En septembre 2026, la Municipalité de Pontiac a confirmé par écrit qu'on peut y construire et que la superficie du lot est protégée par droits acquis. Le terrain n'est pas desservi, donc il faut prévoir un puits et une installation septique. TPS et TVQ en sus du prix, et le dossier complet est disponible sur demande.",
    image: property23538045,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/terrain-a-vendre-outaouais/6-ch-du-carrefour-pontiac-luskville-23538045",
    mls: "23538045",
    status: "active",
  },
  {
    id: "18600312",
    address: "45 Rue des Louveteaux",
    city: "Gatineau (Aylmer, Plateau de la Capitale)",
    price: "639 900 $",
    type: "Maison à étages",
    bedrooms: "4",
    bathrooms: "1",
    powderRooms: "1",
    area: "1 725 pi²",
    lotSize: "4 876 pi²",
    yearBuilt: "2008",
    description:
      "Maison à étages de 4 chambres dans un secteur familial du Plateau de la Capitale. Le salon a un foyer au gaz et le sous-sol est entièrement aménagé, avec une hauteur de 6 pieds et plus. Garage attaché et allée asphaltée. Cour arrière plate et clôturée avec piscine hors terre, gazebo en bois et remise. Écoles, CPE, parcs et pistes cyclables à proximité, avec un accès rapide à l'autoroute.",
    image: property18600312,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/45-rue-des-louveteaux-gatineau-aylmer-plateau-de-la-capitale-18600312",
    mls: "18600312",
    status: "active",
  },
  {
    id: "19674845",
    address: "310 Boul. d'Europe, app. 6",
    city: "Gatineau (Aylmer, Plateau de la Capitale)",
    price: "1 975 $/mois",
    type: "Condo, appartement (location)",
    bedrooms: "2",
    bathrooms: "1",
    area: "1 240 pi²",
    yearBuilt: "2009",
    description:
      "Condo lumineux de 2 chambres au Plateau de la Capitale. Plafonds de 9 pieds, électros inclus, climatiseur mural, 1 stationnement, remise et patio privés. Disponible le 1er juin 2026.",
    image: property19674845,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/condo-a-louer-outaouais/310-boul-d-europe-gatineau-aylmer-plateau-de-la-capitale-19674845",
    mls: "19674845",
    status: "rented",
  },
  {
    id: "26501194",
    address: "383 Boul. des Grives, app. 4",
    city: "Gatineau (Hull, Plateau de la Capitale)",
    price: "282 900 $",
    type: "Appartement",
    bedrooms: "2",
    bathrooms: "1",
    area: "1 144 pi²",
    yearBuilt: "2006",
    description:
      "Unité de coin au dernier étage sans voisin au-dessus. Condo lumineux de 1 144 pi² au coeur du Plateau avec 2 grandes chambres, dont la principale avec walk-in. Aire ouverte avec foyer électrique et porte-patio, cuisine fonctionnelle, salle de bain, salle de lavage et rangement. Climatiseur mural, lave-vaisselle et cuisinière inclus. À distance de marche des écoles, d'un parc et de la piste cyclable, près de l'autoroute et des services. Bâtiment bien géré avec étude de fonds de prévoyance.",
    image: property26501194,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-hull/383-boul-des-grives/26501194",
    mls: "26501194",
    status: "active",
  },
  {
    id: "21600052",
    address: "516 Rue Notre-Dame",
    city: "Gatineau (Gatineau, Achbar)",
    price: "364 900 $",
    type: "Maison de plain-pied",
    bedrooms: "3",
    bathrooms: "1",
    area: "1 187 pi²",
    lotSize: "5 000 pi²",
    yearBuilt: "1930",
    description:
      "Bungalow de 1930 dans Achbar, avec plusieurs rénovations majeures et prêt à habiter. On y trouve 3 chambres, une salle de bain, du bois franc au salon et à la salle à manger, plus un poêle au bois. Tous les électroménagers sont inclus. Le sous-sol de plus de 6 pieds reste à finir à votre goût. Terrain de 5 000 pi² près du boulevard Maloney et des services du quartier.",
    image: property21600052,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-gatineau/516-rue-notre-dame/21600052",
    mls: "21600052",
    status: "active",
  },
  {
    id: "19326119",
    address: "71 Rue Lessard",
    city: "Gatineau (Hull, Lac des Fées / Wrightville)",
    price: "1 029 900 $",
    type: "Quadruplex",
    bedrooms: "3",
    bathrooms: "1",
    area: "673,30 m² (terrain)",
    yearBuilt: "1968",
    description:
      "Opportunité d'investissement rare. Évaluation agréée 2025 en main (1,15 M$). Revenu potentiel de 64 140 $/an avec 2 logements de 3 chambres aux étages et 2 logements d'une chambre au sous-sol, entièrement reconstruits en 2024-2025 (charpente, électricité, plomberie, finition, fenêtres Energy Star). Canalisation sous-dalle en PVC, échangeur d'air, entrée électrique refaite avec compteurs individuels à l'extérieur. Chauffage à l'eau chaude au gaz naturel. Garage détaché double, 9 stationnements. Rue tranquille en coin, à distance de marche des commerces, écoles et transport en commun.",
    image: property19326119,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-hull/71-rue-lessard/19326119",
    mls: "19326119",
    status: "sold",
  },
  {
    id: "16828271",
    address: "312 Rue Le Gallois",
    city: "Gatineau (Gatineau, Ferme Limbour, Limbour)",
    price: "649 900 $",
    type: "Maison à étages",
    bedrooms: "4",
    bathrooms: "2",
    powderRooms: "1",
    area: "1 485 pi²",
    lotSize: "4 844 pi²",
    yearBuilt: "2004",
    description:
      "Coup de coeur familial dans le secteur de la Ferme Limbour, à distance de marche de l'école du Vallon et de son parc. Propriété isolée à étages de 1 485 pi² offrant 4 chambres, 2 salles de bain complètes et une salle d'eau. Cuisine avec nombreuses armoires ouverte sur la salle à manger. Sous-sol entièrement aménagé. Vaste cour arrière avec piscine hors terre, balcon, grande remise et garage attaché. Clé en main.",
    image: property16828271,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-gatineau/312-rue-le-gallois/16828271",
    mls: "16828271",
    status: "sold",
  },
  {
    id: "21358006",
    address: "188 Rue des Hautes-Rives",
    city: "Gatineau (Aylmer, Vieux-Aylmer, Des Cèdres, Marina)",
    price: "459 900 $",
    type: "Maison à étages",
    bedrooms: "3",
    bathrooms: "1",
    powderRooms: "1",
    area: "1 455 pi²",
    lotSize: "4 718 pi²",
    yearBuilt: "1994",
    description:
      "Charmante maison jumelée de 3 chambres dans un secteur familial du Vieux-Aylmer. Salle de bain rénovée avec douche vitrée en coin et bain autoportant. Le sous-sol aménagé offre un espace de vie supplémentaire. À proximité de la marina d'Aylmer, des parcs, des commerces et des services. Libre immédiatement avec possibilité de prise de possession rapide.",
    image: property22872864,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/188-rue-des-hautes-rives-gatineau-aylmer-vieux-aylmer-des-cedres-marina-21358006",
    mls: "21358006",
    status: "active",
  },
  {
    id: "15191323",
    address: "14 Imp. de la Descente",
    city: "Gatineau (Aylmer, Vieux-Aylmer, Des Cèdres, Marina)",
    price: "517 900 $",
    type: "Maison de plain-pied",
    bedrooms: "3",
    bathrooms: "2",
    area: "966 pi²",
    lotSize: "5 000 pi²",
    yearBuilt: "1974",
    description:
      "Plain-pied bien entretenu directement à la marina d'Aylmer, dans une impasse tranquille. 3 chambres et 2 salles de bain, plancher chauffant dans la cuisine et la salle à manger, fenêtres (2012) et panneau électrique (2016). Sous-sol aménagé avec 2e cuisine, chambre et salle de bain, pratique pour un proche qui veut son intimité. Rivière des Outaouais, sentiers riverains et commerces du Vieux-Aylmer à distance de marche.",
    image: property22864394,
    remaxUrl:
      "https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/14-imp-de-la-descente-gatineau-aylmer-vieux-aylmer-des-cedres-marina-15191323",
    mls: "15191323",
    status: "active",
  },
  {
    id: "14821222",
    address: "236 Rue Church",
    city: "Gatineau (Buckingham, Buckingham Est)",
    price: "448 000 $",
    type: "Maison de plain-pied",
    bedrooms: "3",
    bathrooms: "2",
    area: "1 148 pi²",
    lotSize: "7 200 pi²",
    yearBuilt: "1960",
    description:
      "Magnifique bungalow rénové clé en main de 3 chambres et 2 salles de bains, à quelques minutes du centre-ville de Buckingham. Cuisine moderne avec grand îlot central, spacieuse salle familiale rétro avec coin bar, garage attaché double largeur et sous-sol entièrement aménagé. Grande cour avec portail pour véhicule récréatif. Certaines pièces sont présentées avec mise en scène virtuelle (IA).",
    image: property14821222,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-buckingham/236-rue-church/14821222",
    mls: "14821222",
    status: "active",
  },
  {
    id: "12304022",
    address: "47 Rue Brook",
    city: "Gatineau (Aylmer, Vieux Aylmer / Des Cèdres / Marina)",
    price: "399 900 $",
    type: "Maison à étages",
    bedrooms: "3",
    bathrooms: "1 + 1 salle d'eau",
    area: "1 425 pi²",
    lotSize: "4 302 pi²",
    yearBuilt: "1885",
    description:
      "Charmante maison unifamiliale rénovée au coeur du Vieux-Aylmer : 3 chambres, 1 salle de bains complète et 1 salle d'eau. Entretien impeccable et nombreuses rénovations au fil des ans. À distance de marche de la marina d'Aylmer, de la rue Principale, de ses cafés, restaurants et boutiques.",
    image: property12304022,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-aylmer/47-rue-brook/12304022",
    mls: "12304022",
    status: "active",
  },
  {
    id: "18249217",
    address: "1609 Boul. St-René E.",
    city: "Gatineau (Gatineau, Des Fleurs / Rémi Berthiaume / Cheval Blanc)",
    price: "499 900 $",
    type: "Maison à étages",
    bedrooms: "3",
    bathrooms: "3",
    powderRooms: "1",
    area: "3 664 pi² (terrain)",
    lotSize: "3 664 pi²",
    yearBuilt: "2024",
    description:
      "Construite en 2024, cette maison détachée offre une configuration rare à Gatineau : 3 chambres et 3 salles de bain complètes plus une salle d'eau, dont une privée pour chaque chambre de l'étage. Aire ouverte au rez-de-chaussée, cuisine avec îlot central, électroménagers inclus. Chambre principale avec salle de bain attenante et walk-in. Sous-sol entièrement aménagé : salle familiale, 3e chambre, salle de bain et salle de lavage. Climatisation centrale, échangeur d'air, stationnement pour 5 voitures. Secteur familial près des écoles, parcs et autobus, à moins de 20 minutes d'Ottawa. Occupation en 30 jours.",
    image: property18249217,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/gatineau-gatineau/1609-boul-st-rene-e/18249217",
    mls: "18249217",
    status: "active",
  },
  {
    id: "15159365",
    address: "767 Ch. du Fort",
    city: "Val-des-Monts (Perkins)",
    price: "59 999 $",
    type: "Terrain (résidentiel)",
    bedrooms: "—",
    bathrooms: "—",
    area: "1,7 acre (6 884,7 m²)",
    lotSize: "1,7 acre",
    description:
      "Magnifique terrain boisé de 1,7 acre (6 884,7 m²) offrant une possibilité de vue sur le lac Newcombe. Fait rare : les droits acquis et l'accès sont confirmés par écrit par la Municipalité, lettre à l'appui, et le terrain bénéficie d'un droit de passage notarié et perpétuel depuis le chemin du Fort, à pied comme en véhicule. Situé en retrait du chemin, à environ 30 minutes de Gatineau, il offre un environnement paisible et privé, entouré par la nature, idéal pour concrétiser votre projet de construction. Électricité disponible au chemin.",
    image: property15159365,
    remaxUrl:
      "https://remax-direct.com/fr/nos-proprietes/val-des-monts/767-ch-du-fort/15159365",
    mls: "15159365",
    status: "active",
  },
];
