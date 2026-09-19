import { products, type Product } from "@/data/products";

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  productIds: number[];
  looks: { title: string; note: string; productIds: number[] }[];
};

export const collections: Collection[] = [
  {
    slug: "streetwear",
    name: "Streetwear",
    tagline: "Off-duty, on purpose",
    description: "Boxy overshirts, relaxed co-ords and easy layers cut for the city — everyday pieces with an Indian hand.",
    productIds: [9, 10, 14],
    looks: [
      { title: "The utility layer", note: "Olive overshirt thrown over a plain tee, sleeves pushed up.", productIds: [9, 10] },
      { title: "One-tone dressing", note: "Charcoal co-ord worn as a single suit of ease.", productIds: [10, 9] },
    ],
  },
  {
    slug: "sportswear",
    name: "Sportswear",
    tagline: "Move well, look better",
    description: "Quick-dry knits and breathable sets for training days, morning runs and everything in between.",
    productIds: [11, 12],
    looks: [
      { title: "Track days", note: "The full knit set with clean white trainers.", productIds: [11] },
      { title: "Court to café", note: "Sage polo and shorts, ready for a slow afternoon.", productIds: [12] },
    ],
  },
  {
    slug: "veshti",
    name: "Veshti",
    tagline: "Rooted and ceremonial",
    description: "Pure silk veshtis with gold zari borders, paired with kurtas for weddings, pujas and festival mornings.",
    productIds: [13, 1, 5],
    looks: [
      { title: "The full tradition", note: "Silk veshti with an embroidered kurta for the big day.", productIds: [13, 1] },
      { title: "Festival morning", note: "Mustard handloom kurta over the veshti, barefoot-easy.", productIds: [13, 5] },
    ],
  },
  {
    slug: "jackets",
    name: "Jackets",
    tagline: "Structure over everything",
    description: "Nehru jackets, truckers and tailored layers — the quickest way to sharpen a kurta or a plain shirt.",
    productIds: [14, 3, 4, 15],
    looks: [
      { title: "Nehru, layered", note: "Rust Nehru over a tonal kurta for evening functions.", productIds: [3] },
      { title: "Suede & denim", note: "The tan trucker dressed down with dark trousers.", productIds: [14] },
    ],
  },
  {
    slug: "winter-wear",
    name: "Winter wear",
    tagline: "Cut for cold evenings",
    description: "Melton wool, suede and heavyweight layers — winter pieces that sit well over both Indian and western wear.",
    productIds: [15, 14, 3, 10],
    looks: [
      { title: "The overcoat evening", note: "Shawl-collar wool over a monochrome co-ord.", productIds: [15, 10] },
      { title: "Layered warmth", note: "Trucker under open overcoat for the coldest weeks.", productIds: [14, 15] },
    ],
  },
  {
    slug: "summer-wear",
    name: "Summer wear",
    tagline: "Light cloth, long days",
    description: "Linen and airy cotton in pale shades — pieces that breathe through heat, travel and daytime ceremonies.",
    productIds: [16, 8, 5, 6],
    looks: [
      { title: "All-white summer", note: "Crisp linen shirt and trouser, nothing else needed.", productIds: [16] },
      { title: "Haldi afternoon", note: "Mustard handloom kurta with rolled sleeves.", productIds: [5, 8] },
    ],
  },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function collectionProducts(collection: Collection): Product[] {
  return collection.productIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
}
