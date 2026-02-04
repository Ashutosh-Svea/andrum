import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PhrasesScreen from "@/screens/PhrasesScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type PhrasesStackParamList = {
  Phrases: undefined;
};

const Stack = createNativeStackNavigator<PhrasesStackParamList>();

export default function PhrasesStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Phrases"
        component={PhrasesScreen}
        options={{
          title: "Phrase Bank",
        }}
      />
    </Stack.Navigator>
  );
}
