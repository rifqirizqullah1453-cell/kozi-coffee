export interface MenuItem {
  name: string;
  price: string;
  desc?: string;
  tag?: 'Best Seller' | 'Favorite' | 'Popular';
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Classic Coffee',
    items: [
      { name: 'Espresso', price: '18K' },
      { name: 'Americano', price: '24K / 26K' },
      { name: 'Piccolo', price: '26K' },
      { name: 'Magic', price: '28K / 30K' },
      { name: 'Cappuccino', price: '28K / 30K' },
      { name: 'Latte', price: '28K / 30K' },
      { name: 'Black Magic', price: '30K' },
      { name: 'Affogato', price: '30K' },
      { name: 'KOZI Flight', price: '35K' },
      { name: 'Gibraltar', price: '28K' },
    ],
  },
  {
    id: 'signature',
    label: 'Signature',
    items: [
      { name: 'Koldbrown', price: '50K / 75K', desc: '500ml / 1000ml', tag: 'Best Seller' },
      { name: 'Eskoba', price: '55K / 85K', desc: '500ml / 1000ml' },
      { name: 'Kosangsu', price: '55K / 85K', desc: '500ml / 1000ml' },
      { name: 'Savory Dirty Latte', price: '28K' },
      { name: 'Dirty Latte', price: '35K' },
      { name: 'Pilattes', price: '32K' },
      { name: 'Mocky', price: '30K' },
      { name: 'SB Killers', price: '35K' },
      { name: 'Triple C', price: '28K' },
      { name: 'Strawberry Cruits', price: '25K' },
    ],
  },
  {
    id: 'brew',
    label: 'Manual Brew',
    items: [
      { name: 'Local', price: '28K / 30K' },
      { name: 'International', price: '35K / 37K' },
    ],
  },
  {
    id: 'black',
    label: 'Black Series',
    items: [
      { name: 'Black Beer', price: '25K' },
      { name: 'Espresso Tonic', price: '25K' },
      { name: 'Black Honey Lemon', price: '25K' },
      { name: 'Beerpresso', price: '25K' },
      { name: 'Lemon Presso', price: '25K' },
    ],
  },
  {
    id: 'noncoffee',
    label: 'Non-Coffee',
    items: [
      { name: 'Sweet Matcha', price: '30K / 32K' },
      { name: 'Strawberry Matcha', price: '35K' },
      { name: 'Chocolate', price: '35K' },
      { name: 'Sexy Black', price: '35K' },
      { name: 'Triple Kill', price: '35K' },
      { name: 'Sunset Boulevard', price: '35K' },
      { name: 'Strawberry Boom', price: '28K' },
      { name: 'Orange Boom', price: '28K' },
      { name: 'Peach Boom', price: '28K' },
      { name: 'Black Tea', price: '16K / 18K' },
      { name: 'Lemon Tea', price: '23K / 25K' },
      { name: 'Iced Lychee Tea', price: '25K' },
      { name: 'Artisan Tea', price: '25K', desc: 'Ask barista' },
    ],
  },
  {
    id: 'ramen',
    label: 'Ramen',
    items: [
      { name: 'Shio Ramen', price: '35K / 55K' },
      { name: 'Shoyu Ramen', price: '35K / 55K' },
      { name: 'Miso Ramen', price: '35K / 55K' },
      { name: 'Karai Ramen', price: '35K / 55K' },
      { name: 'Kuro Ramen', price: '55K' },
      { name: 'Curry Ramen', price: '55K' },
    ],
  },
  {
    id: 'indonesian',
    label: 'Indonesian',
    items: [
      { name: 'Nasi Goreng Kecombrang', price: '35K' },
      { name: 'Nasi Goreng Ijo', price: '35K' },
      { name: 'Ayam Cuka', price: '30K' },
      { name: 'Ayam Tino Rangsak', price: '30K' },
      { name: 'Dendeng Sapi', price: '35K' },
      { name: 'Nasi Paru', price: '35K' },
      { name: 'Ayam Betutu', price: '38K' },
      { name: 'Soto Betawi', price: '45K' },
      { name: 'Nasi Rawon', price: '45K' },
    ],
  },
  {
    id: 'japanese',
    label: 'Japanese',
    items: [
      { name: 'Chicken Katsu Curry', price: '35K' },
      { name: 'Oyakodon', price: '38K' },
      { name: 'Gyudon Tamago', price: '38K' },
      { name: 'Hamburagu Curry', price: '38K' },
    ],
  },
  {
    id: 'western',
    label: 'Western',
    items: [
      { name: 'KOZI Classic Beef Burger', price: '65K' },
      { name: 'KOZI Classic Chicken Burger', price: '55K' },
      { name: 'Spaghetti Carbonara', price: '35K' },
      { name: 'Spaghetti Aglio e Olio', price: '35K' },
      { name: 'Spaghetti Creamy Chicken', price: '35K' },
    ],
  },
  {
    id: 'brisket',
    label: 'Smoked Brisket',
    items: [
      { name: 'Brisket Ricebowl', price: '42K', tag: 'Favorite' },
      { name: 'Brisket Platter', price: '68K' },
      { name: "Indomie Goreng Se'i Sapi", price: '32K' },
      { name: 'Brisket Matah', price: '40K' },
    ],
  },
  {
    id: 'bread',
    label: 'Bread',
    items: [
      { name: 'Plain Croissant', price: '22K' },
      { name: 'Chocolate Croissant', price: '22K' },
      { name: 'Cheese Croissant', price: '25K' },
      { name: 'Almond Croissant', price: '25K' },
      { name: 'Croissant by Snoepen', price: '26K / 30K' },
      { name: 'Nihon No Donatsu', price: '8K' },
      { name: 'Salted Donatsu', price: '13K / 16K' },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    items: [
      { name: 'Fried Banana', price: '22K' },
      { name: 'Tahu Cabe Garam', price: '22K' },
      { name: 'Churros', price: '25K' },
      { name: 'French Fries', price: '25K' },
      { name: 'Chicken Popcorn', price: '28K' },
      { name: 'Baso Goreng', price: '25K' },
      { name: 'KOZI Snack Platter', price: '52K' },
      { name: 'Gabin Es Krim', price: '23K' },
    ],
  },
];

export const featuredItems = [
  { name: 'Koldbrown', category: 'Signature Coffee', price: '50K', desc: 'Our signature iced coffee. Bold, smooth, refreshing.', image: '/assets/menu-kozi-flight.jpg', tag: 'Best Seller', color: '#D84A3A' },
  { name: 'Karai Ramen', category: 'Rama Ramen', price: '35K', desc: 'Authentic spicy Japanese ramen with rich broth.', image: '/assets/featured-ramen.jpg', tag: 'Popular', color: '#E29B5B' },
  { name: 'Brisket Ricebowl', category: 'Smoked Brisket', price: '42K', desc: 'Tender smoked brisket over rice with sambal matah.', image: '/assets/menu-brisket-platter.jpg', tag: 'Favorite', color: '#5A3A2B' },
  { name: 'Matcha Bowl', category: 'Matcha', price: '30K', desc: 'Premium matcha with smooth, umami-rich flavor.', image: '/assets/matcha-featured.jpg', tag: 'Must Try', color: '#7A8B6F' },
];
