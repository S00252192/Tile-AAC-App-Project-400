import { View } from "react-native";
import { TileShape, TileStyles } from "../../types/tile";
import Tile from "../tile";

export default function TilesWordsBar({ sentence }: { sentence: TileShape[] }) {
  return (
    <View style={[TileStyles.grid, { minHeight: TileStyles.tile.height }]}>
      {sentence.map((tile, index) => (
        <Tile key={index} tile={tile} />
      ))}
    </View>
  );
}
