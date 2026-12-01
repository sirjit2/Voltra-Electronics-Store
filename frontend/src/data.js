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

// Apple products appear on the Apple page only.
export const isApple = (product) => product.name.startsWith("Apple ");
