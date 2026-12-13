import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const PRIMARY_COLOR = '#1B5E20';
const BACKGROUND_COLOR = '#F8FAF9';

export const DEFAULT_STORE_URL = Platform.select({
  android: 'https://play.google.com/store/apps/details?id=com.yourcompany.bionet',
  ios: 'https://apps.apple.com/app/idYOUR_APP_ID',
  default: 'https://play.google.com/store',
});

export default function SplashScreen({
  updateRequired = false,
  currentVersion = '1.0.0',
  requiredVersion = '',
  storeUrl = DEFAULT_STORE_URL,
  onRetry,
  retrying = false,
}) {
  const handleUpdatePress = async () => {
    const targetUrl = storeUrl || DEFAULT_STORE_URL;
    try {
      const supported = await Linking.canOpenURL(targetUrl);
      if (supported) {
        await Linking.openURL(targetUrl);
      } else {
        await Linking.openURL(DEFAULT_STORE_URL);
      }
    } catch (error) {
      console.error('Failed to open store URL:', error);
    }
  };

  if (updateRequired) {
    return (
      <SafeAreaView style={styles.updateContainer}>
        <View style={styles.updateCard}>
          <View style={styles.updateIconCircle}>
            <Ionicons
              name="cloud-download-outline"
              size={44}
              color={PRIMARY_COLOR}
            />
          </View>

          <Text style={styles.updateTitle}>Update Required</Text>
          <Text style={styles.updateMessage}>
            A newer version of the app is required to continue. Please update
            the app to the latest version.
          </Text>

          <View style={styles.versionBox}>
            <View style={styles.versionRow}>
              <Text style={styles.versionLabel}>Installed Version</Text>
              <Text style={styles.versionValueOld}>v{currentVersion}</Text>
            </View>
            <View style={styles.versionDivider} />
            <View style={styles.versionRow}>
              <Text style={styles.versionLabel}>Required Version</Text>
              <Text style={styles.versionValueNew}>v{requiredVersion}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.updateButton}
            onPress={handleUpdatePress}
            activeOpacity={0.85}
          >
            <Ionicons
              name="arrow-up-circle-outline"
              size={22}
              color="#FFFFFF"
            />
            <Text style={styles.updateButtonText}>Update App</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={onRetry}
            disabled={retrying}
            activeOpacity={0.75}
          >
            {retrying ? (
              <ActivityIndicator size="small" color={PRIMARY_COLOR} />
            ) : (
              <Text style={styles.retryButtonText}>Check Again</Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.splashContainer}>
      <View style={styles.splashLogoCircle}>
        <Ionicons name="leaf" size={48} color="#FFFFFF" />
      </View>
      <Text style={styles.splashTitle}>BioNet</Text>
      <Text style={styles.splashSubtitle}>
        Biodiversity Conservation & Monitoring
      </Text>
      <ActivityIndicator
        size="large"
        color={PRIMARY_COLOR}
        style={styles.splashLoader}
      />
      <Text style={styles.splashStatus}>Checking app version...</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  splashLogoCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: PRIMARY_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  splashTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: PRIMARY_COLOR,
    letterSpacing: 0.5,
  },
  splashSubtitle: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 6,
    textAlign: 'center',
  },
  splashLoader: {
    marginTop: 32,
  },
  splashStatus: {
    marginTop: 10,
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  updateContainer: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  updateCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  updateIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  updateTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  updateMessage: {
    fontSize: 14,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  versionBox: {
    width: '100%',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  versionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  versionDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },
  versionLabel: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '600',
  },
  versionValueOld: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
  },
  versionValueNew: {
    fontSize: 13,
    fontWeight: '700',
    color: PRIMARY_COLOR,
  },
  updateButton: {
    width: '100%',
    height: 46,
    borderRadius: 10,
    backgroundColor: PRIMARY_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  retryButton: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  retryButtonText: {
    color: PRIMARY_COLOR,
    fontSize: 13,
    fontWeight: '600',
  },
});