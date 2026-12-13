import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';

import styles from '../styles/Home.styles';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { getStats } from '../services/api';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

export default function HomeScreen() {
  const navigation = useNavigation();
  const { t } = useLanguage();
  const { user, logout } = useUser();
  const insets = useSafeAreaInsets();

  const [stats, setStats] = useState({
    totalEntries: 0,
    myEntries: 0,
    approved: 0,
    pending: 0,
  });

  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const data = await getStats(user?.id);
      setStats({
        totalEntries: data?.totalEntries || 0,
        myEntries: data?.myEntries || 0,
        approved: data?.approved || 0,
        pending: data?.pending || 0,
      });
    } catch (error) {
      console.log(
        'LOAD STATS ERROR =>',
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    loadStats();
  }, [user?.id]);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [user?.id])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const handleGuestLoginPress = async () => {
    await logout();
  };

  const isGuest = !user || user?.id === 'guest';
  const displayName = user?.name || t('common.guestUser') || 'Guest User';
  const roleLabel = isGuest
    ? 'Guest Mode • Local Sync'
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

      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(24, bottomInset + 16) },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#1B5E20']}
            tintColor="#1B5E20"
          />
        }
      >
        {/* TOP BRAND & WELCOME CARD */}
        <View style={styles.headerCard}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBadge}>
              <Ionicons name="leaf" size={24} color="#1B5E20" />
            </View>

            <View style={styles.headerTextContainer}>
              <Text style={styles.appTitle}>
                {t('common.appName') || 'Bio-net India'}
              </Text>
              <Text style={styles.welcomeSubtitle}>
                {t('home.welcome') || 'Welcome'}, {displayName}!
              </Text>
            </View>

            {isGuest && (
              <TouchableOpacity
                style={styles.signInPill}
                onPress={handleGuestLoginPress}
                activeOpacity={0.8}
              >
                <Text style={styles.signInPillText}>
                  {t('common.login') || 'Login'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.rolePill}>
            <Ionicons
              name={isGuest ? 'person-outline' : 'shield-checkmark-outline'}
              size={13}
              color="#1B5E20"
            />
            <Text style={styles.rolePillText} numberOfLines={1}>
              {roleLabel}
            </Text>
          </View>
        </View>

        {/* 2x2 STATS GRID */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statCardHeader}>
              <Text style={styles.statLabel} numberOfLines={1}>
                {t('home.totalEntries') || 'Total Entries'}
              </Text>
              <View style={[styles.statIconWrap, { backgroundColor: '#E8F3EB' }]}>
                <Ionicons name="layers-outline" size={16} color="#1B5E20" />
              </View>
            </View>
            <Text style={[styles.statNumber, { color: '#1B5E20' }]}>
              {stats.totalEntries}
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statCardHeader}>
              <Text style={styles.statLabel} numberOfLines={1}>
                {t('home.myEntries') || 'My Entries'}
              </Text>
              <View style={[styles.statIconWrap, { backgroundColor: '#E8F3EB' }]}>
                <Ionicons name="person-outline" size={16} color="#1B5E20" />
              </View>
            </View>
            <Text style={[styles.statNumber, { color: '#1B5E20' }]}>
              {stats.myEntries}
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statCardHeader}>
              <Text style={styles.statLabel} numberOfLines={1}>
                {t('home.approved') || 'Approved'}
              </Text>
              <View style={[styles.statIconWrap, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={16}
                  color="#15803D"
                />
              </View>
            </View>
            <Text style={[styles.statNumber, { color: '#15803D' }]}>
              {stats.approved}
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statCardHeader}>
              <Text style={styles.statLabel} numberOfLines={1}>
                {t('home.pending') || 'Pending'}
              </Text>
              <View style={[styles.statIconWrap, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="time-outline" size={16} color="#D97706" />
              </View>
            </View>
            <Text style={[styles.statNumber, { color: '#D97706' }]}>
              {stats.pending}
            </Text>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('home.quickActions') || 'Quick Actions'}
          </Text>

          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={[styles.actionCard, styles.actionCardGreen]}
              onPress={() => navigation.navigate('Add')}
              activeOpacity={0.8}
            >
              <View style={styles.actionIconCircleGreen}>
                <Ionicons name="camera-outline" size={24} color="#1B5E20" />
              </View>
              <Text style={styles.actionText} numberOfLines={2}>
                {t('home.addEntry') || 'Add Entry'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, styles.actionCardBlue]}
              onPress={() => navigation.navigate('Map')}
              activeOpacity={0.8}
            >
              <View style={styles.actionIconCircleBlue}>
                <Ionicons name="map-outline" size={24} color="#1D4ED8" />
              </View>
              <Text style={styles.actionText} numberOfLines={2}>
                {t('home.viewMap') || 'View Map'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, styles.actionCardAmber]}
              onPress={() => navigation.navigate('TraditionalKnowledge')}
              activeOpacity={0.8}
            >
              <View style={styles.actionIconCircleAmber}>
                <Ionicons name="book-outline" size={24} color="#B45309" />
              </View>
              <Text style={styles.actionText} numberOfLines={2}>
                {t('home.traditionalKnowledge') || 'Traditional Knowledge'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, styles.actionCardEmerald]}
              onPress={() => navigation.navigate('AgroBiodiversity')}
              activeOpacity={0.8}
            >
              <View style={styles.actionIconCircleEmerald}>
                <Ionicons name="leaf-outline" size={24} color="#047857" />
              </View>
              <Text style={styles.actionText} numberOfLines={2}>
                {t('home.agroBiodiversity') || 'Agro Biodiversity'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}