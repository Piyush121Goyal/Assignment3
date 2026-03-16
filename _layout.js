import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="ChatScreen" options={{ headerShown: false }} />
    </Stack>
  );
}
