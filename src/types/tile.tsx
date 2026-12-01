export type TileShape = {
    word: string;
    image: number;
    category: TileCategory;
};

export type TileCategory = 'people' | 'question' | 'action' | 'place' | 'food' | 'item' | 'settings' | 'other';

export const tileColours: Record<TileCategory, string> = {
  question: 'red',
  action: 'yellow',
  food: 'green',
  place: 'orange',
  people: 'pink',
  item: 'purple',
  settings: 'gray',
  other: 'blue',
};
