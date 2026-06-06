export interface Product {
  id: string;
  name: string;
  category: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
  image: string;
  rating: number;
  description: string;
  sizes: string[];
}

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Floral Cotton Kurti',
    category: 'Cotton Kurtis',
    originalPrice: 1999,
    salePrice: 1399,
    discount: 30,
    image: '/products/floral_cotton.png',
    rating: 4.8,
    description: 'Charming cotton kurti adorned with delicate floral prints. Soft, highly breathable premium cotton ensures absolute comfort throughout the day, while the elegant silhouette adds a touch of classic charm.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '2',
    name: 'Elegant Pink Kurti',
    category: 'Printed Kurtis',
    originalPrice: 2499,
    salePrice: 1749,
    discount: 30,
    image: '/products/elegant_pink.png',
    rating: 4.9,
    description: 'A gorgeous rose-pink kurti with sophisticated minimal embroidery detail. Crafted from luxurious blend fabrics, it drapes beautifully to make you stand out at any semi-formal event.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '3',
    name: 'Summer Printed Kurti',
    category: 'Printed Kurtis',
    originalPrice: 1799,
    salePrice: 1199,
    discount: 33,
    image: '/products/summer_printed.png',
    rating: 4.7,
    description: 'A light, breezy summer kurti featuring premium traditional prints on soft mustard-yellow fabric. Perfect for hot summer days, workwear, or weekend outings.',
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: '4',
    name: 'Festive Anarkali Kurti',
    category: 'Anarkali Kurtis',
    originalPrice: 3999,
    salePrice: 2799,
    discount: 30,
    image: '/products/festive_anarkali.png',
    rating: 5.0,
    description: 'An elegant flared Anarkali kurti designed specifically for festive occasions. Adorned with intricate gold embroidery and a stunning sweep, this piece exudes royal elegance.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '5',
    name: 'Office Wear Kurti',
    category: 'Office Wear',
    originalPrice: 1899,
    salePrice: 1299,
    discount: 31,
    image: '/products/office_wear.png',
    rating: 4.6,
    description: 'Keep it minimalist and highly professional with this clean-cut, smart collar office-wear kurti. Tailored to perfection in cool pastel shades, it is both comfortable and stylish.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '6',
    name: 'Designer Party Kurti',
    category: 'Designer Kurtis',
    originalPrice: 4599,
    salePrice: 3219,
    discount: 30,
    image: '/products/designer_party.png',
    rating: 4.9,
    description: 'Premium designer boutique wear. It features a combination of hand embroidery, zari borders, and a beautiful mustard-pink custom color scheme designed for special family gatherings and wedding receptions.',
    sizes: ['M', 'L', 'XL']
  }
];
