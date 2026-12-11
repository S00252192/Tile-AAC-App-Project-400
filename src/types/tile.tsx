export type TileShape = {
  word: string;
  image: number | { uri: string };
  category: TileCategory;
};

export type TileCategory =
  'people' | 'question' | 'action' | 'place' | 'food' | 'item' | 'system' | 'other';

export const tileColours: Record<TileCategory, string> = {
  question: 'red',
  action: 'yellow',
  food: 'green',
  place: 'orange',
  people: 'pink',
  item: 'purple',
  system: 'gray',
  other: 'blue',
};
