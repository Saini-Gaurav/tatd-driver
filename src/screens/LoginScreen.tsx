import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { COLORS, FONTS } from '../constants';
import { useAppDispatch, useStrings, useAuth } from '../hooks';
import { loginDriver, clearError } from '../store/slices/authSlice';
import { validateMobile, formatMobile } from '../utils/validation';
import type { RootStackParamList } from '../types';

type LoginNavProp = StackNavigationProp<RootStackParamList, 'Login'>;

const { width, height } = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginNavProp>();
  const dispatch = useAppDispatch();
  const strings = useStrings();
  const { loading, error } = useAuth();

  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState<string | null>(null);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.7)).current;
  const cardSlideAnim = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(logoScaleAnim, { toValue: 1, speed: 10, bounciness: 8, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, delay: 200, useNativeDriver: true }),
      Animated.timing(cardSlideAnim, { toValue: 0, duration: 500, delay: 350, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error, [
        { text: strings.common.ok, onPress: () => dispatch(clearError()) },
      ]);
    }
  }, [error]);

  const handleMobileChange = (text: string) => {
    const formatted = formatMobile(text);
    setMobile(formatted);
    if (mobileError) setMobileError(null);
  };

  const handleSubmit = async () => {
    const validationError = validateMobile(mobile);
    if (validationError === 'empty') {
      setMobileError(strings.login.errors.emptyMobile);
      return;
    }
    if (validationError === 'invalid') {
      setMobileError(strings.login.errors.invalidMobile);
      return;
    }

    const result = await dispatch(loginDriver(mobile));
    if (loginDriver.fulfilled.match(result)) {
      navigation.navigate('OTPVerification', { mobile });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />

      {/* Background */}
      <View style={styles.background}>
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />
        <View style={styles.bgCircle3} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo / Header */}
        <Animated.View
          style={[
            styles.headerSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: logoScaleAnim }],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Ionicons name="car-sport" size={42} color={COLORS.white} />
          </View>
          <Text style={styles.appName}>{strings.appName}</Text>
          <Text style={styles.appTagline}>Trusted Driver Platform</Text>
        </Animated.View>

        {/* Card */}
        <Animated.View
          style={[
            styles.card,
            {
              opacity: fadeAnim,
              transform: [{ translateY: cardSlideAnim }],
            },
          ]}
        >
          <Text style={styles.cardTitle}>{strings.login.title}</Text>
          <Text style={styles.cardSubtitle}>{strings.login.subtitle}</Text>

          <View style={styles.formSection}>
            <CustomInput
              label={strings.login.mobileLabel}
              icon="call-outline"
              placeholder={strings.login.mobilePlaceholder}
              value={mobile}
              onChangeText={handleMobileChange}
              keyboardType="phone-pad"
              maxLength={10}
              error={mobileError}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <CustomButton
            title={strings.login.submitButton}
            onPress={handleSubmit}
            loading={loading}
            loadingText={strings.login.loading}
            style={styles.submitButton}
          />

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>secure login</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.securityRow}>
            <Ionicons name="shield-checkmark-outline" size={15} color={COLORS.success} />
            <Text style={styles.securityText}>Your data is protected with 256-bit encryption</Text>
          </View>
        </Animated.View>

        {/* Footer */}
        <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
          <Text style={styles.footerText}>v1.0.0 • TATD Platform</Text>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primary,
    overflow: 'hidden',
  },
  bgCircle1: {
    position: 'absolute',
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: width * 0.6,
    backgroundColor: COLORS.primaryLight,
    top: -width * 0.5,
    right: -width * 0.3,
    opacity: 0.35,
  },
  bgCircle2: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: COLORS.accent,
    bottom: height * 0.15,
    left: -width * 0.3,
    opacity: 0.08,
  },
  bgCircle3: {
    position: 'absolute',
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    backgroundColor: COLORS.primaryDark,
    bottom: -width * 0.1,
    right: -width * 0.1,
    opacity: 0.4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logoContainer: {
    width: 86,
    height: 86,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  appName: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.extrabold,
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  appTagline: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 4,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 32,
    elevation: 20,
  },
  cardTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textLight,
    marginBottom: 28,
    lineHeight: 22,
  },
  formSection: {
    marginBottom: 8,
  },
  submitButton: {
    marginTop: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.lightGray,
  },
  dividerText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.mediumGray,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: 10,
  },
  securityText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.darkGray,
    flex: 1,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: FONTS.sizes.xs,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 0.5,
  },
});

export default LoginScreen;
