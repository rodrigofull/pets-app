import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LostScreen from '../screens/LostScreen';
import FoundScreen from '../screens/FoundScreen';
import NewPetScreen from '../screens/NewPetScreen';
import MapScreen from '../screens/MapScreen';

const Tab = createBottomTabNavigator();

export default function TabRoutes() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Perdidos" component={LostScreen} />
      <Tab.Screen name="Achados" component={FoundScreen} />
      <Tab.Screen name="Postar" component={NewPetScreen} />
      <Tab.Screen name="Mapa" component={MapScreen} />
    </Tab.Navigator>
  );
}