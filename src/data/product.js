// src/data/products.js
import product1 from "../assets/product1-1.jpg";
import product2 from "../assets/product1-2.jpg";
import product3 from "../assets/product1-3.jpg";
import product4 from "../assets/product1-4.jpg";
import product5 from "../assets/product1-5.jpg";
import product6 from "../assets/product1-6.jpg";
import product7 from "../assets/product1-7.jpg";
import product8 from "../assets/product1-8.jpg";
import product9 from "../assets/product1-9.jpg";
import product10 from "../assets/product1-10.jpg";
import product11 from "../assets/product2-1.jpg";
import product12 from "../assets/product2-2.jpg";
import product13 from "../assets/product2-3.jpg";
import product14 from "../assets/product2-4.jpg";
import product15 from "../assets/product2-5.jpg";
import product16 from "../assets/product2-6.jpg";
import product17 from "../assets/product2-7.jpg";
import product18 from "../assets/product2-8.jpg";
import product19 from "../assets/product2-9.jpg";
import product20 from "../assets/product2-10.jpg";

const products = [
  { id: "p01", title: "Zaino sportivo resistente", images: [product1], discountedPrice: "14,49", originalPrice: "19,95", offer: "27% OFF", shortDesc: "Leggero, impermeabile, capienza 20L", features: ["Impermeabile","20L","Cerniere YKK"], sku: "ZP-20-RED", longDesc: "Zaino pratico per palestra e commuting.", specs: { Peso: "450g", Materiale: "Nylon" } },
  { id: "p02", title: "Cuffie Bluetooth", images: [product2], discountedPrice: "18,99", originalPrice: "25,99", offer: "27% OFF", shortDesc: "Audio bilanciato, microfono integrato", features: ["Bluetooth 5.0","20h battery"], sku: "HF-BT-01" },
  { id: "p03", title: "Borraccia in acciaio", images: [product3], discountedPrice: "9,99", originalPrice: "13,59", offer: "26% OFF", shortDesc: "Mantiene caldo/freddo fino a 12h", features: ["BPA free","500ml"], sku: "BW-500" },
  { id: "p04", title: "Tappetino yoga antiscivolo", images: [product4], discountedPrice: "12,49", originalPrice: "17,12", offer: "27% OFF", shortDesc: "Super presa, 6 mm", features: ["6mm","antiscivolo"], sku: "YG-6" },
  { id: "p05", title: "Set elastici allenamento", images: [product5], discountedPrice: "10,49", originalPrice: "14,35", offer: "27% OFF", shortDesc: "Tre livelli di resistenza", features: ["3 livelli","borsa included"], sku: "EX-3" },
  { id: "p06", title: "Custodia laptop 13\"", images: [product6], discountedPrice: "11,99", originalPrice: "16,39", offer: "27% OFF", shortDesc: "Sottile e resistente", features: ["Imbottitura","chiusura zip"], sku: "LT-13" },
  { id: "p07", title: "Torcia LED tascabile", images: [product7], discountedPrice: "7,49", originalPrice: "10,27", offer: "27% OFF", shortDesc: "Potente, ricaricabile", features: ["USB-C","1000 lumen"], sku: "TL-1000" },
  { id: "p08", title: "Mouse ergonomico", images: [product8], discountedPrice: "15,49", originalPrice: "21,23", offer: "27% OFF", shortDesc: "Design per uso prolungato", features: ["Ergonomico","wireless"], sku: "MS-ERGO" },
  { id: "p09", title: "Occhiali sport", images: [product9], discountedPrice: "13,99", originalPrice: "19,15", offer: "27% OFF", shortDesc: "Lenti polarizzate", features: ["Polarizzati","UV400"], sku: "GL-SPO" },
  { id: "p10", title: "Cintura fitness", images: [product10], discountedPrice: "8,49", originalPrice: "11,63", offer: "27% OFF", shortDesc: "Supporto lombare", features: ["Regolabile","neoprene"], sku: "FT-BELT" },

  { id: "p11", title: "Tappetino da allenamento", images: [product11], discountedPrice: "14,49", originalPrice: "19,95", offer: "27% OFF", shortDesc: "Comodo e resistente", features: ["antiscivolo","facile da pulire"], sku: "MT-11" },
  { id: "p12", title: "Portapranzo termico", images: [product12], discountedPrice: "12,99", originalPrice: "17,78", offer: "27% OFF", shortDesc: "Mantiene caldo 6h", features: ["termico","compartimenti"], sku: "LB-12" },
  { id: "p13", title: "Set penne gel", images: [product13], discountedPrice: "6,99", originalPrice: "9,59", offer: "27% OFF", shortDesc: "Scrittura scorrevole", features: ["ink smooth","set 10"], sku: "PN-13" },
  { id: "p14", title: "Supporto laptop", images: [product14], discountedPrice: "16,49", originalPrice: "22,59", offer: "27% OFF", shortDesc: "Ergonomia per lo studio", features: ["regolabile","alluminio"], sku: "ST-14" },
  { id: "p15", title: "Cuscino ergonomico", images: [product15], discountedPrice: "11,49", originalPrice: "15,73", offer: "27% OFF", shortDesc: "Comfort per lunghe sessioni", features: ["memory foam","lavabile"], sku: "CU-15" },
  { id: "p16", title: "Mouse da gioco", images: [product16], discountedPrice: "18,49", originalPrice: "25,34", offer: "27% OFF", shortDesc: "Alta precisione 7200 DPI", features: ["RGB","7200 DPI"], sku: "GM-16" },
  { id: "p17", title: "Tappetino scrivania", images: [product17], discountedPrice: "9,49", originalPrice: "12,99", offer: "27% OFF", shortDesc: "Ampio, superficie liscia", features: ["antiscivolo","ampio"], sku: "DS-17" },
  { id: "p18", title: "Cavo USB-C", images: [product18], discountedPrice: "5,49", originalPrice: "7,52", offer: "27% OFF", shortDesc: "Ricarica veloce", features: ["USB-C","1.2m"], sku: "CB-18" },
  { id: "p19", title: "Tastiera compatta", images: [product19], discountedPrice: "19,49", originalPrice: "26,69", offer: "27% OFF", shortDesc: "Meccanica low-profile", features: ["meccanica","retroilluminata"], sku: "KB-19" },
  { id: "p20", title: "Speaker portatile", images: [product20], discountedPrice: "17,49", originalPrice: "23,95", offer: "27% OFF", shortDesc: "Audio potente e tascabile", features: ["IPX5","Bluetooth"], sku: "SP-20" },
];

products.forEach(p => (p.link = `/product/${p.id}`));

export default products;
