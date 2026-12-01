import { Image, Pressable, Text } from 'react-native';
import * as Speech from 'expo-speech';
import { TileShape, tileColours, TileStyles } from '../types/tile';

export default function Tile({ tile }: { tile: TileShape }) {
  return (
    <Pressable
      style={[TileStyles.tile, { backgroundColor: tileColours[tile.category] }]}
      onPress={() => Speech.speak(tile.word)}>
      <Image
        source={tile.image}
        style={TileStyles.image}
        resizeMode="contain"
      />
      <Text style={TileStyles.label}>{tile.word}</Text>
    </Pressable>
  );
}
