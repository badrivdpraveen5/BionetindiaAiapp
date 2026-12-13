import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';

import styles from '../styles/Login.styles';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { login } from '../services/api';

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', label: 'India (+91)' },
  { code: '+1', flag: '🇺🇸', label: 'US / Canada (+1)' },
  { code: '+44', flag: '🇬🇧', label: 'UK (+44)' },
  { code: '+971', flag: '🇦🇪', label: 'UAE (+971)' },
  { code: '+61', flag: '🇦🇺', label: 'Australia (+61)' },
  { code: '+65', flag: '🇸🇬', label: 'Singapore (+65)' },
];

export default function LoginScreen() {
  const navigation = useNavigation();
  const { setUser } = useUser();
  const { t } = useLanguage();

  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSelectCountryCode = () => {
    Alert.alert(
      t('login.selectCountryCode') || 'Select Country Code',
      undefined,
      [
        ...COUNTRY_CODES.map((item) => ({
          text: `${item.flag}  ${item.label}`,
          onPress: () => setSelectedCountry(item),
        })),
        {
          text: t('common.cancel') || 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const handleLogin = async () => {
    const cleanedPhone = phoneNumber.trim();
    if (!cleanedPhone || !password) {
      Alert.alert(
        t('common.error') || 'Error',
        t('login.enterPhoneAndPassword') || 'Please enter phone number and password.'
      );
      return;
    }

    setLoading(true);

    try {
      const { user } = await login(cleanedPhone, password, {
        countryCode: selectedCountry.code,
        fullPhoneNumber: `${selectedCountry.code}${cleanedPhone}`,
      });
      await setUser(user);
    } catch (error) {
      Alert.alert(
        t('login.loginFailed') || 'Login Failed',
        t('login.invalidCredentials') || 'Invalid credentials. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    const guestUser = {
      id: 'guest',
      name: 'Guest User',
      phoneNumber: '',
      role: 'community',
      isGuest: true,
    };

    await setUser(guestUser);
  };

  const handleForgotPassword = () => {
    Alert.alert(
      t('login.forgotPassword') || 'Forgot Password',
      t('login.forgotPasswordInfo') ||
        'Please contact your local Biodiversity Management Committee (BMC) or support@bionetindia.org to reset your password.'
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAF9" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainWrapper}>
          {/* HEADER / BRANDING */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="leaf" size={44} color="#1B5E20" />
            </View>

            <Text style={styles.title}>
              {t('common.appName') || 'Bio-net India'}
            </Text>
            <Text style={styles.subtitle}>
              {t('common.subtitle') || "People's Biodiversity Register"}
            </Text>
          </View>

          {/* LOGIN FORM */}
          <View style={styles.form}>
            {/* PHONE NUMBER */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                {t('login.phoneNumber') || 'Phone Number'}
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  focusedField === 'phone' && styles.inputContainerFocused,
                ]}
              >
                <TouchableOpacity
                  style={styles.countryPrefix}
                  onPress={handleSelectCountryCode}
                  activeOpacity={0.7}
                >
                  <Text style={styles.flagEmoji}>{selectedCountry.flag}</Text>
                  <Text style={styles.prefixText}>{selectedCountry.code}</Text>
                  <Ionicons
                    name="chevron-down"
                    size={14}
                    color="#6B7280"
                    style={styles.chevronIcon}
                  />
                  <View style={styles.prefixDivider} />
                </TouchableOpacity>

                <TextInput
                  style={styles.input}
                  placeholder={t('login.phoneNumber') || 'Phone Number'}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  keyboardType="phone-pad"
                  maxLength={15}
                  autoCapitalize="none"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* PASSWORD */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                {t('login.password') || 'Password'}
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  focusedField === 'password' && styles.inputContainerFocused,
                ]}
              >
                <TextInput
                  style={styles.input}
                  placeholder={t('login.password') || 'Password'}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  secureTextEntry={!showPassword}
                  placeholderTextColor="#9CA3AF"
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* FORGOT PASSWORD */}
            <TouchableOpacity
              style={styles.forgotPassword}
              onPress={handleForgotPassword}
            >
              <Text style={styles.forgotPasswordText}>
                {t('login.forgotPassword') || 'Forgot password?'}
              </Text>
            </TouchableOpacity>

            {/* PRIMARY LOGIN BUTTON */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>
                  {t('common.login') || 'Login'}
                </Text>
              )}
            </TouchableOpacity>

            {/* SECONDARY GUEST BUTTON */}
            <TouchableOpacity
              style={styles.guestButton}
              onPress={handleGuestLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.guestButtonText}>
                {t('login.continueAsGuest') || 'Continue as Guest'}
              </Text>
            </TouchableOpacity>

            <Text style={styles.guestHelperText}>
              {t('login.guestHint') || 'Browse & explore species locally'}
            </Text>

            {/* REGISTER LINK */}
            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>
                {t('login.noAccount') || "Don't have an account?"}
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('RegisterScreen')}
              >
                <Text style={styles.registerLink}>
                  {t('common.register') || 'Register'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* COMPACT FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t('common.poweredBy')} • {t('common.tcsSupport')}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}