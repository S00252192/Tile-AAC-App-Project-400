import { Image, Pressable, Text } from 'react-native';
import * as Speech from 'expo-speech';
import { TileShape, tileColours, TileStyles } from '@/types/tile';
import { promptClaude } from '@/lib/make-sentence';

const prompt =
  "Turn these AAC tiles into a grammatically correct sentence. The tiles aren't guaranteed to be in the right order. Most tiles should be used. Only leave a tile out if that fixes the grammar or you believe the tile was used by mistake. Reply with the sentence only.";

export default function MicrophoneTile({
  tile,
  sentence,
  onSpoken,
}: {
  tile: TileShape;
  sentence: TileShape[];
  onSpoken: () => void;
}) {
  return (
    <Pressable
      style={[TileStyles.tile, { backgroundColor: tileColours[tile.category] }]}
      onPress={async () => {
        Speech.speak(
          await promptClaude(
            sentence.map((t) => t.word),
            prompt,
          ),
        );
        onSpoken();
      }}
    >
      <Image source={tile.image} style={TileStyles.image} resizeMode="contain" />
      <Text style={TileStyles.label}>{tile.word}</Text>
    </Pressable>
  );
}
