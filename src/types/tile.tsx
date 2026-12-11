import { StyleSheet } from 'react-native';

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

export const TileStyles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  tile: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 8,
    margin: 8,
  },
  image: { width: 60, height: 60 },
  label: { fontSize: 16 },
});
