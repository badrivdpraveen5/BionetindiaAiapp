import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAF9',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: '#F8FAF9',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 72,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1B5E20',
    marginLeft: 2,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  topBarSpacer: {
    minWidth: 72,
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FAF9',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },

  // Hero Card
  topSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  topIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  topTextContainer: {
    flex: 1,
  },
  topTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 3,
  },
  topSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: '#6B7280',
  },

  // Section Headings & Cards
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    marginLeft: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },

  // Quick Amount Grid
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  amountButton: {
    width: '48.2%',
    height: 46,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  amountButtonSelected: {
    backgroundColor: '#E8F3EB',
    borderColor: '#1B5E20',
    borderWidth: 1.5,
  },
  amountButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  amountButtonTextSelected: {
    color: '#1B5E20',
    fontWeight: '700',
  },

  // Custom Amount Input
  customAmountContainer: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 14,
  },
  rupeeSymbol: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginRight: 8,
  },
  customAmountInput: {
    flex: 1,
    height: '100%',
    fontSize: 14.5,
    color: '#111827',
  },

  // Selected Amount Summary
  selectedAmountBox: {
    backgroundColor: '#F4F9F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCECE1',
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  selectedAmountLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  selectedAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B5E20',
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1B5E20',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Payee & UPI
  detailRow: {
    marginBottom: 14,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '600',
  },
  payeeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 20,
  },
  upiRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upiText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  copyButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  // Primary Pay Button
  payButton: {
    height: 50,
    backgroundColor: '#1B5E20',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  paymentNote: {
    textAlign: 'center',
    fontSize: 11.5,
    color: '#6B7280',
    marginTop: 10,
  },

  // QR Scan Card
  qrContainer: {
    width: '100%',
    height: 270,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAF9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
  },
  qrImage: {
    width: 240,
    height: 240,
  },
  scanText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 12.5,
    marginTop: 10,
  },

  // Bank Transfer Rows
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 11,
  },
  lastBankRow: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  bankLabel: {
    fontSize: 13,
    color: '#6B7280',
    flex: 0.9,
  },
  bankValueContainer: {
    flex: 1.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bankValue: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  bankCopyButton: {
    backgroundColor: '#E8F3EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginLeft: 8,
  },
  bankCopyText: {
    color: '#1B5E20',
    fontSize: 11.5,
    fontWeight: '700',
  },

  // Thank You Banner
  noticeBox: {
    backgroundColor: '#E8F3EB',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D5E8DA',
    padding: 16,
  },
  noticeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 4,
  },
  noticeText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#374151',
  },
});

export default styles;