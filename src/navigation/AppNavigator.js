import React, { useEffect, useState, useCallback } from 'react';
import { Platform } from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getAppVersion } from '../services/api';

// Screens
import SplashScreen, { DEFAULT_STORE_URL } from '../screens/SplashScreen';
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

const PRIMARY_COLOR = '#1B5E20';
const BACKGROUND_COLOR = '#F8FAF9';

const greenHeaderOptions = (title) => ({
  title,
  headerShown: true,
  headerTransparent: false,
  headerStyle: { backgroundColor: PRIMARY_COLOR },
  headerTintColor: '#ffffff',
  headerTitleStyle: { fontWeight: '700' },
  headerShadowVisible: false,
  contentStyle: {
    backgroundColor: BACKGROUND_COLOR,
  },
});

// Returns -1 if v1 < v2, 0 if v1 === v2, 1 if v1 > v2
const compareVersions = (v1 = '0.0.0', v2 = '0.0.0') => {
  const parts1 = String(v1).split('.').map((n) => parseInt(n, 10) || 0);
  const parts2 = String(v2).split('.').map((n) => parseInt(n, 10) || 0);
  const maxLen = Math.max(parts1.length, parts2.length);

  for (let i = 0; i < maxLen; i += 1) {
    const a = parts1[i] || 0;
    const b = parts2[i] || 0;
    if (a < b) return -1;
    if (a > b) return 1;
  }
  return 0;
};

function AddTabScreen() {
  return <BiodiversityFormScreen isTabScreen />;
}

function MainTabs() {
  const { t } = useLanguage();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: BACKGROUND_COLOR,
      }}
      edges={['top', 'left', 'right']}
    >
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: PRIMARY_COLOR,
          tabBarInactiveTintColor: '#6B7280',
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E5E7EB',
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home-outline';

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Entries') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Add') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } else if (route.name === 'Map') {
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: t('home.home') || 'Home',
          }}
        />

        <Tab.Screen
          name="Entries"
          component={BiodiversityListScreen}
          options={{
            title: 'Entries',
          }}
        />

        <Tab.Screen
          name="Add"
          component={AddTabScreen}
          options={{
            title: 'Add',
            headerShown: false,
          }}
        />

        <Tab.Screen
          name="Map"
          component={MapScreen}
          options={{
            title: t('home.viewMap') || 'Map',
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            title: t('home.profile') || 'Profile',
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

export default function AppNavigator() {
  const { user, isAuthenticated, loading } = useUser();
  const { t } = useLanguage();

  const [introCompleted, setIntroCompleted] = useState(null);
  const [checkingVersion, setCheckingVersion] = useState(true);
  const [retryingVersion, setRetryingVersion] = useState(false);
  const [updateRequired, setUpdateRequired] = useState(false);
  const [requiredVersion, setRequiredVersion] = useState('1.0.0');
  const [storeUrl, setStoreUrl] = useState(DEFAULT_STORE_URL);

  const currentVersion =
    Constants.expoConfig?.version ||
    Constants.manifest2?.extra?.expoClient?.version;

  const verifyAppVersion = useCallback(
    async (isRetry = false) => {
      try {
        if (isRetry) {
          setRetryingVersion(true);
        } else {
          setCheckingVersion(true);
        }

        const versionInfo = await getAppVersion(Platform.OS);

        const targetVersion = String(
           versionInfo?.version 
        ).trim();

        setRequiredVersion(targetVersion);

        if (versionInfo?.storeUrl) {
          setStoreUrl(versionInfo.storeUrl);
        }

        const isOutdated =
          Boolean(versionInfo?.forceUpdate) ||
          compareVersions(currentVersion, targetVersion) < 0;

        setUpdateRequired(isOutdated);
      } catch (error) {
        console.error('App version check error:', error);
        setUpdateRequired(false);
      } finally {
        setCheckingVersion(false);
        setRetryingVersion(false);
      }
    },
    [currentVersion]
  );

  useEffect(() => {
    let mounted = true;

    const initializeApp = async () => {
      try {
        const [introValue] = await Promise.all([
          AsyncStorage.getItem('introCompleted'),
          verifyAppVersion(false),
        ]);

        if (mounted) {
          setIntroCompleted(introValue === 'true');
        }
      } catch (error) {
        console.error('Initialization error:', error);
        if (mounted) {
          setIntroCompleted(false);
        }
      }
    };

    initializeApp();

    return () => {
      mounted = false;
    };
  }, [verifyAppVersion]);

  // 1. Splash screen while initializing or if app update is required
  if (loading || introCompleted === null || checkingVersion || updateRequired) {
    return (
      <SplashScreen
        updateRequired={!checkingVersion && updateRequired}
        currentVersion={currentVersion}
        requiredVersion={requiredVersion}
        storeUrl={storeUrl}
        onRetry={() => verifyAppVersion(true)}
        retrying={retryingVersion}
      />
    );
  }

  // 2. Onboarding flow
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

  const hasActiveSession = Boolean(isAuthenticated || user);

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
      {hasActiveSession ? (
        <>
          <Stack.Screen name="MainApp" component={MainTabs} />

          <Stack.Screen
            name="TraditionalKnowledge"
            component={TraditionalKnowledgeScreen}
            options={greenHeaderOptions(
              t('traditionalKnowledge.title') || 'Traditional Knowledge'
            )}
          />

          <Stack.Screen
            name="AgroBiodiversity"
            component={AgroBiodiversityScreen}
            options={greenHeaderOptions(
              t('agroBiodiversity.title') || 'Agro Biodiversity'
            )}
          />

          <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
          <Stack.Screen name="Privacy" component={PrivacyScreen} />
          <Stack.Screen name="About" component={AboutScreen} />
          <Stack.Screen name="Donation" component={DonationScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}