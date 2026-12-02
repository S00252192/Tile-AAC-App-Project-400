import SentenceStrip from '@/components/home/tile-top-row';
import TileGrid from '@/components/home/tile-grid';
import { Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { TileShape } from '@/types/tile';
import { globalConfigs } from '@/settings/globalConfigs';

export default function HomeScreen() {
  const [currentSentence, setCurrentSentence] = useState<TileShape[]>([]);
  const [oneWordAtATime, setOneWordAtATime] = useState(globalConfigs.oneWordAtATime);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <SentenceStrip
        sentence={currentSentence}
        onSpoken={() => setCurrentSentence([])}
        onRemove={(index) => setCurrentSentence((prev) => prev.filter((_, i) => i !== index))}
      />
      <View style={{ height: 2, backgroundColor: 'black', alignSelf: 'stretch' }} />
      <TileGrid onTilePress={(tile) => setCurrentSentence((prev) => [...prev, tile])} />

      {/* This is a temporary solution to allow users to toggle the "One Word At A Time" mode. */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8 }}>
        <Switch
          value={oneWordAtATime}
          onValueChange={(value) => {
            globalConfigs.oneWordAtATime = value;
            setOneWordAtATime(value);
          }}
        />
        <Text>One Word At A Time Mode</Text>
      </View>
    </SafeAreaView>
  );
}
