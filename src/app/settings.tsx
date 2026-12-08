import { globalConfigs } from '@/settings/globalConfigs';
import { useState } from 'react';
import { Button, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Settings() {
  const [oneWordAtATime, setOneWordAtATime] = useState(globalConfigs.oneWordAtATime);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
      <Text style={{ color: 'white', fontSize: 24, textAlign: 'center', marginVertical: 20 }}>
        Settings
      </Text>
      <Button
        title={`One Word At A Time Mode: Currently ${oneWordAtATime ? 'On' : 'Off'}`}
        onPress={() => {
          globalConfigs.oneWordAtATime = !oneWordAtATime;
          setOneWordAtATime(!oneWordAtATime);
        }}
        color={oneWordAtATime ? 'green' : 'red'}
      />
      <View style={{ height: 2, backgroundColor: 'white', alignSelf: 'stretch' }} />
      <Text style={{ color: 'white', fontSize: 24, textAlign: 'center', marginVertical: 20 }}>
        Custom Tiles
      </Text>
    </SafeAreaView>
  );
}
