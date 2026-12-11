import { Image, Pressable, Text } from 'react-native';
import * as Speech from 'expo-speech';
import { TileShape } from '@/types/tile';
import { TileStyles, tileStyle } from '@/styles/shared';
import { globalConfigs } from '@/settings/globalConfigs';

export default function Tile({
  tile,
  onPress,
  silent = false,
}: {
  tile: TileShape;
  onPress?: () => void;
  silent?: boolean;
}) {
  return (
    <Pressable
      style={tileStyle(tile.category)}
      onPress={() => {
        if (!silent && globalConfigs.oneWordAtATime) {
          Speech.speak(tile.word);
        }
        onPress?.();
      }}
    >
      <Image source={tile.image} style={TileStyles.image} resizeMode="contain" />
      <Text style={TileStyles.label}>{tile.word}</Text>
    </Pressable>
  );
}
