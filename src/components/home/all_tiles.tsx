import { View } from "react-native";
import { defaultTiles } from "../../tiles/default_tiles";
import { TileCategory, tileColours, TileStyles } from "../../types/tile";
import Tile from "../tile";

const categories = Object.keys(tileColours) as TileCategory[];

const sortedTiles = categories.flatMap((category) =>
  defaultTiles.filter((tile) => tile.category === category),
);

export default function Tiles() {
  return (
    <View style={TileStyles.grid}>
      {sortedTiles.map((tile) => (
        <Tile key={tile.word} tile={tile} />
      ))}
    </View>
  );
}
