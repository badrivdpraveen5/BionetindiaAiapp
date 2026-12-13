import React from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Platform,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/Privacy.styles';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

const supportEmail = 'support@bionetindia.org';
const privacyPolicyUrl = 'https://www.bionetindia.org/privacy';

const dataItems = [
  {
    key: 'account',
    icon: 'person-outline',
    title: 'Account Details',
    detail: 'Name, phone/email, and role if registered',
  },
  {
    key: 'entries',
    icon: 'leaf-outline',
    title: 'Biodiversity Entries',
    detail: 'Species name, common name, habitat, and observations',
  },
  {
    key: 'media',
    icon: 'camera-outline',
    title: 'Photos & Audio Notes',
    detail: 'Attached field evidence for validation',
  },
  {
    key: 'gps',
    icon: 'location-outline',
    title: 'GPS Coordinates',
    detail: 'Location data for biodiversity mapping',
  },
  {
    key: 'offline',
    icon: 'cloud-offline-outline',
    title: 'Local Offline Cache',
    detail: 'Saved on device until synced',
  },
];

const purposeItems = [
  "Support People's Biodiversity Register documentation.",
  'Display community observations in lists and map views.',
  'Review, organize, and manage local field records.',
  'Improve app accessibility, offline sync, and support.',
];

const permissionItems = [
  {
    key: 'camera',
    icon: 'camera-outline',
    title: 'Camera',
    badge: 'Allowed',
    badgeType: 'green',
    text: 'Used to photograph flora, fauna, birds, and local habitats.',
  },
  {
    key: 'location',
    icon: 'location-outline',
    title: 'Location',
    badge: 'While Using App',
    badgeType: 'soft',
    text: 'Used to attach GPS coordinates so sightings appear on maps.',
  },
  {
    key: 'microphone',
    icon: 'mic-outline',
    title: 'Microphone',
    badge: 'Allowed',
    badgeType: 'green',
    text: 'Used to record audio field notes and traditional knowledge.',
  },
  {
    key: 'storage',
    icon: 'folder-outline',
    title: 'Storage',
    badge: 'Allowed',
    badgeType: 'green',
    text: 'Used to select photos and store offline records before sync.',
  },
];

export default function PrivacyScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const openEmail = async () => {
    const url = `mailto:${supportEmail}?subject=Bio-net%20India%20Privacy`;

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return;
      }
    } catch (_) {
      // Fallback to alert below
    }

    Alert.alert('Privacy Contact', supportEmail);
  };

  const openPrivacyPolicy = async () => {
    try {
      const canOpen = await Linking.canOpenURL(privacyPolicyUrl);
      if (canOpen) {
        await Linking.openURL(privacyPolicyUrl);
        return;
      }
    } catch (_) {
      // Fallback to alert below
    }

    Alert.alert('Privacy Policy', `Full policy available at ${privacyPolicyUrl}`);
  };

  const openDeviceSettings = async () => {
    try {
      await Linking.openSettings();
    } catch (_) {
      Alert.alert(
        'Device Settings',
        'Please open your device Settings > Apps > Bio-net India to manage permissions.'
      );
    }
  };

  const bottomInset = insets.bottom || 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAF9"
        translucent={false}
      />

      {/* TOP HEADER BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={20} color="#1B5E20" />
          <Text style={styles.backText}>Profile</Text>
        </TouchableOpacity>

        <Text style={styles.topBarTitle}>Privacy & Data Use</Text>

        <View style={styles.topBarSpacer} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(32, bottomInset + 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* DATA PROTECTION BANNER */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerIconCircle}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color="#1B5E20"
            />
          </View>
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerTitle}>Your Data is Protected</Text>
            <Text style={styles.bannerText}>
              Bio-net India only collects information needed for biodiversity
              documentation and community field observations.
            </Text>
          </View>
        </View>

        {/* INFORMATION WE COLLECT */}
        <Text style={styles.sectionHeading}>Information We Collect</Text>

        <View style={styles.card}>
          {dataItems.map((item, index) => {
            const isLast = index === dataItems.length - 1;
            return (
              <View
                key={item.key}
                style={[styles.dataRow, isLast && styles.lastRow]}
              >
                <View style={styles.rowIconCircle}>
                  <Ionicons name={item.icon} size={18} color="#1B5E20" />
                </View>
                <View style={styles.rowContent}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.detail}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* HOW INFORMATION IS USED */}
        <Text style={styles.sectionHeading}>How Information Is Used</Text>

        <View style={styles.card}>
          {purposeItems.map((item, index) => {
            const isLast = index === purposeItems.length - 1;
            return (
              <View
                key={item}
                style={[styles.bulletRow, isLast && styles.lastBulletRow]}
              >
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{item}</Text>
              </View>
            );
          })}
        </View>

        {/* DEVICE PERMISSIONS */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>Device Permissions</Text>
          <TouchableOpacity onPress={openDeviceSettings}>
            <Text style={styles.manageLinkText}>Manage</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {permissionItems.map((item, index) => {
            const isLast = index === permissionItems.length - 1;
            const isSoftBadge = item.badgeType === 'soft';

            return (
              <View
                key={item.key}
                style={[styles.permissionItem, isLast && styles.lastRow]}
              >
                <View style={styles.rowIconCircle}>
                  <Ionicons name={item.icon} size={18} color="#1B5E20" />
                </View>

                <View style={styles.rowContent}>
                  <View style={styles.permissionTopRow}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    <View
                      style={[
                        styles.statusPill,
                        isSoftBadge
                          ? styles.statusPillSoft
                          : styles.statusPillGreen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          isSoftBadge
                            ? styles.statusPillTextSoft
                            : styles.statusPillTextGreen,
                        ]}
                      >
                        {item.badge}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.rowSubtitle}>{item.text}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* FULL POLICY LINK */}
        <TouchableOpacity
          style={styles.policyLinkCard}
          onPress={openPrivacyPolicy}
          activeOpacity={0.8}
        >
          <Text style={styles.policyLinkText}>
            Read full Privacy Policy on{' '}
            <Text style={styles.policyDomainText}>bionetindia.org</Text>
          </Text>
          <Ionicons name="open-outline" size={16} color="#1B5E20" />
        </TouchableOpacity>

        {/* PRIVACY SUPPORT BUTTON */}
        <TouchableOpacity
          style={styles.contactButton}
          onPress={openEmail}
          activeOpacity={0.85}
        >
          <Ionicons name="mail-outline" size={19} color="#FFFFFF" />
          <Text style={styles.contactButtonText}>Contact Privacy Support</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}