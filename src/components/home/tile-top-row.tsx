import MicrophoneTile from "@/components/microphone-tile";
import Tile from "@/components/tile";
import { systemTiles } from "@/settings/tiles/system-tiles";
import { TileShape, TileStyles } from "@/types/tile";
import { View } from "react-native";

export default function SentenceStrip({
  sentence,
  onSpoken,
  onRemove,
}: {
  sentence: TileShape[];
  onSpoken: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <View style={[TileStyles.grid, { minHeight: TileStyles.tile.height }]}>
      {sentence.map((tile, index) => (
        <Tile key={index} tile={tile} inTopRow onPress={() => onRemove(index)} />
      ))}
      <View style={{ marginLeft: "auto" }}>
        <MicrophoneTile
          tile={systemTiles[0]}
          sentence={sentence}
          onSpoken={onSpoken}
        />
      </View>
    </View>
  );
}
