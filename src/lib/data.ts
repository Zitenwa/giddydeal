export type Deal = {
  id: string;
  merchantName: string;
  category: 'Food' | 'Entertainment' | 'Shopping' | 'Wellness' | 'Travel';
  title: string;
  price: number;
  discount: number;
  rating: number;
  availability: string;
  image: string;
  dataAiHint: string;
};

export const deals: Deal[] = [
  {
    id: '1',
    merchantName: 'Pizza Palace',
    category: 'Food',
    title: '50% Off Large Pizzas',
    price: 12.50,
    discount: 50,
    rating: 4.5,
    availability: 'Weekdays 5-9pm',
    image: 'https://picsum.photos/600/400',
    dataAiHint: 'pizza restaurant',
  },
  {
    id: '2',
    merchantName: 'Cineplex Odeon',
    category: 'Entertainment',
    title: 'Movie Night for Two',
    price: 25.00,
    discount: 30,
    rating: 4.8,
    availability: 'All day Tuesday',
    image: 'https://picsum.photos/600/401',
    dataAiHint: 'movie theater',
  },
  {
    id: '3',
    merchantName: 'Urban Outfitters',
    category: 'Shopping',
    title: '20% Off Storewide',
    price: 80.00,
    discount: 20,
    rating: 4.2,
    availability: 'This weekend only',
    image: 'https://picsum.photos/600/402',
    dataAiHint: 'clothing store',
  },
  {
    id: '4',
    merchantName: 'Serenity Spa',
    category: 'Wellness',
    title: 'Relaxation Massage',
    price: 70.00,
    discount: 15,
    rating: 4.9,
    availability: 'Mon-Fri, 10am-4pm',
    image: 'https://picsum.photos/600/403',
    dataAiHint: 'spa massage',
  },
    {
    id: '5',
    merchantName: 'Taco Fiesta',
    category: 'Food',
    title: 'Taco Tuesday Madness',
    price: 1.50,
    discount: 70,
    rating: 4.7,
    availability: 'Tuesdays 4-10pm',
    image: 'https://picsum.photos/601/400',
    dataAiHint: 'taco food',
  },
  {
    id: '6',
    merchantName: 'Arcade Arena',
    category: 'Entertainment',
    title: 'Unlimited Arcade Play',
    price: 20.00,
    discount: 25,
    rating: 4.6,
    availability: 'Fridays all day',
    image: 'https://picsum.photos/601/401',
    dataAiHint: 'arcade games',
  },
  {
    id: '7',
    merchantName: 'Gadget Galaxy',
    category: 'Shopping',
    title: '10% Off All Electronics',
    price: 150.00,
    discount: 10,
    rating: 4.3,
    availability: 'Ends Sunday',
    image: 'https://picsum.photos/601/402',
    dataAiHint: 'electronics store',
  },
  {
    id: '8',
    merchantName: 'Yoga Zen Studio',
    category: 'Wellness',
    title: 'Intro to Yoga Pass',
    price: 49.00,
    discount: 50,
    rating: 4.9,
    availability: 'New members only',
    image: 'https://picsum.photos/601/403',
    dataAiHint: 'yoga studio',
  },
];
