import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  StatusBar,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import styles from '../styles/Profiles.styles';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useUser();
  const { language, setLanguage, t } = useLanguage();
  const insets = useSafeAreaInsets();

  const [languageOpen, setLanguageOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ml', name: 'മലയാളം' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'or', name: 'ଓଡ଼ିଆ' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'mr', name: 'मराठी' },
  ];

  const selectedLanguage =
    languages.find((item) => item.code === language) || languages[0];

  const handleLanguageChange = (code) => {
    setLanguage(code);
    setLanguageOpen(false);
  };

  const handleLogout = () => {
    Alert.alert(
      t('common.logout') || 'Logout',
      t('profile.logoutConfirmation') || 'Are you sure you want to log out?',
      [
        {
          text: t('common.cancel') || 'Cancel',
          style: 'cancel',
        },
        {
          text: t('common.logout') || 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const isGuest = !user || user?.id === 'guest';
  const displayName = user?.name || t('common.guestUser') || 'Guest User';
  const roleLabel = isGuest
    ? 'Community Member (Guest)'
    : `${user?.role || 'Community Member'}${
        user?.village ? ` • ${user.village}` : ''
      }`;

  const bottomInset = insets.bottom || 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAF9"
        translucent={false}
      />

      {/* TOP HEADER BAR */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>
          {t('common.profile') || 'Profile'}
        </Text>

        {!isGuest && (
          <TouchableOpacity
            style={styles.editIconButton}
            onPress={() => navigation.navigate('EditProfile')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="create-outline" size={20} color="#1B5E20" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(32, bottomInset + 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* USER / GUEST IDENTITY CARD */}
        <View style={styles.profileCard}>
          <View style={styles.profileTopRow}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={26} color="#FFFFFF" />
            </View>

            <View style={styles.userInfo}>
              <Text style={styles.userName} numberOfLines={1}>
                {displayName}
              </Text>

              <Text style={styles.roleSubtitle} numberOfLines={1}>
                {roleLabel}
              </Text>

              {!isGuest && user?.phoneNumber ? (
                <View style={styles.phoneRow}>
                  <Ionicons name="call-outline" size={13} color="#6B7280" />
                  <Text style={styles.userPhone}>{user.phoneNumber}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>

        {/* APP SETTINGS CARD */}
        <Text style={styles.sectionHeading}>
          {t('profile.appSettings') || 'App Settings'}
        </Text>

        <View style={styles.cardGroup}>
          {/* Language Row */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => setLanguageOpen(!languageOpen)}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="globe-outline" size={19} color="#1B5E20" />
            </View>

            <Text style={styles.menuText}>
              {t('common.language') || 'Language'}
            </Text>

            <Text style={styles.menuValueText}>{selectedLanguage.name}</Text>

            <Ionicons
              name={languageOpen ? 'chevron-up' : 'chevron-forward'}
              size={17}
              color="#9CA3AF"
              style={{ marginLeft: 4 }}
            />
          </TouchableOpacity>

          {languageOpen && (
            <View style={styles.languageListWrap}>
              <View style={styles.languageList}>
                {languages.map((lang) => {
                  const selected = language === lang.code;
                  return (
                    <TouchableOpacity
                      key={lang.code}
                      style={[
                        styles.languageChip,
                        selected && styles.languageChipActive,
                      ]}
                      onPress={() => handleLanguageChange(lang.code)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.languageChipText,
                          selected && styles.languageChipTextActive,
                        ]}
                      >
                        {lang.name}
                      </Text>
                      {selected && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color="#FFFFFF"
                          style={{ marginLeft: 4 }}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Notifications Row */}
          <View style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Ionicons
                name="notifications-outline"
                size={19}
                color="#1B5E20"
              />
            </View>

            <Text style={styles.menuText}>
              {t('profile.notifications') || 'Notifications'}
            </Text>

            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#D1D5DB', true: '#A7D7B2' }}
              thumbColor={notificationsEnabled ? '#1B5E20' : '#F9FAFB'}
            />
          </View>

          {/* Offline Storage Row */}
          <TouchableOpacity
            style={styles.lastMenuItem}
            onPress={() => navigation.navigate('Entries')}
            activeOpacity={0.7}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="server-outline" size={19} color="#1B5E20" />
            </View>

            <View style={styles.menuTextCol}>
              <Text style={styles.menuText}>
                {t('profile.offlineStorage') || 'Offline Storage'}
              </Text>
              <Text style={styles.menuSubtext}>Manage cached local data</Text>
            </View>

            <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* SUPPORT & INFORMATION CARD */}
        <Text style={styles.sectionHeading}>
          {t('profile.supportAndInfo') || 'Support & Information'}
        </Text>

        <View style={styles.cardGroup}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('HelpSupport')}
            activeOpacity={0.7}
          >
            <View style={styles.menuIcon}>
              <Ionicons
                name="help-circle-outline"
                size={19}
                color="#1B5E20"
              />
            </View>

            <Text style={styles.menuText}>
              {t('profile.helpSupport') || 'Help & Support'}
            </Text>

            <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Privacy')}
            activeOpacity={0.7}
          >
            <View style={styles.menuIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={19}
                color="#1B5E20"
              />
            </View>

            <Text style={styles.menuText}>
              {t('profile.privacy') || 'Privacy Policy'}
            </Text>

            <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('About')}
            activeOpacity={0.7}
          >
            <View style={styles.menuIcon}>
              <Ionicons
                name="information-circle-outline"
                size={19}
                color="#1B5E20"
              />
            </View>

            <Text style={styles.menuText}>
              {t('profile.about') || 'About Bio-net India'}
            </Text>

            <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.lastMenuItem}
            onPress={() => navigation.navigate('Donation')}
            activeOpacity={0.7}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="heart-outline" size={19} color="#1B5E20" />
            </View>

            <Text style={styles.menuText}>
              {t('profile.donateSupport') || 'Donate & Support'}
            </Text>

            <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* LOGOUT BUTTON (SHOWN FOR BOTH GUEST AND SIGNED-IN USERS) */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={20} color="#DC2626" />
          <Text style={styles.logoutText}>
            {t('common.logout') || 'Logout'}
          </Text>
        </TouchableOpacity>

        {/* COMPACT FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t('common.appName') || 'Bio-net India'} •{' '}
            {t('version') || 'Version'} 1.0.0 • {t('common.poweredBy')} &{' '}
            {t('common.tcsSupport')}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}