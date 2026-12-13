import React from 'react';
import {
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
import styles from '../styles/About.styles';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

const contributors = [
  'Rajeev Mishra',
  'Jitin Bal',
  'Maria Mohan',
  'Darshan Dommalapati',
  'Rohit Kumar',
];

const howItWorksSteps = [
  {
    number: 1,
    title: 'Observe & Document',
    description: 'Capture local plants, animals, birds, and crops',
  },
  {
    number: 2,
    title: 'Community Verification',
    description: 'Collaborative validation of observations',
  },
  {
    number: 3,
    title: 'Register Heritage',
    description: "Supporting local People's Biodiversity Registers",
  },
];

const capabilities = [
  {
    icon: 'leaf-outline',
    label: 'Biodiversity records',
  },
  {
    icon: 'camera-outline',
    label: 'Photo documentation',
  },
  {
    icon: 'location-outline',
    label: 'GPS mapping',
  },
  {
    icon: 'mic-outline',
    label: 'Audio notes',
  },
  {
    icon: 'cloud-offline-outline',
    label: 'Offline support',
  },
  {
    icon: 'language-outline',
    label: 'Multilingual access',
  },
];

export default function AboutScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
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

        <Text style={styles.topBarTitle}>About Bio-net India</Text>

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
        {/* HERO BRAND BLOCK */}
        <View style={styles.heroCard}>
          <View style={styles.heroBadge}>
            <Ionicons name="leaf" size={32} color="#1B5E20" />
          </View>
          <Text style={styles.heroTitle}>Bio-net India</Text>
          <Text style={styles.heroSubtitle}>
            People&apos;s Biodiversity Register
          </Text>
        </View>

        {/* OVERVIEW DESCRIPTION */}
        <Text style={styles.overviewText}>
          A community-driven digital platform for observing, documenting, and
          understanding local biodiversity across India.
        </Text>

        {/* SIDE-BY-SIDE VISION & MISSION */}
        <View style={styles.visionMissionRow}>
          <View style={styles.halfCard}>
            <View style={styles.smallIconCircle}>
              <Ionicons name="eye-outline" size={18} color="#1B5E20" />
            </View>
            <Text style={styles.halfCardTitle}>Our Vision</Text>
            <Text style={styles.halfCardBody}>
              Fostering ecological awareness and shared local stewardship.
            </Text>
          </View>

          <View style={styles.halfCard}>
            <View style={styles.smallIconCircle}>
              <Ionicons name="flag-outline" size={18} color="#1B5E20" />
            </View>
            <Text style={styles.halfCardTitle}>Our Mission</Text>
            <Text style={styles.halfCardBody}>
              Empowering communities to document and conserve biodiversity.
            </Text>
          </View>
        </View>

        {/* HOW BIO-NET WORKS */}
        <Text style={styles.sectionHeading}>How Bio-net Works</Text>

        <View style={styles.sectionCard}>
          {howItWorksSteps.map((step, index) => {
            const isLast = index === howItWorksSteps.length - 1;
            return (
              <View
                key={step.number}
                style={[styles.stepRow, isLast && styles.lastRow]}
              >
                <View style={styles.stepNumberCircle}>
                  <Text style={styles.stepNumberText}>{step.number}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* WHAT THE APP SUPPORTS */}
        <Text style={styles.sectionHeading}>What the App Supports</Text>

        <View style={styles.sectionCard}>
          <View style={styles.capabilityGrid}>
            {capabilities.map((item) => (
              <View key={item.label} style={styles.capabilityItem}>
                <View style={styles.capabilityIconCircle}>
                  <Ionicons name={item.icon} size={17} color="#1B5E20" />
                </View>
                <Text style={styles.capabilityText} numberOfLines={2}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* CREDITS & GOVERNANCE */}
        <Text style={styles.sectionHeading}>Credits & Governance</Text>

        <View style={styles.creditsCard}>
          <Text style={styles.creditsLine}>
            Supported by SARA Centre and TCS ProEngage Volunteers Program.
          </Text>
          <Text style={styles.creditsLine}>
            Contributors: {contributors.join(', ')}.
          </Text>
          <Text style={styles.creditsLine}>
            Governed under the Biological Diversity Act, 2002.
          </Text>
          <Text style={styles.versionCaption}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}