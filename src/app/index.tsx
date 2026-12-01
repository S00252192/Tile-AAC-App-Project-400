import TilesWordsBar from "@/components/home/tiles_words_bar";
import Tiles from "../components/home/all_tiles";
import { View } from "react-native";
import { useState } from "react";
import { TileShape } from "@/types/tile";

export default function HomeScreen() {
  const [currentSentence, setCurrentSentence] = useState<TileShape[]>([]);

  return (
    <View>
      <TilesWordsBar sentence={currentSentence} onSpoken={() => setCurrentSentence([])} />
      <View style={{ height: 2, backgroundColor: "black", alignSelf: "stretch", marginVertical: 10 }} />
      <Tiles onTilePress={(tile) => setCurrentSentence(prev => [...prev, tile])} />
    </View>
  );
}
