import { TileShape } from '@/types/tile';

const path = '../../../assets/tile_images/';

export const defaultTiles: TileShape[] = [
  { word: 'mum', image: require(`${path}mum.png`), category: 'people' },
  { word: 'dad', image: require(`${path}dad.png`), category: 'people' },
  { word: 'me', image: require(`${path}me.png`), category: 'people' },
  { word: 'want', image: require(`${path}want.png`), category: 'question' },
  { word: 'with', image: require(`${path}with.png`), category: 'other' },
  { word: 'eat', image: require(`${path}eat.png`), category: 'action' },
  { word: 'apple', image: require(`${path}apple.png`), category: 'food' },
  { word: 'bedroom', image: require(`${path}bedroom.png`), category: 'place' },
  { word: 'kitchen', image: require(`${path}kitchen.png`), category: 'place' },
  { word: 'playground', image: require(`${path}playground.png`), category: 'place' },
  { word: 'football', image: require(`${path}football.png`), category: 'item' },
];
