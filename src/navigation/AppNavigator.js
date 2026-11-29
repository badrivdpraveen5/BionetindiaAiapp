
import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';

// Screens
import HomeScreen from '../screens/HomeScreen';
import OnBoarding from '../screens/OnBoarding';
import BiodiversityListScreen from '../screens/BiodiversityListScreen';
import BiodiversityFormScreen from '../screens/BiodiversityFormScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

import HelpSupportScreen from '../screens/HelpSupportScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import AboutScreen from '../screens/AboutScreen';
import DonationScreen from '../screens/DonationScreen';

import TraditionalKnowledgeScreen from '../screens/TraditionalKnowledgeScreen';
import AgroBiodiversityScreen from '../screens/AgroBiodiversityScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PRIMARY_COLOR = '#10b981';
const BACKGROUND_COLOR = '#F5F7F5';

// =====================================================
// REUSABLE STACK HEADER
// =====================================================

const greenHeaderOptions = (title) => ({
  title,
  headerShown: true,
  headerTransparent: false,
  headerStyle: { backgroundColor: PRIMARY_COLOR },
  headerTintColor: '#ffffff',
  headerTitleStyle: { fontWeight: 'bold' },
  headerShadowVisible: false,

  contentStyle: {
    backgroundColor: BACKGROUND_COLOR,
    marginTop: Platform.OS === 'ios' ? 110 : 0,
  },
});

// =====================================================
// MAIN TAB NAVIGATOR
// =====================================================

function MainTabs() {
  const { t } = useLanguage();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: PRIMARY_COLOR,
      }}
      edges={['top']}
    >
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: PRIMARY_COLOR,
          tabBarInactiveTintColor: '#6b7280',

          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home-outline';

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Entries') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Add') {
              iconName = focused
                ? 'add-circle'
                : 'add-circle-outline';
            } else if (route.name === 'Map') {
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Profile') {
              iconName = focused
                ? 'person'
                : 'person-outline';
            }

            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },

          // Android: hide Add tab button
          ...(route.name === 'Add' && Platform.OS === 'android'
            ? { tabBarButton: () => null }
            : {}),
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: t('home.home'),
          }}
        />

        <Tab.Screen
          name="Entries"
          component={BiodiversityListScreen}
          options={{
            title: t('home.entries'),
          }}
        />

        <Tab.Screen
          name="Add"
          component={BiodiversityFormScreen}
          options={{
            title: t('navigation.add'),
          }}
        />

        <Tab.Screen
          name="Map"
          component={MapScreen}
          options={{
            title: t('home.viewMap'),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            title: t('home.profile'),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

// =====================================================
// APP NAVIGATOR
// =====================================================

export default function AppNavigator() {
  const { isAuthenticated, loading } = useUser();
  const { t } = useLanguage();

  const [introCompleted, setIntroCompleted] = useState(null);

  // =====================================================
  // CHECK INTRODUCTION STATUS
  // =====================================================

  useEffect(() => {
    let mounted = true;

    const checkIntroduction = async () => {
      try {
        const value = await AsyncStorage.getItem('introCompleted');

        if (mounted) {
          setIntroCompleted(value === 'true');
        }
      } catch (error) {
        console.error('Failed to check introduction:', error);

        if (mounted) {
          setIntroCompleted(false);
        }
      }
    };

    checkIntroduction();

    return () => {
      mounted = false;
    };
  }, []);

  // =====================================================
  // WAIT FOR AUTHENTICATION AND INTRODUCTION
  // =====================================================

  if (loading || introCompleted === null) {
    return null;
  }

  // =====================================================
  // ONBOARDING
  // =====================================================

  if (!introCompleted) {
    return (
      <OnBoarding
        onFinish={async () => {
          try {
            await AsyncStorage.setItem('introCompleted', 'true');
          } catch (error) {
            console.error('Failed to save introduction:', error);
          } finally {
            setIntroCompleted(true);
          }
        }}
      />
    );
  }

  // =====================================================
  // MAIN STACK
  // =====================================================

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerTransparent: false,
        contentStyle: {
          backgroundColor: BACKGROUND_COLOR,
        },
      }}
    >
      {isAuthenticated ? (
        <Stack.Screen
          name="MainApp"
          component={MainTabs}
          options={{
            headerShown: false,
          }}
        />
      ) : (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="RegisterScreen"
            component={RegisterScreen}
            options={{
              headerShown: false,
            }}
          />
        </>
      )}

      <Stack.Screen
        name="AddEntry"
        component={BiodiversityFormScreen}
        options={greenHeaderOptions(t('biodiversityForm.addEntry'))}
      />

      <Stack.Screen
        name="TraditionalKnowledge"
        component={TraditionalKnowledgeScreen}
        options={greenHeaderOptions(t('traditionalKnowledge.title'))}
      />

      <Stack.Screen
        name="AgroBiodiversity"
        component={AgroBiodiversityScreen}
        options={greenHeaderOptions(t('agroBiodiversity.title'))}
      />

      <Stack.Screen
        name="HelpSupport"
        component={HelpSupportScreen}
        options={greenHeaderOptions(t('profile.helpSupport'))}
      />

      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={greenHeaderOptions(t('profile.privacy'))}
      />

      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={greenHeaderOptions(t('profile.about'))}
      />

      <Stack.Screen
        name="Donation"
        component={DonationScreen}
        options={greenHeaderOptions(t('profile.donateSupport'))}
      />
    </Stack.Navigator>
  );
}
