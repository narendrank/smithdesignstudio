import type { FeatureDetail, Product } from '../types';
import carousel1 from '../assets/images/Carousel1.jpg';
import carousel2 from '../assets/images/Carousel2.jpg';
import carousel3 from '../assets/images/Carousel3.jpg';
import tunic from '../assets/images/product1.jpg';
import saree from '../assets/images/product2.jpg';
import stole from '../assets/images/product3.jpg';

export const products: Product[] = [
  { id: 'neel-khadi-tunic', name: 'Neel Khadi Tunic', category: 'Handwoven garment', price: 6800, image: tunic, description: 'A breathable, one-of-a-kind tunic woven in fine handspun cotton.', fabric: 'Handspun 80s count cotton, fermented indigo vat.' },
  { id: 'neelam-khadi-saree', name: 'Neelam 80s Count Khadi Saree', category: 'Handwoven garment', price: 12800, image: saree, description: 'A lightweight indigo saree with a graduated dip-dyed finish.', fabric: 'Handspun 80s count khadi cotton, dyed in living fermented indigo.' },
  { id: 'vaan-vat-stole', name: 'Vaan Fermented Vat Stole', category: 'Textile accessory', price: 3200, image: stole, description: 'A generous stole with a living blue that deepens with time.', fabric: 'Handwoven khadi cotton, natural fermented indigo.' },
  { id: 'nilavu-crochet', name: 'Nilavu Crochet Keepsake', category: 'Artisanal crochet', price: 2400, image: carousel3, description: 'A tactile studio-made piece shaped entirely by hand.', fabric: 'Natural cotton yarn, hand dyed in the studio.' },
];

export const features: FeatureDetail[] = [
  { key: 'natural-fabrics', title: 'Natural Fabrics', summary: 'Fine handspun cotton and honest textures.', body: 'We choose breathable natural fibres that age with grace and carry the character of the maker.' },
  { key: 'handcrafted-india', title: 'Handcrafted in India', summary: 'Made slowly in our Chennai studio.', body: 'Every piece is cut, woven, dyed, or crocheted by skilled hands inside the Cholamandal Artists’ Village.' },
  { key: 'fermented-indigo', title: 'Fermented Indigo Vat', summary: 'Living colour, built dip by dip.', body: 'Our natural indigo vats are maintained as living studio companions, creating blues that are never perfectly repeated.' },
  { key: 'one-of-a-kind', title: 'One of a Kind', summary: 'Small variations are the signature.', body: 'No two garments share exactly the same slub, shade, or mark. Each piece is a singular collaboration between fibre, pigment, and hand.' },
  { key: 'made-to-order', title: 'Made on Order', summary: 'Considered production over excess.', body: 'We make with intention and invite you to choose a piece that deserves the time it takes to make well.' },
  { key: 'worldwide-shipping', title: 'Worldwide Shipping', summary: 'Thoughtful dispatch from Chennai.', body: 'Pieces are wrapped in eco-conscious muslin and dispatched worldwide from our studio in Chennai.' },
];

export const heroSlides = [
  { image: carousel1, eyebrow: 'Handcrafted in Cholamandal Artists’ Village', title: 'Handspun Khadi & Natural Fermented Indigo', description: 'Slow-fashion textiles woven on our studio looms in fine 80s count yarn and dyed in living, fermented indigo vats.' },
  { image: carousel2, eyebrow: 'Conscious Craftsmanship', title: 'Colour that carries a story', description: 'From the loom to the vat, every layer is shaped by patience, skill, and the quiet intelligence of the hand.' },
  { image: carousel3, eyebrow: 'Made by hand, made to last', title: 'Everyday pieces with a human touch', description: 'Explore tactile cottons, artisanal crochet, and thoughtful garments made in small, meaningful batches.' },
];
