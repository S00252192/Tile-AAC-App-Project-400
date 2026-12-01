import { View } from "react-native";
import { TileShape, TileStyles } from "../../types/tile";
import Tile from "../tile";
import { systemTiles } from "../../tiles/system_tiles";
import MicrophoneTile from "../microphone_tile";

export default function TilesWordsBar({ sentence, onSpoken }: { sentence: TileShape[]; onSpoken: () => void }) {
  return (
    <View style={[TileStyles.grid, { minHeight: TileStyles.tile.height }]}>
      {sentence.map((tile, index) => (
        <Tile key={index} tile={tile} />
      ))}
      <View style={{ marginLeft: "auto" }}>
        <MicrophoneTile tile={systemTiles[0]} sentence={sentence} onSpoken={onSpoken} />
      </View>
    </View>
  );
}
