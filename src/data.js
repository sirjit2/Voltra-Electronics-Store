import { accessories } from "./accessoryProducts";
import { apple } from "./appleProducts";
import { more } from "./moreProducts";
import { photos } from "./photos";

// All store content lives here. Replace the sample contact details before launch.

export const store = {
  name: "Voltra",
  email: "voltra@gmail.com",
  phone: "+977 9813213454",
  address: "Sanepa, Lalitpur, Nepal",
};

export const formatPrice = (amount) => `Rs. ${amount.toLocaleString("en-IN")}`;

// Shown next to product listings.
export const priceNote =
  "Prices are based on Nepali retailer listings checked in December 2026 and can change.";

// Each category has its own page at /<slug>.
export const categories = [
  {
    slug: "laptops",
    name: "Laptops",
    blurb: "For work, study and play",
    image: "/images/laptop-desk.jpg",
    span: "lg:col-span-7",
  },
  {
    slug: "iphones",
    name: "iPhones",
    blurb: "Apple smartphones",
    // Listed in the footer and on the Apple page, without a home page tile.
    hideTile: true,
  },
  { slug: "mice", name: "Mice", blurb: "Desk accessories", hideTile: true, page: "/accessories" },
  { slug: "mousepads", name: "Mouse pads", blurb: "Desk accessories", hideTile: true, page: "/accessories" },
  { slug: "webcams", name: "Webcams", blurb: "Desk accessories", hideTile: true, page: "/accessories" },
  { slug: "desktops", name: "Desktops", blurb: "Mac mini and Mac Studio", hideTile: true },
  { slug: "ipads", name: "iPads", blurb: "Apple tablets", hideTile: true },
  { slug: "apple-accessories", name: "Apple accessories", blurb: "Cases, chargers, keyboards and bands", hideTile: true },
  {
    slug: "headphones",
    name: "Headphones",
    blurb: "Over-ear and on-ear sound",
    image: "/images/headphones-studio.jpg",
    span: "lg:col-span-5",
  },
  {
    slug: "earbuds",
    name: "Earbuds",
    blurb: "True wireless, pocket sized",
    image: "/images/earbuds.jpg",
    span: "lg:col-span-4",
  },
  {
    slug: "smartwatches",
    name: "Smartwatches",
    blurb: "Watches for every day",
    image: "/images/watch-square.jpg",
    span: "lg:col-span-4",
  },
  {
    slug: "speakers",
    name: "Speakers",
    blurb: "Portable Bluetooth audio",
    image: "/images/speaker.jpg",
    span: "lg:col-span-4",
  },
  {
    slug: "keyboards",
    name: "Keyboards",
    blurb: "Wireless typing for your desk",
    image: "/images/keyboard.jpg",
    span: "lg:col-span-6",
  },
  {
    slug: "console",
    name: "Console",
    blurb: "Consoles and VR headsets",
    image: "/images/setup.jpg",
    span: "lg:col-span-6",
  },
];

const popularApple = ["macbook-air-13-m5","apple-airpods-pro-3","apple-watch-series-11","apple-watch-se-3"];

// Product photos are listed in photos.js.
const item =
  (category) =>
  (id, name, tagline, price, popular = false) => ({
    id,
    name,
    tagline,
    category,
    price,
    popular,
    image: photos[id] ? `/images/products/${photos[id].file}` : null,
    caption: photos[id]?.caption,
  });

const laptop = item("laptops");
const headphone = item("headphones");
const earbud = item("earbuds");
const watch = item("smartwatches");
const speaker = item("speakers");
const keyboard = item("keyboards");
const consoleItem = item("console");

// The Apple range is listed in appleProducts.js.
const appleProducts = apple.map(([category, id, name, tagline, price]) =>
  item(category)(id, name, tagline, price, popularApple.includes(id)),
);

export const products = [
  ...appleProducts,
  ...accessories.map(([category, id, name, tagline, price]) => item(category)(id, name, tagline, price)),
  ...more.map(([category, id, name, tagline, price]) => item(category)(id, name, tagline, price)),
  laptop(
    "dell-xps-13-9350",
    "Dell XPS 13 9350",
    "Core Ultra 7 256V, 16GB, 512GB",
    239999,
  ),
  laptop(
    "asus-zenbook-14",
    "ASUS Zenbook 14 (UX3405CA)",
    "Core Ultra 7 255H, 16GB, 512GB",
    165000,
    true,
  ),
  laptop(
    "acer-swift-go-14",
    "Acer Swift Go 14",
    "Core Ultra 5 225H, 16GB, 512GB",
    144999,
  ),
  laptop(
    "lenovo-ideapad-slim-3i",
    "Lenovo IdeaPad Slim 3i 14",
    "Core i5-13420H, 16GB, 512GB",
    102999,
  ),
  laptop(
    "asus-tuf-a15",
    "ASUS TUF Gaming A15",
    "Gaming laptop, RTX 3050",
    151999,
  ),
  laptop(
    "acer-nitro-v15",
    "Acer Nitro V 15",
    "Core i5-13420H, RTX 3050",
    114999,
  ),

  headphone(
    "sony-wh-1000xm6",
    "Sony WH-1000XM6",
    "Wireless noise cancelling, over-ear",
    88999,
    true,
  ),
  headphone(
    "sony-wh-ch720n",
    "Sony WH-CH720N",
    "Wireless noise cancelling, over-ear",
    27000,
  ),
  headphone(
    "jbl-live-770nc",
    "JBL Live 770NC",
    "Wireless noise cancelling, over-ear",
    23750,
  ),
  headphone(
    "marshall-major-v",
    "Marshall Major V",
    "Wireless on-ear",
    22500,
    true,
  ),
  headphone(
    "jbl-tune-770nc",
    "JBL Tune 770NC",
    "Wireless noise cancelling, over-ear",
    14500,
    true,
  ),
  headphone("jbl-tune-520bt", "JBL Tune 520BT", "Wireless on-ear", 8300),

  earbud(
    "sony-wf-1000xm6",
    "Sony WF-1000XM6",
    "Noise cancelling earbuds",
    64999,
  ),
  earbud(
    "sony-wf-1000xm5",
    "Sony WF-1000XM5",
    "Noise cancelling earbuds",
    50000,
  ),
  earbud(
    "galaxy-buds4-pro",
    "Samsung Galaxy Buds4 Pro",
    "True wireless earbuds",
    35799,
    true,
  ),
  earbud(
    "galaxy-buds4",
    "Samsung Galaxy Buds4",
    "True wireless earbuds",
    26099,
  ),
  earbud(
    "galaxy-buds3",
    "Samsung Galaxy Buds3",
    "True wireless earbuds",
    22999,
  ),
  earbud("nothing-ear-a", "Nothing Ear (a)", "True wireless earbuds", 14999),

  watch("galaxy-watch9", "Samsung Galaxy Watch9", "Wear OS smartwatch", 66499),
  watch("galaxy-watch8", "Samsung Galaxy Watch8", "Wear OS smartwatch", 61999),
  watch(
    "galaxy-watch8-classic",
    "Samsung Galaxy Watch8 Classic",
    "Wear OS smartwatch",
    82999,
  ),

  speaker(
    "jbl-flip-7",
    "JBL Flip 7",
    "Portable Bluetooth speaker",
    22499,
    true,
  ),
  speaker(
    "jbl-charge-6",
    "JBL Charge 6",
    "Portable speaker with power bank",
    29499,
    true,
  ),
  speaker(
    "marshall-emberton-3",
    "Marshall Emberton III",
    "Portable stereo speaker",
    29900,
  ),

  keyboard(
    "logitech-k380",
    "Logitech K380",
    "Multi-device Bluetooth keyboard",
    6900,
    true,
  ),
  keyboard(
    "logitech-mx-keys-s",
    "Logitech MX Keys S",
    "Illuminated wireless keyboard",
    21500,
  ),
  keyboard(
    "logitech-mx-keys-s-combo",
    "Logitech MX Keys S Combo",
    "Wireless keyboard and mouse set",
    39999,
  ),

  consoleItem(
    "ps5-slim-disc",
    "Sony PlayStation 5 Slim",
    "Disc Edition console",
    95000,
    true,
  ),
  consoleItem(
    "nintendo-switch-2",
    "Nintendo Switch 2",
    "Hybrid game console",
    79999,
    true,
  ),
  consoleItem(
    "meta-quest-3s",
    "Meta Quest 3S",
    "Standalone VR headset, 128GB",
    69999,
  ),
];

// Apple products appear on the Apple page only.
export const isApple = (product) => product.name.startsWith("Apple ");

export const popularProducts = products.filter(
  (product) => product.popular && !isApple(product),
);
