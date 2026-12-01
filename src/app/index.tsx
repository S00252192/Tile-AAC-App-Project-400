import SentenceStrip from "@/components/home/sentence-strip";
import TileGrid from "@/components/home/tile-grid";
import { View } from "react-native";
import { useState } from "react";
import { TileShape } from "@/types/tile";

export default function HomeScreen() {
  const [currentSentence, setCurrentSentence] = useState<TileShape[]>([]);

  return (
    <View>
      <SentenceStrip sentence={currentSentence} onSpoken={() => setCurrentSentence([])} />
      <View style={{ height: 2, backgroundColor: "black", alignSelf: "stretch", marginVertical: 10 }} />
      <TileGrid onTilePress={(tile) => setCurrentSentence(prev => [...prev, tile])} />
    </View>
  );
}
