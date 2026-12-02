import SentenceStrip from '@/components/home/tile-top-row';
import TileGrid from '@/components/home/tile-grid';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { TileShape } from '@/types/tile';

export default function HomeScreen() {
  const [currentSentence, setCurrentSentence] = useState<TileShape[]>([]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <SentenceStrip
        sentence={currentSentence}
        onSpoken={() => setCurrentSentence([])}
        onRemove={(index) => setCurrentSentence((prev) => prev.filter((_, i) => i !== index))}
      />
      <View
        style={{ height: 2, backgroundColor: 'black', alignSelf: 'stretch', marginVertical: 10 }}
      />
      <TileGrid onTilePress={(tile) => setCurrentSentence((prev) => [...prev, tile])} />
    </SafeAreaView>
  );
}
