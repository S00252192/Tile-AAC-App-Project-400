import Tile from '@/components/tiles/tile';
import { loadCustomTiles } from '@/lib/make-custom-tile';
import { defaultTiles } from '@/settings/tiles/default-tiles';
import { TileStyles } from '@/styles/shared';
import { TileCategory, tileColours, TileShape } from '@/types/tile';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';

const categories = Object.keys(tileColours) as TileCategory[];

export default function TileGrid({ onTilePress }: { onTilePress: (tile: TileShape) => void }) {
  const [customTiles, setCustomTiles] = useState<TileShape[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadCustomTiles()
        .then(setCustomTiles)
        .catch((error) => console.warn('Could not load custom tiles', error));
    }, []),
  );

  const sortedTiles = categories.flatMap((category) =>
    [...defaultTiles, ...customTiles].filter((tile) => tile.category === category),
  );

  return (
    <ScrollView contentContainerStyle={TileStyles.grid}>
      {sortedTiles.map((tile, index) => (
        <Tile key={`${tile.word}-${index}`} tile={tile} onPress={() => onTilePress(tile)} />
      ))}
    </ScrollView>
  );
}
