import React, { useState } from 'react';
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
import styles from '../styles/HelpSupport.styles';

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
const websiteUrl = 'https://www.bionetindia.org';

const helpSteps = [
  {
    title: 'Create an Account / Guest Mode',
    detail:
      'Register with your phone/email or explore locally as a guest.',
  },
  {
    title: 'Add a Biodiversity Entry',
    detail:
      'Tap "+" to capture flora, fauna, birds, landscapes, or local observations.',
  },
  {
    title: 'Capture Photo, GPS & Audio Notes',
    detail:
      'Attach clear photos, tag GPS coordinates, and record field audio notes.',
  },
  {
    title: 'View Community Records on Map',
    detail:
      'Review your submissions in Entries and explore nearby sightings in Map View.',
  },
  {
    title: 'Manage Language & Settings',
    detail:
      'Switch languages or check app settings anytime from the Profile screen.',
  },
];

const commonIssues = [
  {
    key: 'camera-location',
    icon: 'camera-outline',
    title: 'Camera or location permission issues',
    text: 'Allow camera and location access from device settings and test on a real device with GPS enabled.',
  },
  {
    key: 'offline-upload',
    icon: 'cloud-offline-outline',
    title: 'Uploading entries when offline',
    text: 'Entries saved without internet stay in your local cache and sync automatically once connectivity returns.',
  },
  {
    key: 'gps-accuracy',
    icon: 'location-outline',
    title: 'GPS accuracy & coordinates',
    text: 'Step into an open area, enable high-accuracy location, and wait a moment for coordinates to lock.',
  },
  {
    key: 'audio-mic',
    icon: 'mic-outline',
    title: 'Audio not recording',
    text: 'Grant microphone permission in your device settings before recording field notes.',
  },
  {
    key: 'account-login',
    icon: 'person-circle-outline',
    title: 'Login or registration issue',
    text: 'Double-check your phone/email and password, or contact support if the issue persists.',
  },
];

const languages = [
  'English',
  'Hindi',
  'Kannada',
  'Telugu',
  'Malayalam',
  'Tamil',
  'Odia',
  'Bengali',
  'Marathi',
];

export default function HelpSupportScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [expandedStepIndex, setExpandedStepIndex] = useState(null);
  const [expandedIssueKey, setExpandedIssueKey] = useState(null);

  const openEmail = async () => {
    const url = `mailto:${supportEmail}?subject=Bio-net%20India%20Support`;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return;
      }
    } catch (_) {
      // Fallback to alert below
    }

    Alert.alert('Email Support', `Send an email to ${supportEmail}`);
  };

  const openWebsite = async () => {
    try {
      const canOpen = await Linking.canOpenURL(websiteUrl);
      if (canOpen) {
        await Linking.openURL(websiteUrl);
        return;
      }
    } catch (_) {
      // Fallback to alert below
    }

    Alert.alert('Website', websiteUrl);
  };

  const toggleStep = (index) => {
    setExpandedStepIndex((prev) => (prev === index ? null : index));
  };

  const toggleIssue = (key) => {
    setExpandedIssueKey((prev) => (prev === key ? null : key));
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

        <Text style={styles.topBarTitle}>Help & Support</Text>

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
        {/* INTRO BANNER */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Need assistance?</Text>
          <Text style={styles.heroText}>
            Find guides, common fixes, and support channels for using Bio-net
            India in the field, even with limited connectivity.
          </Text>
        </View>

        {/* EMAIL & WEBSITE ACTION CARDS */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={openEmail}
            activeOpacity={0.8}
          >
            <View style={styles.actionIconCircle}>
              <Ionicons name="mail-outline" size={20} color="#1B5E20" />
            </View>
            <Text style={styles.actionText}>Email Support</Text>
            <Text style={styles.actionSubtext} numberOfLines={1}>
              {supportEmail}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={openWebsite}
            activeOpacity={0.8}
          >
            <View style={styles.actionIconCircle}>
              <Ionicons name="open-outline" size={20} color="#1B5E20" />
            </View>
            <Text style={styles.actionText}>Visit Website</Text>
            <Text style={styles.actionSubtext} numberOfLines={1}>
              bionetindia.org
            </Text>
          </TouchableOpacity>
        </View>

        {/* HOW TO USE BIO-NET */}
        <Text style={styles.sectionHeading}>How to Use Bio-net</Text>

        <View style={styles.sectionCard}>
          {helpSteps.map((item, index) => {
            const isExpanded = expandedStepIndex === index;
            const isLast = index === helpSteps.length - 1;

            return (
              <View
                key={item.title}
                style={[styles.stepBlock, isLast && styles.lastBlock]}
              >
                <TouchableOpacity
                  style={styles.stepRow}
                  onPress={() => toggleStep(index)}
                  activeOpacity={0.75}
                >
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>

                  <Text style={styles.stepTitle} numberOfLines={2}>
                    {item.title}
                  </Text>

                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color="#6B7280"
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <Text style={styles.stepDetailText}>{item.detail}</Text>
                )}
              </View>
            );
          })}
        </View>

        {/* COMMON PROBLEMS */}
        <Text style={styles.sectionHeading}>Common Problems</Text>

        <View style={styles.sectionCard}>
          {commonIssues.map((issue, index) => {
            const isExpanded = expandedIssueKey === issue.key;
            const isLast = index === commonIssues.length - 1;

            return (
              <View
                key={issue.key}
                style={[styles.issueBlock, isLast && styles.lastBlock]}
              >
                <TouchableOpacity
                  style={styles.issueRow}
                  onPress={() => toggleIssue(issue.key)}
                  activeOpacity={0.75}
                >
                  <Ionicons
                    name={issue.icon}
                    size={18}
                    color="#1B5E20"
                    style={styles.issueLeadingIcon}
                  />

                  <Text style={styles.issueTitle} numberOfLines={2}>
                    {issue.title}
                  </Text>

                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-forward'}
                    size={16}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <Text style={styles.issueDetailText}>{issue.text}</Text>
                )}
              </View>
            );
          })}
        </View>

        {/* OFFLINE & LANGUAGE SUPPORT */}
        <View style={styles.sectionCard}>
          <Text style={styles.infoCardTitle}>Offline Mode & Languages</Text>
          <Text style={styles.bodyText}>
            Entries recorded offline are saved locally and synced automatically
            when your connection returns. Bio-net India supports{' '}
            {languages.join(', ')}—change your language anytime from Profile.
          </Text>
        </View>

        {/* DIRECT SUPPORT FOOTER CARD */}
        <TouchableOpacity
          style={styles.supportBanner}
          onPress={openEmail}
          activeOpacity={0.85}
        >
          <View style={styles.supportIconCircle}>
            <Ionicons name="headset-outline" size={20} color="#FFFFFF" />
          </View>
          <View style={styles.supportTextWrap}>
            <Text style={styles.supportTitle}>Still need help?</Text>
            <Text style={styles.supportSubtext}>
              Reach SARA Centre support at {supportEmail}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#DCFCE7" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}