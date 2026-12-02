import { StyleSheet } from 'react-native';

export type TileShape = {
  word: string;
  image: number;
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

export const TileStyles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 8,
  },
  image: { width: 80, height: 80 },
  label: { fontSize: 18 },
});
