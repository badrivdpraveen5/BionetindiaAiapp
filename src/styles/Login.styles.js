
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingVertical: 25,
    justifyContent: 'center',
  },

  // HEADER

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logoContainer: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#065F46',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },

  // FORM

  form: {
    width: '100%',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    height: 55,
    marginBottom: 15,
    paddingHorizontal: 15,
  },

  inputIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },

  eyeIcon: {
    padding: 5,
  },

  // LOGIN BUTTON

  loginButton: {
    backgroundColor: '#059669',
    height: 53,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
    elevation: 2,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  // DIVIDER

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 22,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  dividerText: {
    marginHorizontal: 15,
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },

  // GOOGLE BUTTON

  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 53,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DADCE0',
    borderRadius: 12,
    gap: 12,
    marginBottom: 15,
    elevation: 1,
  },

  googleButtonText: {
    color: '#3C4043',
    fontSize: 15,
    fontWeight: '600',
  },

  // GUEST BUTTON

  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 53,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    gap: 10,
  },

  guestButtonText: {
    color: '#047857',
    fontSize: 15,
    fontWeight: '600',
  },

  // REGISTER

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    gap: 5,
  },

  registerText: {
    fontSize: 14,
    color: '#64748B',
  },

  registerLink: {
    fontSize: 14,
    color: '#059669',
    fontWeight: 'bold',
  },

  // FOOTER

  footer: {
    alignItems: 'center',
    marginTop: 35,
  },

  footerText: {
    fontSize: 12,
    color: '#94A3B8',
  },

  footerSubtext: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 4,
  },

});

export default styles;
