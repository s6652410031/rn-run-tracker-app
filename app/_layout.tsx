import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4CAF50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="run"
          options={{
            title: 'รายการวิ่ง',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="add"
          options={{
            title: 'เพิ่มรายการวิ่ง',
            headerShown: true,
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="[id]"
          options={{
            title: 'รายละเอียด',
            headerShown: true,
          }}
        />
      </Stack>
    </>
  );
}

