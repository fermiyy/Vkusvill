import { Product, Category } from './types';
import { 
  Apple, 
  Beef, 
  Candy, 
  Carrot, 
  Coffee, 
  Croissant, 
  Fish, 
  IceCream, 
  Milk, 
  Pizza, 
  Salad, 
  Sandwich, 
  Soup, 
  Wheat 
} from 'lucide-react';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'Все', icon: StarIcon },
  { id: 'ready', name: 'Готовая еда', icon: Soup },
  { id: 'dairy', name: 'Молочное', icon: Milk },
  { id: 'veg', name: 'Овощи и фрукты', icon: Carrot },
  { id: 'sweets', name: 'Сладости', icon: Candy },
  { id: 'meat', name: 'Мясо', icon: Beef },
  { id: 'bakery', name: 'Выпечка', icon: Croissant },
];

function StarIcon(props: any) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
}

export const PRODUCTS: Product[] = [
  // Ready Meals
  {
    id: '1',
    name: 'Борщ с говядиной',
    price: 198,
    image: 'https://picsum.photos/seed/vv1/300/300',
    category: 'ready',
    weight: '300 г',
    rating: 4.8,
    isHit: true,
    calories: 145
  },
  {
    id: '2',
    name: 'Сэндвич Ролл с курицей',
    price: 215,
    image: 'https://picsum.photos/seed/vv2/300/300',
    category: 'ready',
    weight: '180 г',
    rating: 4.6,
    calories: 320
  },
  {
    id: '3',
    name: 'Сырники творожные',
    price: 185,
    image: 'https://picsum.photos/seed/vv3/300/300',
    category: 'ready',
    weight: '200 г',
    rating: 4.9,
    calories: 280
  },

  // Dairy
  {
    id: '4',
    name: 'Молоко 3.2%',
    price: 89,
    image: 'https://picsum.photos/seed/vv4/300/300',
    category: 'dairy',
    weight: '1 л',
    rating: 4.9,
    isHit: true,
    calories: 60
  },
  {
    id: '5',
    name: 'Творог 5%',
    price: 145,
    oldPrice: 160,
    image: 'https://picsum.photos/seed/vv5/300/300',
    category: 'dairy',
    weight: '300 г',
    rating: 4.7,
    calories: 120
  },

  // Veg
  {
    id: '6',
    name: 'Манго Египет',
    price: 350,
    image: 'https://picsum.photos/seed/vv6/300/300',
    category: 'veg',
    weight: '1 кг',
    rating: 4.9,
    isHit: true,
    isNew: true,
    calories: 60
  },
  {
    id: '7',
    name: 'Авокадо Хасс',
    price: 120,
    image: 'https://picsum.photos/seed/vv7/300/300',
    category: 'veg',
    weight: '1 шт',
    rating: 4.5,
    calories: 160
  },

  // Sweets
  {
    id: '8',
    name: 'Рулет фисташковый с малиной',
    price: 450,
    image: 'https://picsum.photos/seed/vv8/300/300',
    category: 'sweets',
    weight: '220 г',
    rating: 5.0,
    isHit: true,
    calories: 380
  },
  {
    id: '9',
    name: 'Мороженое Соленая карамель',
    price: 110,
    image: 'https://picsum.photos/seed/vv9/300/300',
    category: 'sweets',
    weight: '80 г',
    rating: 4.8,
    calories: 210
  },

  // Bakery
  {
    id: '10',
    name: 'Круассан миндальный',
    price: 135,
    image: 'https://picsum.photos/seed/vv10/300/300',
    category: 'bakery',
    weight: '90 г',
    rating: 4.7,
    calories: 340
  },
  
  // Meat
  {
    id: '11',
    name: 'Котлеты из индейки',
    price: 290,
    image: 'https://picsum.photos/seed/vv11/300/300',
    category: 'meat',
    weight: '400 г',
    rating: 4.6,
    calories: 180
  },
];