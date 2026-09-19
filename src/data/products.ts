import blackSherwani from "@/assets/product-black-sherwani.jpg";
import blueKurta from "@/assets/product-blue-kurta.jpg";
import charcoalCoord from "@/assets/product-charcoal-coord.jpg";
import creamVeshti from "@/assets/product-cream-veshti.jpg";
import greenKurta from "@/assets/product-green-kurta.jpg";
import ivoryKurta from "@/assets/product-ivory-kurta.jpg";
import linenSummer from "@/assets/product-linen-summer.jpg";
import mustardKurta from "@/assets/product-mustard-kurta.jpg";
import navyBandhgala from "@/assets/product-navy-bandhgala.jpg";
import navyTrack from "@/assets/product-navy-track.jpg";
import oliveOvershirt from "@/assets/product-olive-overshirt.jpg";
import roseKurta from "@/assets/product-rose-kurta.jpg";
import rustJacket from "@/assets/product-rust-jacket.jpg";
import sagePolo from "@/assets/product-sage-polo.jpg";
import tanJacket from "@/assets/product-tan-jacket.jpg";
import woolCoat from "@/assets/product-wool-coat.jpg";

export type Product = {
  id: number;
  name: string;
  detail: string;
  price: number;
  oldPrice?: number;
  image: string;
  label?: string;
  description: string;
};

export const sizes = ["XS · 36", "S · 38", "M · 40", "L · 42", "XL · 44", "XXL · 46"];

const story = "A considered, easy-wearing piece cut in India from carefully chosen cloth. Tailored for a relaxed, modern fit.";

export const products: Product[] = [
  { id: 1, name: "Safed Resham Kurta", detail: "Embroidered cotton silk", price: 4990, oldPrice: 5990, image: ivoryKurta, label: "Bestseller", description: "Fine tonal thread work on a soft cotton-silk base. " + story },
  { id: 2, name: "Vanraj Kurta Set", detail: "Handwoven silk blend", price: 5490, image: greenKurta, label: "New", description: "Deep forest handloom with a matching pyjama. " + story },
  { id: 3, name: "Surkh Nehru Set", detail: "Textured cotton blend", price: 6290, image: rustJacket, description: "A warm rust Nehru jacket layered over a tonal kurta. " + story },
  { id: 4, name: "Neel Bandhgala", detail: "Embroidered suiting", price: 9990, oldPrice: 12990, image: navyBandhgala, label: "Limited", description: "Structured navy bandhgala with a clean standing collar. " + story },
  { id: 5, name: "Haldi Cotton Kurta", detail: "Airy handloom cotton", price: 2990, image: mustardKurta, description: "Sun-warm mustard handloom, made for daytime rituals. " + story },
  { id: 6, name: "Gulabi Linen Set", detail: "Washed linen blend", price: 4490, image: roseKurta, label: "New", description: "Dusty rose washed linen with a soft, lived-in hand. " + story },
  { id: 7, name: "Siyah Sherwani", detail: "Zari embroidered velvet", price: 16990, image: blackSherwani, label: "Wedding Edit", description: "Midnight velvet with restrained zari detailing. " + story },
  { id: 8, name: "Aasmaan Kurta", detail: "Textured cotton", price: 3490, image: blueKurta, description: "An everyday sky-blue kurta in breathable cotton. " + story },
  { id: 9, name: "Zaitoon Overshirt", detail: "Street utility cotton", price: 3290, image: oliveOvershirt, label: "New", description: "Boxy olive overshirt with utility pockets. " + story },
  { id: 10, name: "Raat Co-ord Set", detail: "Boxy shirt & wide trouser", price: 4790, image: charcoalCoord, description: "Charcoal co-ord with a relaxed drape. " + story },
  { id: 11, name: "Neel Track Set", detail: "Performance knit", price: 3990, oldPrice: 4990, image: navyTrack, label: "Sport", description: "Quick-dry performance knit for training days. " + story },
  { id: 12, name: "Pudina Polo Set", detail: "Active polo & shorts", price: 2790, image: sagePolo, description: "Breathable polo and shorts in a soft sage. " + story },
  { id: 13, name: "Kanchi Veshti Set", detail: "Pure silk with gold border", price: 5990, image: creamVeshti, label: "Traditional", description: "Pure silk veshti finished with a gold zari border. " + story },
  { id: 14, name: "Sunehra Trucker Jacket", detail: "Suede finish", price: 6490, image: tanJacket, label: "New", description: "Tan suede-finish trucker with shank buttons. " + story },
  { id: 15, name: "Shawl Wool Overcoat", detail: "Winter melton wool", price: 9490, oldPrice: 11990, image: woolCoat, description: "Shawl-collar melton overcoat for cold evenings. " + story },
  { id: 16, name: "Safed Linen Set", detail: "Summer linen shirt & trouser", price: 4290, image: linenSummer, label: "Summer", description: "Crisp white linen shirt and trouser for summer. " + story },
];

export const categories = [
  { name: "Kurtas", image: mustardKurta },
  { name: "Kurta sets", image: greenKurta },
  { name: "Nehru jackets", image: rustJacket },
  { name: "Sherwanis", image: blackSherwani },
  { name: "Veshti", image: creamVeshti },
  { name: "Streetwear", image: oliveOvershirt },
  { name: "Sportswear", image: navyTrack },
  { name: "Jackets", image: tanJacket },
  { name: "Winter wear", image: woolCoat },
  { name: "Summer wear", image: linenSummer },
];

export const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export { blackSherwani, greenKurta, mustardKurta, navyBandhgala };
