import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SituationsScreen from "@/screens/SituationsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type SituationsStackParamList = {
  Situations: undefined;
};

const Stack = createNativeStackNavigator<SituationsStackParamList>();

export default function SituationsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Situations"
        component={SituationsScreen}
        options={{
          title: "What's happening?",
        }}
      />
    </Stack.Navigator>
  );
}
