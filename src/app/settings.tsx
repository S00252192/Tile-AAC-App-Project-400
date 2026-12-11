import { globalConfigs } from '@/settings/globalConfigs';
import { addCustomTile } from '@/lib/make-custom-tile';
import { CommonStyles } from '@/styles/shared';
import { TileCategory, tileColours } from '@/types/tile';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Settings() {
  const [oneWordAtATime, setOneWordAtATime] = useState(globalConfigs.oneWordAtATime);
  const [customTileName, setCustomTileName] = useState('');
  const [customTileImage, setCustomTileImage] = useState('');
  const [customTileCategory, setCustomTileCategory] = useState('');

  async function handleAddCustomTile() {
    try {
      const tile = await addCustomTile(customTileName, customTileImage, customTileCategory);
      setCustomTileName('');
      setCustomTileImage('');
      setCustomTileCategory('');
      Alert.alert('Tile Added', `Added "${tile.word}".`);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Could not add tile.');
    }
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
  pickerText: { color: 'white' },
  pageTitleSpacing: { marginVertical: 20 },
  dividerSpacing: { marginVertical: 25 },
});

const dividerStyle = [CommonStyles.divider, CommonStyles.dividerWhite, styles.dividerSpacing];
