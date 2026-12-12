import { globalConfigs } from '@/settings/globalConfigs';
import { CommonStyles } from '@/styles/shared';
import { router } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Settings() {
  const [oneWordAtATime, setOneWordAtATime] = useState(globalConfigs.oneWordAtATime);

  return (
    <SafeAreaView style={CommonStyles.darkScreen}>
      <ScrollView>
        <Text style={CommonStyles.title}>Settings</Text>
        <View style={CommonStyles.buttonWrapper}>
          <Button
            title={`One Word At A Time Mode: Currently ${oneWordAtATime ? 'On' : 'Off'}`}
            onPress={() => {
              globalConfigs.oneWordAtATime = !oneWordAtATime;
              setOneWordAtATime(!oneWordAtATime);
            }}
            color={oneWordAtATime ? 'green' : 'red'}
          />
        </View>
        <View style={[CommonStyles.divider, CommonStyles.dividerWhite]} />
        <View style={CommonStyles.buttonWrapper}>
          <Button title="Tile Settings" onPress={() => router.push('/tile-settings')} />
        </View>
      </ScrollView>
      <View style={[CommonStyles.buttonWrapper, CommonStyles.bottomButton]}>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}
