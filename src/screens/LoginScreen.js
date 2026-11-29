
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import {
  GoogleSignin,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';

// API endpoints
const LOGIN_API =
  'https://bionetindia.org/api/auth/login';

const GOOGLE_LOGIN_API =
  'https://ei4529642e.execute-api.ap-south-1.amazonaws.com/prod/api/auth/google';

// Replace with your Google Cloud WEB client ID
const GOOGLE_WEB_CLIENT_ID =
  '955006821337-vc1qjupr2882utl1180q0n43h9b26k00.apps.googleusercontent.com';

// Configure Google Sign-In once when this module loads
GoogleSignin.configure({
  webClientId: GOOGLE_WEB_CLIENT_ID,
  offlineAccess: false,
});

export default function LoginScreen({ onLoginSuccess }) {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Save session returned by your backend
  const saveSession = async (response) => {
    // Adjust these paths if your API response uses a different structure.
    const result = response?.data?.data ?? response?.data;
    const token = result?.token;
    const user = result?.user;

    if (!token) {
      throw new Error('Login succeeded, but the API did not return a token.');
    }

    await SecureStore.setItemAsync('bionet_session_token', token);

    if (user) {
      await SecureStore.setItemAsync(
        'bionet_user',
        JSON.stringify(user)
      );
    }

    onLoginSuccess?.({ token, user });
  };

  // Normal email/mobile login
  const handleLogin = async () => {
    if (!emailOrPhone.trim() || !password) {
      setError('Please enter your email/mobile and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await axios.post(LOGIN_API, {
        emailOrPhone: emailOrPhone.trim(),
        password,
      });

      await saveSession(response);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to login. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const signInResult = await GoogleSignin.signIn();

      if (signInResult.type !== 'success') {
        return;
      }

      const googleIdToken = signInResult.data?.idToken;

      if (!googleIdToken) {
        throw new Error('Google ID token was not received.');
      }

      // Send Google ID token to your backend.
      const response = await axios.post(GOOGLE_LOGIN_API, {
        credential: googleIdToken,
      });

      await saveSession(response);
    } catch (err) {
      if (
        isErrorWithCode(err) &&
        err.code === statusCodes.SIGN_IN_CANCELLED
      ) {
        return;
      }

      console.error('Google Login Error:', err);

      setError(
        err.response?.data?.message ||
        err.message ||
        'Google login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Text style={styles.logo}>🌿</Text>
            </View>

            <Text style={styles.appName}>BIO-NET INDIA</Text>
            <Text style={styles.tagline}>
              Connecting People with Biodiversity
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.welcome}>Welcome Back!</Text>
            <Text style={styles.subtitle}>
              Login to continue your biodiversity journey.
            </Text>

            <Text style={styles.label}>Email or Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter email or mobile number"
              placeholderTextColor="#94A3B8"
              value={emailOrPhone}
              onChangeText={setEmailOrPhone}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!loading}
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                editable={!loading}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                <Text style={styles.showPassword}>
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </TouchableOpacity>
            </View>

            {!!error && (
              <Text style={styles.errorText}>{error}</Text>
            )}

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
              ]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>LOGIN</Text>
              )}
            </TouchableOpacity>

            <View style={styles.separator}>
              <View style={styles.separatorLine} />
              <Text style={styles.orText}>OR CONTINUE WITH</Text>
              <View style={styles.separatorLine} />
            </View>

            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleButtonText}>
                Continue with Google
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerTitle}>
              SARA Centre
            </Text>
            <Text style={styles.footerText}>
              Tata ProEngage Volunteers Program (2025)
            </Text>
            <Text style={styles.footerCopyright}>
              © Bio-Net India
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 25,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logo: {
    fontSize: 39,
  },
  appName: {
    fontSize: 25,
    fontWeight: '800',
    color: '#065F46',
    letterSpacing: 1.5,
  },
  tagline: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    elevation: 5,
    shadowColor: '#064E3B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
  },
  welcome: {
    fontSize: 25,
    fontWeight: '800',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 7,
    marginBottom: 24,
  },
  label: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 51,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#1F2937',
    marginBottom: 18,
    backgroundColor: '#FFFFFF',
  },
  passwordContainer: {
    height: 51,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
  },
  showPassword: {
    color: '#059669',
    fontWeight: '700',
    fontSize: 13,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 12,
  },
  loginButton: {
    height: 52,
    backgroundColor: '#059669',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  disabledButton: {
    opacity: 0.65,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 23,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  orText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
    marginHorizontal: 10,
  },
  googleButton: {
    height: 51,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4285F4',
    marginRight: 12,
  },
  googleButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#065F46',
  },
  footerText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },
  footerCopyright: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 8,
  },
});
