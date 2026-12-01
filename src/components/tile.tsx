import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { TileCategory, tileColours } from '../types/tile';
import { defaultTiles } from '../tiles/default_tiles';

const categories = Object.keys(tileColours) as TileCategory[];

export default function Tiles() {
  return (
    <View style={styles.page}>
      {categories.map((category) => {
        const tiles = defaultTiles.filter((tile) => tile.category === category);

        return (
          <View key={category} style={styles.grid}>
            {tiles.map((tile) => (
              <Pressable
                key={tile.word}
                style={[styles.tile, { backgroundColor: tileColours[category] }]}
                onPress={() => Speech.speak(tile.word)}>
                <Image
                  source={tile.image}
                  style={styles.image}
                  resizeMode="contain"
                />
                <Text style={styles.label}>{tile.word}</Text>
              </Pressable>
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: 120, height: 120, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderRadius: 8 },
  image: { width: 80, height: 80 },
  label: { fontSize: 18 },
});
