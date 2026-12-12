import { TileCategory, tileColours } from '@/types/tile';
import { StyleSheet } from 'react-native';

export const CommonStyles = StyleSheet.create({
  fill: { flex: 1 },
  darkScreen: { flex: 1, backgroundColor: 'black' },
  title: { color: 'white', fontSize: 24, textAlign: 'center', marginVertical: 20 },
  divider: { height: 2, alignSelf: 'stretch', backgroundColor: 'black' },
  dividerWhite: { backgroundColor: 'white', marginVertical: 25 },
  buttonWrapper: { marginHorizontal: 20, marginTop: 20 },
  bottomButton: { marginBottom: 20 },
});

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

export const tileStyle = (category: TileCategory) => [
  TileStyles.tile,
  { backgroundColor: tileColours[category] },
];
