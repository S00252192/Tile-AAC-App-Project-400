import { Stack, router, usePathname } from 'expo-router';
import {
  GestureDetector,
  GestureHandlerRootView,
  usePanGesture,
} from 'react-native-gesture-handler';
import { CommonStyles } from '@/styles/shared';

export default function RootLayout() {
  const pathname = usePathname();

  const twoFingerDiagonalUp = usePanGesture({
    minPointers: 2,
    maxPointers: 2,
    runOnJS: true,
    onDeactivate: (e) => {
      if (e.translationY < -100 && Math.abs(e.translationX) > 100) {
        if (pathname === '/settings') {
          router.navigate('/');
        } else {
          router.navigate('/settings');
        }
      }
    },
  });

  return (
    <GestureHandlerRootView style={CommonStyles.fill}>
      <GestureDetector gesture={twoFingerDiagonalUp}>
        <Stack screenOptions={{ headerShown: false }} />
      </GestureDetector>
    </GestureHandlerRootView>
  );
}
