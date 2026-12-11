import { globalConfigs } from '@/settings/globalConfigs';
import Tile from '@/components/tiles/tile';
import { addCustomTile, deleteCustomTile, loadCustomTiles } from '@/lib/make-custom-tile';
import { CommonStyles, TileStyles } from '@/styles/shared';
import { TileCategory, tileColours, TileShape } from '@/types/tile';
import { Picker } from '@react-native-picker/picker';
import { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Settings() {
  const [oneWordAtATime, setOneWordAtATime] = useState(globalConfigs.oneWordAtATime);
  const [customTileName, setCustomTileName] = useState('');
  const [customTileImage, setCustomTileImage] = useState('');
  const [customTileCategory, setCustomTileCategory] = useState('');
  const [customTiles, setCustomTiles] = useState<TileShape[]>([]);

  const refreshCustomTiles = () =>
    loadCustomTiles()
      .then(setCustomTiles)
      .catch((error) => console.warn('Could not load custom tiles', error));

  useEffect(() => {
    refreshCustomTiles();
  }, []);

  async function handleAddCustomTile() {
    try {
      const tile = await addCustomTile(customTileName, customTileImage, customTileCategory);
      setCustomTileName('');
      setCustomTileImage('');
      setCustomTileCategory('');
      refreshCustomTiles();
      Alert.alert('Tile Added', `Added "${tile.word}".`);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Could not add tile.');
    }
  }

  function confirmDeleteCustomTile(index: number, word: string) {
    Alert.alert('Delete tile', `Delete "${word}"?`, [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes',
        style: 'destructive',
        onPress: () =>
          deleteCustomTile(index)
            .then(() => setCustomTiles((tiles) => tiles.filter((_, i) => i !== index)))
            .catch(() => Alert.alert('Error', 'Could not delete tile.')),
      },
    ]);
  }

  return (
    <SafeAreaView style={CommonStyles.darkScreen}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={[CommonStyles.title, styles.pageTitleSpacing]}>Settings</Text>
        <Button
          title={`One Word At A Time Mode: Currently ${oneWordAtATime ? 'On' : 'Off'}`}
          onPress={() => {
            globalConfigs.oneWordAtATime = !oneWordAtATime;
            setOneWordAtATime(!oneWordAtATime);
          }}
          color={oneWordAtATime ? 'green' : 'red'}
        />
        <View style={dividerStyle} />
        <Text style={CommonStyles.title}>Custom Tiles</Text>
        <Text style={styles.subtitle}>Create Custom Tiles</Text>
        <Text style={styles.label}>Tile Name:</Text>
        <TextInput
          value={customTileName}
          onChangeText={setCustomTileName}
          placeholder="Enter tile name"
          style={styles.input}
        />
        <Text style={styles.label}>Tile Image:</Text>
        <TextInput
          value={customTileImage}
          onChangeText={setCustomTileImage}
          placeholder="Enter a word to find a picture (e.g. dog)"
          autoCapitalize="none"
          style={styles.input}
        />
        <Text style={styles.label}>Tile Category:</Text>
        <View style={styles.input}>
          <Picker
            selectedValue={customTileCategory}
            onValueChange={setCustomTileCategory}
            style={styles.pickerText}
            itemStyle={styles.pickerText}
          >
            <Picker.Item label="Select a category" value="" />
            {(Object.keys(tileColours) as TileCategory[])
              .filter((category) => category !== 'system')
              .map((category) => (
                <Picker.Item key={category} label={category} value={category} />
              ))}
          </Picker>
        </View>
        <View style={{ marginHorizontal: 20, marginTop: 20 }}>
          <Button title="Add Custom Tile" onPress={handleAddCustomTile} />
        </View>
        <Text style={[styles.subtitle, styles.deleteSubtitleSpacing]}>Delete Custom Tiles</Text>
        {customTiles.length === 0 ? (
          <Text style={styles.label}>No custom tiles yet.</Text>
        ) : (
          <View style={TileStyles.grid}>
            {customTiles.map((tile, index) => (
              <Tile
                key={`${tile.word}-${index}`}
                tile={tile}
                silent
                onPress={() => confirmDeleteCustomTile(index, tile.word)}
              />
            ))}
          </View>
        )}
        <View style={dividerStyle} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: { color: 'white', fontSize: 16, textAlign: 'center', marginVertical: 10 },
  input: {
    color: 'white',
    borderWidth: 1,
    borderColor: 'white',
    marginHorizontal: 20,
    padding: 10,
  },
  subtitle: { color: 'white', fontSize: 20, textAlign: 'center', marginVertical: 10 },
  deleteSubtitleSpacing: { marginTop: 30 },
  pickerText: { color: 'white' },
  pageTitleSpacing: { marginVertical: 20 },
  dividerSpacing: { marginVertical: 25 },
});

const dividerStyle = [CommonStyles.divider, CommonStyles.dividerWhite, styles.dividerSpacing];
