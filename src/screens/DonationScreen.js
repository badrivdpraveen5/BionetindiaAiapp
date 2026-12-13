import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Linking,
  Image,
  StatusBar,
  Platform,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import styles from '../styles/Donation.styles';

let SafeAreaView = RNSafeAreaView;
let useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
try {
  const safeArea = require('react-native-safe-area-context');
  if (safeArea?.SafeAreaView) SafeAreaView = safeArea.SafeAreaView;
  if (safeArea?.useSafeAreaInsets) useSafeAreaInsets = safeArea.useSafeAreaInsets;
} catch (_) {
  // Fallback to react-native SafeAreaView if not installed
}

const DonationScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const donationDetails = {
    payeeName: 'SUSTAINABLE ALTERNATIVES FOR RURAL ACCORD',
    upiId: '86946424000911@cnrb',
    merchantCode: '0825',
    bankName: 'Canara Bank',
    accountNumber: 'To be added',
    ifscCode: 'To be added',
    branch: 'To be added',
  };

  const quickAmounts = [100, 250, 500, 1000];

  const [amount, setAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState('');

  const selectAmount = (value) => {
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmount = (text) => {
    const cleanedValue = text.replace(/[^0-9]/g, '');
    setCustomAmount(cleanedValue);

    if (cleanedValue) {
      setAmount(Number(cleanedValue));
    } else {
      setAmount(0);
    }
  };

  const copyText = async (text, label = 'Text') => {
    if (!text || text === 'To be added') {
      Alert.alert('Not Available', `${label} has not been added yet.`);
      return;
    }

    await Clipboard.setStringAsync(text);
    Alert.alert('Copied', `${label} copied to clipboard.`);
  };

  const copyUPI = () => {
    copyText(donationDetails.upiId, 'UPI ID');
  };

  const payViaUPI = async () => {
    if (!amount || amount <= 0) {
      Alert.alert(
        'Invalid Amount',
        'Please select or enter a valid donation amount.'
      );
      return;
    }

    const upiUrl =
      `upi://pay?pa=${encodeURIComponent(donationDetails.upiId)}` +
      `&pn=${encodeURIComponent(donationDetails.payeeName)}` +
      `&mc=${encodeURIComponent(donationDetails.merchantCode)}` +
      `&cu=INR` +
      `&am=${Number(amount).toFixed(2)}`;

    try {
      const supported = await Linking.canOpenURL(upiUrl);

      if (supported) {
        await Linking.openURL(upiUrl);
      } else {
        Alert.alert(
          'UPI App Not Found',
          `Please make the payment manually using this UPI ID:\n\n${donationDetails.upiId}`,
          [
            { text: 'Copy UPI ID', onPress: copyUPI },
            { text: 'OK' },
          ]
        );
      }
    } catch (error) {
      Alert.alert(
        'Unable to Open UPI',
        `Please use the UPI ID manually:\n\n${donationDetails.upiId}`,
        [
          { text: 'Copy UPI ID', onPress: copyUPI },
          { text: 'OK' },
        ]
      );
    }
  };

  const bottomInset = insets.bottom || 0;
  const formattedAmount = Number(amount || 0).toLocaleString('en-IN');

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

        <Text style={styles.topBarTitle}>Donate & Support</Text>

        <View style={styles.topBarSpacer} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: Math.max(32, bottomInset + 24) },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HERO BANNER */}
        <View style={styles.topSection}>
          <View style={styles.topIconCircle}>
            <Ionicons name="heart" size={24} color="#1B5E20" />
          </View>

          <View style={styles.topTextContainer}>
            <Text style={styles.topTitle}>Support Bio-net India</Text>
            <Text style={styles.topSubtitle}>
              Your contribution helps support community biodiversity
              documentation and conservation.
            </Text>
          </View>
        </View>

        {/* UPI DONATION CARD */}
        <Text style={styles.sectionHeading}>Donate via UPI</Text>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Select donation amount</Text>

          <View style={styles.amountGrid}>
            {quickAmounts.map((value) => {
              const isSelected = amount === value && customAmount === '';
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.amountButton,
                    isSelected && styles.amountButtonSelected,
                  ]}
                  onPress={() => selectAmount(value)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.amountButtonText,
                      isSelected && styles.amountButtonTextSelected,
                    ]}
                  >
                    ₹{value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* CUSTOM AMOUNT */}
          <View style={styles.customAmountContainer}>
            <Text style={styles.rupeeSymbol}>₹</Text>
            <TextInput
              style={styles.customAmountInput}
              value={customAmount}
              onChangeText={handleCustomAmount}
              placeholder="Enter custom amount"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              maxLength={8}
            />
          </View>

          {/* SELECTED AMOUNT SUMMARY */}
          <View style={styles.selectedAmountBox}>
            <View>
              <Text style={styles.selectedAmountLabel}>You are donating</Text>
              <Text style={styles.selectedAmount}>₹{formattedAmount}</Text>
            </View>

            <View style={styles.checkCircle}>
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            </View>
          </View>

          {/* PAYEE */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payee</Text>
            <Text style={styles.payeeText}>{donationDetails.payeeName}</Text>
          </View>

          {/* UPI ID */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>UPI ID</Text>
            <View style={styles.upiRow}>
              <Text style={styles.upiText} numberOfLines={1}>
                {donationDetails.upiId}
              </Text>
              <TouchableOpacity
                style={styles.copyButton}
                onPress={copyUPI}
                activeOpacity={0.75}
              >
                <Ionicons name="copy-outline" size={17} color="#1B5E20" />
              </TouchableOpacity>
            </View>
          </View>

          {/* PAY BUTTON */}
          <TouchableOpacity
            style={styles.payButton}
            onPress={payViaUPI}
            activeOpacity={0.85}
          >
            <Ionicons
              name="flash"
              size={18}
              color="#FFFFFF"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.payButtonText}>
              Pay ₹{formattedAmount} via UPI
            </Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color="#FFFFFF"
              style={{ marginLeft: 8 }}
            />
          </TouchableOpacity>

          <Text style={styles.paymentNote}>
            Amount will be pre-filled in your UPI app.
          </Text>
        </View>

        {/* SCAN & PAY QR CARD */}
        <Text style={styles.sectionHeading}>Scan & Pay</Text>

        <View style={styles.card}>
          <View style={styles.qrContainer}>
            <Image
              source={require('../../assets/donation.jpg')}
              style={styles.qrImage}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.scanText}>
            Scan using any UPI app (GPay, PhonePe, Paytm, BHIM)
          </Text>
        </View>

        {/* BANK TRANSFER CARD */}
        <Text style={styles.sectionHeading}>Bank Transfer</Text>

        <View style={styles.card}>
          <View style={styles.bankRow}>
            <Text style={styles.bankLabel}>Bank Name</Text>
            <Text style={styles.bankValue}>{donationDetails.bankName}</Text>
          </View>

          <View style={styles.bankRow}>
            <Text style={styles.bankLabel}>Account Number</Text>
            <View style={styles.bankValueContainer}>
              <Text style={styles.bankValue} numberOfLines={1}>
                {donationDetails.accountNumber}
              </Text>
              <TouchableOpacity
                style={styles.bankCopyButton}
                onPress={() =>
                  copyText(donationDetails.accountNumber, 'Account Number')
                }
                activeOpacity={0.75}
              >
                <Text style={styles.bankCopyText}>Copy</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.bankRow}>
            <Text style={styles.bankLabel}>IFSC Code</Text>
            <View style={styles.bankValueContainer}>
              <Text style={styles.bankValue} numberOfLines={1}>
                {donationDetails.ifscCode}
              </Text>
              <TouchableOpacity
                style={styles.bankCopyButton}
                onPress={() => copyText(donationDetails.ifscCode, 'IFSC Code')}
                activeOpacity={0.75}
              >
                <Text style={styles.bankCopyText}>Copy</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.bankRow, styles.lastBankRow]}>
            <Text style={styles.bankLabel}>Branch</Text>
            <Text style={styles.bankValue}>{donationDetails.branch}</Text>
          </View>
        </View>

        {/* THANK YOU NOTICE */}
        <View style={styles.noticeBox}>
          <Text style={styles.noticeTitle}>Thank you for your support</Text>
          <Text style={styles.noticeText}>
            Every contribution helps Bio-net India document, preserve, and
            promote India&apos;s rich biodiversity.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DonationScreen;