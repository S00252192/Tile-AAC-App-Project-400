import { Image, Pressable, Text } from 'react-native';
import * as Speech from 'expo-speech';
import { TileShape, tileColours, TileStyles } from '@/types/tile';
import { makeSentence } from '@/lib/make-sentence';

export default function MicrophoneTile({ tile, sentence, onSpoken }: { tile: TileShape; sentence: TileShape[]; onSpoken: () => void }) {
  return (
    <Pressable
      style={[TileStyles.tile, { backgroundColor: tileColours[tile.category] }]}
      onPress={async () => {
        Speech.speak(await makeSentence(sentence.map((t) => t.word)));
        onSpoken();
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
