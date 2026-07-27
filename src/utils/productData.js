// JSONPlaceholder's /users endpoint has no clothing data, so we deterministically
// derive a product from each user's id/name. Same user always yields the same
// product — nothing here is random per render.

import { generateFigureImage } from './figureIllustration';

const GARMENTS = [
  'Wool Overcoat', 'Linen Shirt', 'Selvedge Denim Jacket', 'Cashmere Sweater',
  'Cotton Trench', 'Pleated Trousers', 'Silk Slip Dress', 'Canvas Chore Coat',
  'Ribbed Turtleneck', 'Tailored Blazer', 'Flannel Overshirt', 'Waxed Field Jacket',
];

// which part of the figure each garment silhouette occupies
const GARMENT_CATEGORY = {
  'Wool Overcoat': 'outer-long',
  'Linen Shirt': 'top',
  'Selvedge Denim Jacket': 'top',
  'Cashmere Sweater': 'top',
  'Cotton Trench': 'outer-long',
  'Pleated Trousers': 'bottom',
  'Silk Slip Dress': 'dress',
  'Canvas Chore Coat': 'outer-long',
  'Ribbed Turtleneck': 'top',
  'Tailored Blazer': 'top',
  'Flannel Overshirt': 'top',
  'Waxed Field Jacket': 'outer-long',
};

const FABRICS = ['Wool', 'Linen', 'Cotton', 'Cashmere Blend', 'Denim', 'Silk', 'Canvas'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const PALETTE_TAGS = ['Clay', 'Moss', 'Linen', 'Ink', 'Bone', 'Rust'];
const PALETTE_HEX = {
  Clay: '#B5583A',
  Moss: '#6E7860',
  Linen: '#C9BFA9',
  Ink: '#211F1C',
  Bone: '#DCD3C2',
  Rust: '#93432A',
};

function seededFrom(id) {
  // small deterministic PRNG seeded by id so values are stable across renders
  let seed = id * 9301 + 49297;
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export function userToProduct(user) {
  const rand = seededFrom(user.id);
  const garment = GARMENTS[user.id % GARMENTS.length];
  const category = GARMENT_CATEGORY[garment];
  const fabric = FABRICS[Math.floor(rand() * FABRICS.length)];
  const tag = PALETTE_TAGS[user.id % PALETTE_TAGS.length];
  const gender = user.id % 2 === 0 ? 'female' : 'male';

  const price = Math.round((45 + rand() * 260) * 100) / 100;

  const availableSizes = SIZES.filter(() => rand() > 0.35);
  const sizes = availableSizes.length ? availableSizes : ['M'];

  const stock = sizes.reduce((acc, size) => {
    acc[size] = Math.floor(rand() * 18);
    return acc;
  }, {});

  const totalStock = Object.values(stock).reduce((a, b) => a + b, 0);
  const name = `${tag} ${garment}`;

  return {
    id: user.id,
    name,
    fabric,
    category,
    gender,
    price,
    sizes,
    stock,
    totalStock,
    designer: user.name,
    company: user.company?.name ?? 'Fern & Fold Studio',
    email: user.email,
    city: user.address?.city ?? 'Unknown',
    description: `A considered ${fabric.toLowerCase()} ${garment.toLowerCase()}, cut for everyday wear and finished by the ${
      user.company?.name ?? 'Fern & Fold'
    } atelier. Designed with ${user.name}.`,
    image: generateFigureImage({
      gender,
      category,
      accentHex: PALETTE_HEX[tag],
      garmentName: garment,
    }),
  };
}
