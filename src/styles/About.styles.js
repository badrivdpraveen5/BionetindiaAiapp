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

  // Hero Brand Block
  heroCard: {
    backgroundColor: '#E8F3EB',
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#D5E8DA',
  },
  heroBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  heroTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.2,
  },
  heroSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 2,
  },

  // Overview Text
  overviewText: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#374151',
    marginBottom: 16,
    paddingHorizontal: 2,
  },

  // Vision & Mission Side-by-Side
  visionMissionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  halfCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  smallIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  halfCardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  halfCardBody: {
    fontSize: 12.5,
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
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },

  // How Bio-net Works Steps
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  stepNumberCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  stepNumberText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1B5E20',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  stepDescription: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#6B7280',
  },

  // Capabilities Grid
  capabilityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  capabilityItem: {
    width: '48%',
    backgroundColor: '#F8FAF9',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
  },
  capabilityIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  capabilityText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 17,
  },

  // Credits & Governance
  creditsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  creditsLine: {
    fontSize: 12.5,
    lineHeight: 19,
    color: '#4B5563',
    marginBottom: 6,
  },
  versionCaption: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginTop: 4,
  },
});

export default styles;