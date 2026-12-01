const BASE = import.meta.env?.BASE_URL ?? "/";

export type TreeCategory = "all" | "threatened" | "heritage";

export interface TreeSpecies {
  id: string;
  number: string;
  commonName: string;
  botanicalName: string;
  shortStatus: string;
  fullStatus: string;
  category: Exclude<TreeCategory, "all">;
  habitat: string;
  protectionNote: string;
  summary: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const PROTECTED_TREES: TreeSpecies[] = [
  {
    id: "swamp-fig",
    number: "01",
    commonName: "Swamp Fig",
    botanicalName: "Ficus trichopoda",
    shortStatus: "Protected Tree · NFA",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · Least Concern",
    category: "heritage",
    habitat: "Coastal swamp forests, reedbeds & riverbanks along KZN wetlands",
    protectionNote: "Requires a DFFE licence before any root disturbance or pruning",
    summary:
      "Also known locally as the Hippo Fig, this wetland specialist sends out descending aerial roots that prop up wide canopies over slow-moving water. Its dense root mats anchor peat banks while year-round figs feed hornbills, monkeys, and aquatic wildlife.",
    image: `${BASE}assets/aistudio/swamp_hippo-fig_0dc357c4.jpg`,
    alt: "Glossy broad oval leaves of the Swamp Fig with pale veins extending over rippling dark wetland water",
  },
  {
    id: "real-yellowwood",
    number: "02",
    commonName: "Real Yellowwood",
    botanicalName: "Podocarpus latifolius",
    shortStatus: "National Tree · Protected",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · National Tree of South Africa",
    category: "heritage",
    habitat: "Coastal scarp, kloof & mistbelt indigenous forests",
    protectionNote: "Strictly protected across all indigenous Podocarpus & Afrocarpus species",
    summary:
      "South Africa's national tree is a slow-growing evergreen giant capable of living for several centuries in sheltered kloofs and coastal forests. Heavy historical logging for timber floorboards and beams left mature wild stands rare, placing every specimen under strict legal protection.",
    image: `${BASE}assets/aistudio/yellowood_48a7f3da.jpeg`,
    alt: "Dense evergreen canopy of an indigenous Yellowwood growing above reeds beside a rocky stream",
  },
  {
    id: "white-milkwood",
    number: "03",
    commonName: "White Milkwood",
    botanicalName: "Sideroxylon inerme",
    shortStatus: "Protected Tree · NFA",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · Coastal Heritage",
    category: "heritage",
    habitat: "Exposed coastal dunes, wind-swept headlands & littoral thicket",
    protectionNote: "Root zones and windbreak canopies are fenced prior to nearby clearing",
    summary:
      "A gnarled, salt-hardy evergreen famous for wind-sculpted canopies that shelter South African coastlines from gale-force sea spray. Individual trees live for hundreds of years, stabilising fragile coastal sands and yielding dark purple berries prized by birds.",
    image: `${BASE}assets/aistudio/image_50725c48.png`,
    alt: "Close-up of a White Milkwood branch with leathery dark green leaves and clusters of tiny greenish-white blossoms",
  },
  {
    id: "coastal-red-milkwood",
    number: "04",
    commonName: "Coastal Red Milkwood",
    botanicalName: "Mimusops caffra",
    shortStatus: "Protected Tree · NFA",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · Dune Stabiliser",
    category: "heritage",
    habitat: "Foredune forest & sea-facing coastal bush across KZN and Eastern Cape",
    protectionNote: "Protected dune-binding species; branches and trunks may not be felled without permit",
    summary:
      "Thriving right behind the high-tide mark, Coastal Red Milkwood earns its name as a 'walking tree' when wind-bent branches touch down and root into shifting dunes. Its tough blue-green foliage resists salt burn while sweet orange-red fruits sustain coastal birds and monkeys.",
    image: `${BASE}assets/aistudio/coastel-red-milkwood_0ea6df16.jpg`,
    alt: "Cluster of bright orange-red Coastal Red Milkwood fruits among leathery dark green leaves",
  },
  {
    id: "powder-puff-tree",
    number: "05",
    commonName: "Powder-puff Tree",
    botanicalName: "Barringtonia racemosa",
    shortStatus: "Protected Tree · NFA",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · Estuary & Swamp",
    category: "heritage",
    habitat: "Tidal estuaries, lagoon fringes & freshwater coastal swamp forest",
    protectionNote: "Protected estuarine indicator; coastal drainage and bank clearance are strictly avoided",
    summary:
      "Distinguished by long, hanging garlands of fragrant white-and-pink brush flowers that open after dusk for moths, bats, and early-morning bees. Its light woody fruits float along estuaries to establish new shoreline groves, making intact river mouths essential to its survival.",
    image: `${BASE}assets/aistudio/powderpufftree_c8ee0a4f.jpg`,
    alt: "Delicate pink-and-white tassel stamens of a Powder-puff Tree blossom visited by a honeybee",
  },
  {
    id: "black-stinkwood",
    number: "06",
    commonName: "Black Stinkwood",
    botanicalName: "Ocotea bullata",
    shortStatus: "Endangered · SANBI & NFA",
    fullStatus: "Endangered (SANBI Red List) · Protected Tree (National Forests Act)",
    category: "threatened",
    habitat: "Humid indigenous scarp, riverine & afrotemperate forest",
    protectionNote: "Endangered nationwide; zero tolerance for ring-barking or disturbance",
    summary:
      "Historically felled for prized dark timber and named for the spicy scent of freshly cut wood, Black Stinkwood now faces severe decline from illegal bark stripping for traditional medicine. Remaining canopy giants require strict protection so young root-coppice shoots can regenerate.",
    image: `${BASE}assets/aistudio/stinkwood_5d9b4963.jpg`,
    alt: "Tall pale-barked Black Stinkwood trunk rising into a high dappled indigenous forest canopy",
  },
  {
    id: "assegai-tree",
    number: "07",
    commonName: "Assegai Tree",
    botanicalName: "Curtisia dentata",
    shortStatus: "Near Threatened · NFA",
    fullStatus: "Near Threatened (SANBI Red List) · Protected Tree (National Forests Act)",
    category: "threatened",
    habitat: "Moist coastal scarp, mountain kloof & evergreen high forest",
    protectionNote: "Protected under the National Forests Act due to heavy bark harvesting pressure",
    summary:
      "Long valued for dense, elastic timber used in traditional spear shafts and wagon spokes, Assegai is recognised by coarsely toothed glossy leaves and clusters of white fleshy drupes. Widespread bark harvesting has thinned mature South Coast and Pondoland stands.",
    image: `${BASE}assets/aistudio/assegai_2cc57d4d.jpg`,
    alt: "Glossy serrated Assegai leaves beside hanging clusters of creamy-white berry-like drupes",
  },
  {
    id: "pondo-bushmans-tea",
    number: "08",
    commonName: "Pondo Bushman's Tea",
    botanicalName: "Lydenburgia abbottii",
    shortStatus: "Endangered · Pondoland Endemic",
    fullStatus: "Endangered (SANBI Red List) · Protected Tree (NFA, syn. Catha abbottii)",
    category: "threatened",
    habitat: "Steep Msikaba sandstone ravines & scarp forests along the KZN–Eastern Cape border",
    protectionNote: "Range-restricted endemic tree; even adjacent invasive clearing requires botanical supervision",
    summary:
      "One of Pondoland's rarest endemic forest trees, restricted to a handful of humid sandstone gorges near the South Coast border. Instantly identifiable by bright ochre-orange pigment exposed beneath its outer bark and roots, wild numbers are critically small.",
    image: `${BASE}assets/aistudio/pondo-bushmans-tea_c20105cc.jpeg`,
    alt: "Exposed golden-ochre bark and mossy surface root of Pondo Bushman's Tea on a forest floor",
  },
  {
    id: "cheesewood",
    number: "09",
    commonName: "Cheesewood",
    botanicalName: "Pittosporum viridiflorum",
    shortStatus: "Protected Tree · NFA",
    fullStatus: "Protected Tree (National Forests Act 84 of 1998) · Forest Margin",
    category: "heritage",
    habitat: "Coastal bush, forest margins, rocky outcrops & sheltered stream valleys",
    protectionNote: "Gazetted protected species (Tree No. 139); buffered during plot and margin clearing",
    summary:
      "A resilient indigenous margin tree bearing sweet-scented cream flowers in spring and golden capsules that split to display sticky bright-red seeds for birds. Although naturally adaptable, it carries national protection to curb unregulated medicinal bark stripping.",
    image: `${BASE}assets/aistudio/cheesewood_3d4d8280.jpg`,
    alt: "Clustered golden-green Cheesewood seed capsules nestled among smooth evergreen leaves",
  },
  {
    id: "red-stinkwood",
    number: "10",
    commonName: "Red Stinkwood",
    botanicalName: "Prunus africana",
    shortStatus: "Vulnerable · CITES & NFA",
    fullStatus: "Vulnerable (SANBI / IUCN) · CITES Appendix II & NFA Protected",
    category: "threatened",
    habitat: "Indigenous scarp forest, moist kloofs & mistbelt woodland",
    protectionNote: "Internationally regulated under CITES Appendix II and provincial conservation law",
    summary:
      "Known also as African Cherry, Red Stinkwood produces delicate sprays of white blossom and bitter-almond-scented bark heavily harvested for international medicinal markets. Steep population declines in KwaZulu-Natal make preserving surviving seed trees vital.",
    image: `${BASE}assets/aistudio/red-stinkwood_4f037d80.jpg`,
    alt: "Upright panicle of creamy-white Red Stinkwood blossoms with radiating stamens against dark foliage",
  },
  {
    id: "pondo-weeping-thorn",
    number: "11",
    commonName: "Pondo Weeping Thorn",
    botanicalName: "Colubrina nicholsonii",
    shortStatus: "Vulnerable D1 · Pondoland Endemic",
    fullStatus: "Vulnerable D1 (SANBI Red List) · Protected Tree (National Forests Act)",
    category: "threatened",
    habitat: "Shaded riverbanks inside steep coastal scarp gorges of Pondoland and southern KZN",
    protectionNote: "Fewer than 1,000 mature individuals estimated in the wild; strictly off-limits to cutting",
    summary:
      "A rare arching sub-canopy tree restricted to deep, rocky streambanks along the Pondoland–South Coast belt, with an area of occupancy under 20 km². Because wild seedlings seldom establish, colonies persist by vegetative layering where careful weed control keeps light gaps clean.",
    image: `${BASE}assets/aistudio/pondo-weeping-thorn_d016abd9.jpg`,
    alt: "Wavy-margined glossy green leaves and tiny white axillary flowers on a slender Pondo Weeping Thorn twig",
  },
  {
    id: "mangroves",
    number: "12",
    commonName: "Estuarine Mangroves",
    botanicalName: "Bruguiera gymnorrhiza & spp.",
    shortStatus: "Protected Trees · NFA",
    fullStatus: "Protected Trees (National Forests Act 84 of 1998) · Coastal Nursery",
    category: "heritage",
    habitat: "Intertidal estuaries, brackish lagoons & sheltered South Coast mudflats",
    protectionNote: "Protected estuarine habitat; zero clearing, dredging, or root trampling permitted",
    summary:
      "Southern KwaZulu-Natal estuaries support South Africa's southernmost stands of Black, Red, and White Mangroves. Their arched stilt roots and upright breathing pneumatophores calm tidal surge, trap silt, and shelter juvenile fish and crabs along the coast.",
    image: `${BASE}assets/aistudio/mangroves_99ea8e12.jpg`,
    alt: "Intertidal mangrove stand showing arching prop roots and upright breathing roots emerging from estuarine mud",
  },
];
