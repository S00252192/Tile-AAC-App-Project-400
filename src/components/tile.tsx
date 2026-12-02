import { Image, Pressable, Text } from 'react-native';
import * as Speech from 'expo-speech';
import { TileShape, tileColours, TileStyles } from '@/types/tile';
import { oneWordAtATime } from '@/settings/globalConfigs';

export default function Tile({ tile, onPress }: { tile: TileShape; onPress?: () => void }) {
  return (
    <Pressable
      style={[TileStyles.tile, { backgroundColor: tileColours[tile.category] }]}
      onPress={() => {
        if (oneWordAtATime) {
          Speech.speak(tile.word);
        }
        onPress?.();
      }}>
      <Image
        source={tile.image}
        style={TileStyles.image}
        resizeMode="contain"
      />
      <Text style={TileStyles.label}>{tile.word}</Text>
    </Pressable>
  );
}
