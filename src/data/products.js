import shirt1 from "../assets/products/slimshirt1.webp";
import shirt2 from "../assets/products/slimshirt2.webp";
import shirt3 from "../assets/products/slimshirt3.webp";
import jeans1 from "../assets/products/jeans1.webp";
import jeans2 from "../assets/products/jeans2.webp";
import jeans3 from "../assets/products/jeans3.webp";
import suit1 from "../assets/products/floralsuit1.webp";
import suit2 from "../assets/products/floralsuit2.webp";
import suit3 from "../assets/products/floralsuit3.webp";
import partydress1 from "../assets/products/bodyanparty1.webp";
import partydress2 from "../assets/products/bodyanparty2.webp";
import partydress3 from "../assets/products/bodyanparty3.webp";
import summer1 from "../assets/products/summer1.webp";
import summer2 from "../assets/products/summer2.webp";
import summer3 from "../assets/products/summer3.webp";
import top1 from "../assets/products/top1.webp";
import top2 from "../assets/products/top2.webp";
import top3 from "../assets/products/top3.webp";
import hoodie1 from "../assets/products/hoodie1.webp";
import hoddie2 from "../assets/products/hoodie2.webp";
import hoddie3 from "../assets/products/hoodie3.webp";
import thsirt1 from "../assets/products/tshirt1.png";
import tshirt2 from "../assets/products/tshirt2.png";
import tshirt3 from "../assets/products/tshirt3.png";
import plazzo1 from "../assets/products/plazzo.webp";
import plazzo2 from "../assets/products/plazzo2.avif";
import plazzo3 from "../assets/products/plazzo3.avif";

export const products = [
  {
    id: 1,
    name: "Slim Fit Casual Shirt",
    brand: "Roadster",
    category: "Men - Topwear",
    price: 1299,
    oldPrice: 2299,
    discount: "45% OFF",
    images: [shirt1, shirt2, shirt3],

    description:
      "Premium slim fit casual shirt crafted with breathable cotton fabric for all-day comfort and modern look.",

    rating: 4.3,
    reviews: 1820,
    stock: 34,

    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "White", "Black"],
    material: "100% Cotton",
    fit: "Slim Fit",
    sleeve: "Full Sleeve",
    occasion: "Casual / Office Wear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "7 Days Easy Return",
    sku: "RS-MEN-TS-001",
  },

  {
    id: 2,
    name: "Denim Blue Jeans",
    brand: "Levi's",
    category: "Men - Bottomwear",
    price: 1799,
    oldPrice: 3599,
    discount: "50% OFF",
    images: [jeans1, jeans2, jeans3],

    description:
      "Classic slim fit denim jeans with stretchable fabric for comfort and durability.",

    rating: 4.5,
    reviews: 2540,
    stock: 28,

    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Blue", "Black"],
    material: "Denim Cotton Blend",
    fit: "Slim Fit",
    occasion: "Casual Wear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "10 Days Return Policy",
    sku: "LEVI-MEN-JN-002",
  },

  {
    id: 3,
    name: "Floral Anarkali Suit",
    brand: "ZARA",
    category: "Women - Ethnic",
    price: 2499,
    oldPrice: 5499,
    discount: "55% OFF",
    images: [suit1, suit2, suit3],

    description:
      "Elegant floral Anarkali suit designed for festive and traditional occasions.",

    rating: 4.6,
    reviews: 980,
    stock: 15,

    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Pink", "Maroon"],
    material: "Georgette",
    fit: "Regular Fit",
    occasion: "Festive / Wedding",

    delivery: "Free delivery",
    returnPolicy: "7 Days Return",
    sku: "ZARA-WOM-AN-003",
  },

  {
    id: 4,
    name: "Bodycon Party Dress",
    brand: "H&M",
    category: "Women - Western",
    price: 1599,
    oldPrice: 3199,
    discount: "50% OFF",
    images: [partydress1, partydress2, partydress3],

    description:
      "Stylish bodycon dress designed to enhance curves and perfect for parties.",

    rating: 4.2,
    reviews: 1450,
    stock: 22,

    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Wine", "Red"],
    material: "Polyester Blend",
    fit: "Bodycon Fit",
    occasion: "Party Wear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "7 Days Return",
    sku: "HM-WOM-DR-004",
  },

  {
    id: 5,
    name: "Casual Summer Dress",
    brand: "Tommy Hilfiger",
    category: "Women - Western",
    price: 1299,
    oldPrice: 2199,
    discount: "40% OFF",
    images: [summer1, summer2, summer3],

    description:
      "Lightweight summer dress perfect for daily casual wear and comfort.",

    rating: 4.4,
    reviews: 1100,
    stock: 30,

    sizes: ["S", "M", "L"],
    colors: ["Yellow", "Blue", "White"],
    material: "Cotton Blend",
    fit: "Regular Fit",
    occasion: "Casual Wear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "7 Days Return",
    sku: "TH-WOM-SU-005",
  },

  {
    id: 6,
    name: "Trendy Crop Top",
    brand: "Nike",
    category: "Women - Western",
    price: 799,
    oldPrice: 1299,
    discount: "35% OFF",
    images: [top1, top2, top3],

    description: "Stylish crop top for modern casual streetwear fashion.",

    rating: 4.1,
    reviews: 2100,
    stock: 40,

    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "White", "Pink"],
    material: "Cotton Stretch",
    fit: "Slim Fit",
    occasion: "Casual / Streetwear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "7 Days Return",
    sku: "NK-WOM-TP-006",
  },

  {
    id: 7,
    name: "Premium Hoodie",
    brand: "Jack & Jones",
    category: "Men - Winterwear",
    price: 1999,
    oldPrice: 3299,
    discount: "40% OFF",
    images: [hoodie1, hoddie2, hoddie3],

    description:
      "Warm premium hoodie made with soft fleece material for winter comfort.",

    rating: 4.7,
    reviews: 3000,
    stock: 18,

    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey", "Navy"],
    material: "Fleece Cotton",
    fit: "Regular Fit",
    occasion: "Winter Wear",

    delivery: "Free delivery",
    returnPolicy: "7 Days Return",
    sku: "JJ-MEN-HD-007",
  },

  {
    id: 8,
    name: "Classic T-Shirt",
    brand: "US Polo",
    category: "Men - Topwear",
    price: 999,
    oldPrice: 1999,
    discount: "50% OFF",
    images: [thsirt1, tshirt2, tshirt3],

    description:
      "Classic everyday t-shirt with comfortable cotton fabric and stylish fit.",

    rating: 4.2,
    reviews: 4000,
    stock: 60,

    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Grey"],
    material: "100% Cotton",
    fit: "Regular Fit",
    occasion: "Daily Wear",

    delivery: "Free delivery above ₹999",
    returnPolicy: "10 Days Return",
    sku: "USP-MEN-TS-008",
  },

  {
    id: 9,
    name: "Printed Silk Palazzo Pants",
    brand: "La DoubleJ",
    category: "Women - Bottomwear",
    price: 999,
    oldPrice: 1999,
    discount: "50% OFF",
    images: [plazzo1, plazzo2, plazzo3],

    description:
      "Elegant printed silk palazzo pants for stylish ethnic and fusion looks.",

    rating: 4.5,
    reviews: 890,
    stock: 12,

    sizes: ["S", "M", "L"],
    colors: ["Floral Print", "Beige", "Black"],
    material: "Silk Blend",
    fit: "Loose Fit",
    occasion: "Ethnic / Party Wear",

    delivery: "Free delivery",
    returnPolicy: "7 Days Return",
    sku: "LD-WOM-PZ-009",
  },
];
