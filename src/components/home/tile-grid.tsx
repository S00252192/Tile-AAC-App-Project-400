import { ScrollView } from "react-native";
import { defaultTiles } from "@/tiles/default-tiles";
import { TileCategory, tileColours, TileShape, TileStyles } from "@/types/tile";
import Tile from "@/components/tile";

const categories = Object.keys(tileColours) as TileCategory[];

const sortedTiles = categories.flatMap((category) =>
  defaultTiles.filter((tile) => tile.category === category),
);

export default function TileGrid({ onTilePress }: { onTilePress: (tile: TileShape) => void }) {
  return (
    <ScrollView contentContainerStyle={TileStyles.grid}>
      {sortedTiles.map((tile) => (
        <Tile key={tile.word} tile={tile} onPress={() => onTilePress(tile)} />
      ))}
    </ScrollView>
  );
}
