// src/navigation/AppNavigator.js
import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import theme from '../utils/theme';
import { useApp } from '../context/AppContext';

import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import MarketplaceScreen from '../screens/MarketplaceScreen';
import PortfolioScreen from '../screens/PortfolioScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProjectDetailScreen from '../screens/ProjectDetailScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
const RootStack = createStackNavigator();

const TAB_ICONS = {
  Home: { active: '🏠', inactive: '⌂', label: 'Home' },
  Marketplace: { active: '🛒', inactive: '🛍', label: 'Market' },
  Portfolio: { active: '📊', inactive: '📈', label: 'Portfolio' },
  Profile: { active: '👤', inactive: '○', label: 'Profile' },
};

function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={{
      flexDirection: 'row',
      backgroundColor: theme.colors.bgCard,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      paddingBottom: 28,
      paddingTop: 10,
      paddingHorizontal: 8,
    }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const icon = TAB_ICONS[route.name];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.name}
            onPress={onPress}
            style={{ flex: 1, alignItems: 'center' }}
            activeOpacity={0.7}
          >
            <View style={[{
              alignItems: 'center',
              paddingVertical: 6,
              paddingHorizontal: 16,
              borderRadius: 14,
              minWidth: 60,
            }, isFocused && {
              backgroundColor: theme.colors.primary + '40',
            }]}>
              <Text style={{ fontSize: 20, marginBottom: 2 }}>
                {isFocused ? icon.active : icon.inactive}
              </Text>
              <Text style={{
                fontSize: 10,
                fontWeight: isFocused ? '700' : '500',
                color: isFocused ? theme.colors.accent : theme.colors.textMuted,
                letterSpacing: 0.3,
              }}>
                {icon.label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Marketplace" component={MarketplaceScreen} />
      <Tab.Screen name="Portfolio" component={PortfolioScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={MainTabs} />
      <Stack.Screen
        name="ProjectDetail"
        component={ProjectDetailScreen}
        options={{
          presentation: 'card',
          gestureEnabled: true,
        }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="Certificates" component={PortfolioScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
        <RootStack.Screen name="Main" component={MainStack} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
