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
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },

  // Intro Banner
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  heroText: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#6B7280',
  },

  // Action Cards
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  actionSubtext: {
    fontSize: 11.5,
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
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  lastBlock: {
    borderBottomWidth: 0,
  },

  // How to Use Steps
  stepBlock: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#E8F3EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepNumberText: {
    color: '#1B5E20',
    fontSize: 12,
    fontWeight: '700',
  },
  stepTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 8,
  },
  stepDetailText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B7280',
    marginTop: 8,
    paddingLeft: 32,
  },

  // Common Problems
  issueBlock: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 12,
  },
  issueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  issueLeadingIcon: {
    marginRight: 10,
  },
  issueTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 8,
  },
  issueDetailText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B7280',
    marginTop: 8,
    paddingLeft: 28,
  },

  // Info & Support Banner
  infoCardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
    paddingTop: 14,
    marginBottom: 6,
  },
  bodyText: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#4B5563',
    paddingBottom: 14,
  },
  supportBanner: {
    backgroundColor: '#1B5E20',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  supportIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  supportTextWrap: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  supportSubtext: {
    fontSize: 12.5,
    color: '#DCFCE7',
    marginTop: 2,
  },
});

export default styles;