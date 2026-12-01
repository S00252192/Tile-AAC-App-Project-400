import { Image, Pressable, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { TileCategory, tileColours, TileStyles } from '../types/tile';
import { defaultTiles } from '../tiles/default_tiles';

const categories = Object.keys(tileColours) as TileCategory[];

const sortedTiles = categories.flatMap((category) =>
  defaultTiles.filter((tile) => tile.category === category),
);

export default function Tiles() {
  return (
    <View style={TileStyles.grid}>
      {sortedTiles.map((tile) => (
        <Pressable
          key={tile.word}
          style={[TileStyles.tile, { backgroundColor: tileColours[tile.category] }]}
          onPress={
            () => Speech.speak(tile.word)
            }>
          <Image
            source={tile.image}
            style={TileStyles.image}
            resizeMode="contain"
          />
          <Text style={TileStyles.label}>{tile.word}</Text>
        </Pressable>
      ))}
    </View>
  );
}
