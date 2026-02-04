import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SoundScreen from "@/screens/SoundScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type SoundStackParamList = {
  Sound: undefined;
};

const Stack = createNativeStackNavigator<SoundStackParamList>();

export default function SoundStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Sound"
        component={SoundScreen}
        options={{
          title: "Sound & Movement",
        }}
      />
    </Stack.Navigator>
  );
}
