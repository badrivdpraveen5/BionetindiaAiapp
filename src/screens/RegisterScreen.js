import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  Modal,
  FlatList,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';

import styles from '../styles/Register.styles';
import * as Location from 'expo-location';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { register } from '../services/api';

const roleOptions = [
  {
    value: 'Community User',
    label: 'Community Member / Citizen Scientist',
    translationKey: 'register.communityUser',
  },
  {
    value: 'Verified User',
    label: 'Verified User / BMC Member',
    translationKey: 'register.verifiedUser',
  },
  {
    value: 'Researcher',
    label: 'Researcher / Academic',
    translationKey: 'register.researcher',
  },
];

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
  'Other',
];

export default function RegisterScreen() {
  const navigation = useNavigation();
  const { setUser } = useUser();
  const { t, language } = useLanguage();
  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [stateModalVisible, setStateModalVisible] = useState(false);
  const [stateSearch, setStateSearch] = useState('');
  const [customState, setCustomState] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'Community User',
    state: '',
    district: '',
    gramPanchayat: '',
    village: '',
    preferredLanguage: language || 'en',
  });

  useEffect(() => {
    if (language) {
      setFormData((prev) => ({
        ...prev,
        preferredLanguage: language,
      }));
    }
  }, [language]);

  const updateField = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const effectiveState =
    formData.state === 'Other' ? customState.trim() : formData.state.trim();

  const getCurrentLocation = async (silent = false) => {
    try {
      setLocationLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        if (!silent) {
          Alert.alert(
            t('register.permissionDenied') || 'Permission Denied',
            t('register.locationPermissionRequired') ||
              'Location permission is required to auto-fill your State and District.'
          );
        }
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const place = reverseGeocode[0];
        const detectedState = place.region || '';
        const matchedState = INDIAN_STATES_AND_UTS.find(
          (s) => s.toLowerCase() === detectedState.toLowerCase()
        );

        setFormData((prev) => ({
          ...prev,
          district: place.city || place.subregion || prev.district,
          state: matchedState || (detectedState ? 'Other' : prev.state),
        }));

        if (!matchedState && detectedState) {
          setCustomState(detectedState);
        }
      }
    } catch (error) {
      if (!silent) {
        Alert.alert(
          t('register.locationError') || 'Location Error',
          t('register.unableToFetchLocation') ||
            'Unable to fetch location. Please select your State and District manually.'
        );
      }
    } finally {
      setLocationLoading(false);
    }
  };

  useEffect(() => {
    getCurrentLocation(true);
  }, []);

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleRegister = async () => {
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !effectiveState ||
      !formData.district.trim() ||
      !formData.gramPanchayat.trim() ||
      !formData.village.trim()
    ) {
      Alert.alert(
        t('register.validation') || 'Missing Information',
        t('register.fillAllRequiredFields') ||
          'Please fill in all required profile and location fields.'
      );
      return;
    }

    if (!isValidEmail(formData.email.trim())) {
      Alert.alert(
        t('register.validation') || 'Invalid Email',
        t('register.validEmail') || 'Please enter a valid email address.'
      );
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert(
        t('register.validation') || 'Weak Password',
        t('register.passwordMinimum') ||
          'Password must be at least 6 characters long.'
      );
      return;
    }

    if (!agreedToTerms) {
      Alert.alert(
        t('register.validation') || 'Terms Required',
        'Please agree to the Terms of Service & Privacy Policy to continue.'
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        name: formData.name.trim(),
        role: formData.role,
        state: effectiveState,
        district: formData.district.trim(),
        gramPanchayat: formData.gramPanchayat.trim(),
        village: formData.village.trim(),
        preferredLanguage: formData.preferredLanguage,
      };

      const response = await register(payload);

      if (response?.data?.user) {
        await setUser(response.data.user);
      }

      Alert.alert(
        t('register.success') || 'Success',
        t('register.accountCreated') || 'Your account has been created!'
      );

      navigation.navigate('Login');
    } catch (error) {
      Alert.alert(
        t('register.registrationFailed') || 'Registration Failed',
        error.response?.data?.message?.[0] ||
          error.response?.data?.message ||
          t('register.somethingWentWrong') ||
          'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredStates = INDIAN_STATES_AND_UTS.filter((item) =>
    item.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const topInset =
    insets.top || (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0);
  const bottomInset = insets.bottom || 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAF9"
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? topInset : 0}
      >
        {/* TOP NAVIGATION HEADER */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="chevron-back" size={20} color="#1B5E20" />
            <Text style={styles.backText}>{t('common.back') || 'Back'}</Text>
          </TouchableOpacity>

          <Text style={styles.topBarTitle}>
            {t('register.createAccount') || 'Create Account'}
          </Text>

          <View style={styles.topBarSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(36, bottomInset + 24) },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* PROFILE DETAILS */}
          <Text style={styles.sectionHeader}>
            {t('register.profileDetails') || 'Profile Details'}
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.fullName') || 'Full Name'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'name' && styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.fullName') || 'Full Name'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={formData.name}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('name', text)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.email') || 'Email Address'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'email' && styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.email') || 'Email Address'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('email', text)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.phoneNumber') || 'Phone Number'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'phone' && styles.inputContainerFocused,
              ]}
            >
              <View style={styles.phonePrefix}>
                <Text style={styles.prefixText}>+91</Text>
                <View style={styles.prefixDivider} />
              </View>
              <TextInput
                placeholder={t('register.phoneNumber') || 'Phone Number'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                keyboardType="phone-pad"
                maxLength={10}
                value={formData.phone}
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('phone', text)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.password') || 'Password'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'password' && styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.password') || 'Password'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                secureTextEntry={!showPassword}
                value={formData.password}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('password', text)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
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

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.affiliationType') || 'Affiliation Type'}
            </Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={formData.role}
                onValueChange={(itemValue) => updateField('role', itemValue)}
                style={styles.picker}
                dropdownIconColor="#6B7280"
              >
                {roleOptions.map((item) => (
                  <Picker.Item
                    key={item.value}
                    label={t(item.translationKey) || item.label}
                    value={item.value}
                    color="#111827"
                  />
                ))}
              </Picker>
            </View>
          </View>

          {/* LOCATION / PANCHAYAT */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeader}>
              {t('register.locationPanchayat') || 'Location / Panchayat'}
            </Text>

            <TouchableOpacity
              style={styles.detectGpsChip}
              onPress={() => getCurrentLocation(false)}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <ActivityIndicator size="small" color="#1B5E20" />
              ) : (
                <>
                  <Ionicons name="locate-outline" size={14} color="#1B5E20" />
                  <Text style={styles.detectGpsText}>Auto-fill GPS</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.state') || 'State'}
            </Text>
            <TouchableOpacity
              style={styles.selectButton}
              onPress={() => {
                setStateSearch('');
                setStateModalVisible(true);
              }}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.selectButtonText,
                  !formData.state && styles.placeholderText,
                ]}
              >
                {formData.state || t('register.selectState') || 'Select State'}
              </Text>
              <Ionicons name="chevron-down" size={18} color="#6B7280" />
            </TouchableOpacity>

            {formData.state === 'Other' && (
              <View
                style={[
                  styles.inputContainer,
                  { marginTop: 8 },
                  focusedField === 'customState' &&
                    styles.inputContainerFocused,
                ]}
              >
                <TextInput
                  placeholder="Enter State / Union Territory"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  value={customState}
                  onFocus={() => setFocusedField('customState')}
                  onBlur={() => setFocusedField(null)}
                  onChangeText={setCustomState}
                />
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.district') || 'District'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'district' && styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.district') || 'District'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={formData.district}
                onFocus={() => setFocusedField('district')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('district', text)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.gramPanchayat') || 'Gram Panchayat'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'gramPanchayat' &&
                  styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.gramPanchayat') || 'Gram Panchayat'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={formData.gramPanchayat}
                onFocus={() => setFocusedField('gramPanchayat')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('gramPanchayat', text)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              {t('register.village') || 'Village'}
            </Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'village' && styles.inputContainerFocused,
              ]}
            >
              <TextInput
                placeholder={t('register.village') || 'Village'}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={formData.village}
                onFocus={() => setFocusedField('village')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(text) => updateField('village', text)}
              />
            </View>
          </View>

          {/* TERMS CHECKBOX */}
          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAgreedToTerms(!agreedToTerms)}
            activeOpacity={0.8}
          >
            <View
              style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}
            >
              {agreedToTerms && (
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.termsText}>
              I agree to the{' '}
              <Text style={styles.termsLink}>Terms of Service</Text> &{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          {/* PRIMARY REGISTER BUTTON */}
          <TouchableOpacity
            style={[styles.registerButton, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>
                {t('register.register') || 'Register'}
              </Text>
            )}
          </TouchableOpacity>

          {/* LOGIN FOOTER LINK */}
          <View style={styles.bottomContainer}>
            <Text style={styles.bottomText}>
              {t('register.alreadyHaveAccount') || 'Already have an account?'}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginText}>
                {t('register.login') || 'Login'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* STATE PICKER MODAL */}
        <Modal
          visible={stateModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setStateModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalCard,
                { paddingBottom: Math.max(24, bottomInset + 16) },
              ]}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select State / UT</Text>
                <TouchableOpacity onPress={() => setStateModalVisible(false)}>
                  <Ionicons name="close" size={22} color="#374151" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalSearchBox}>
                <Ionicons name="search-outline" size={18} color="#6B7280" />
                <TextInput
                  style={styles.modalSearchInput}
                  placeholder="Search state..."
                  placeholderTextColor="#9CA3AF"
                  value={stateSearch}
                  onChangeText={setStateSearch}
                />
              </View>

              <FlatList
                data={filteredStates}
                keyExtractor={(item) => item}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => {
                  const isSelected = formData.state === item;
                  return (
                    <TouchableOpacity
                      style={[
                        styles.stateOptionRow,
                        isSelected && styles.stateOptionSelected,
                      ]}
                      onPress={() => {
                        updateField('state', item);
                        if (item !== 'Other') {
                          setCustomState('');
                        }
                        setStateModalVisible(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.stateOptionText,
                          isSelected && styles.stateOptionTextSelected,
                        ]}
                      >
                        {item}
                      </Text>
                      {isSelected && (
                        <Ionicons name="checkmark" size={18} color="#1B5E20" />
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}