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
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import CustomButton from '../components/CustomButton';
import OTPInput from '../components/OTPInput';
import { COLORS, FONTS } from '../constants';
import { useAppDispatch, useStrings, useAuth } from '../hooks';
import { verifyOtp, clearError, loginDriver } from '../store/slices/authSlice';
import type { RootStackParamList } from '../types';

type OTPNavProp = StackNavigationProp<RootStackParamList, 'OTPVerification'>;
type OTPRouteProp = RouteProp<RootStackParamList, 'OTPVerification'>;

const { width } = Dimensions.get('window');
const RESEND_TIMEOUT = 30;

const OTPVerificationScreen: React.FC = () => {
  const navigation = useNavigation<OTPNavProp>();
  const route = useRoute<OTPRouteProp>();
  const dispatch = useAppDispatch();
  const strings = useStrings();
  const { loading, error } = useAuth();

  const { mobile } = route.params;

  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const cardAnim = useRef(new Animated.Value(50)).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      Animated.timing(cardAnim, { toValue: 0, duration: 450, delay: 120, useNativeDriver: true }),
    ]).start();

    startResendTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (error) {
      setOtpError(error);
      dispatch(clearError());
    }
  }, [error]);

  // Auto-submit when 4 digits entered
  useEffect(() => {
    const cleanOtp = otp.replace(/\s/g, '');
    if (cleanOtp.length === 4) {
      handleSubmit(cleanOtp);
    }
  }, [otp]);

  const startResendTimer = () => {
    setResendTimer(RESEND_TIMEOUT);
    setCanResend(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (otpError) setOtpError(null);
  };

  const handleSubmit = async (otpValue?: string) => {
    const finalOtp = (otpValue || otp).replace(/\s/g, '');

    if (finalOtp.length !== 4) {
      setOtpError('Please enter all 4 digits');
      return;
    }
    if (!/^\d{4}$/.test(finalOtp)) {
      setOtpError('Please enter a valid 4-digit OTP');
      return;
    }

    const result = await dispatch(verifyOtp({ mobile, otp: finalOtp }));
    if (verifyOtp.fulfilled.match(result)) {
      navigation.navigate('Dashboard', { mobile });
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    setOtp('');
    setOtpError(null);
    try {
      await dispatch(loginDriver(mobile));
      startResendTimer();
    } finally {
      setResendLoading(false);
    }
  };

  const cleanOtp = otp.replace(/\s/g, '');

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />

      <View style={styles.background}>
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <Animated.View
          style={[
            styles.backRow,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Header */}
        <Animated.View
          style={[
            styles.headerSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.iconCircle}>
            <Ionicons name="shield-checkmark" size={38} color={COLORS.white} />
          </View>
          <Text style={styles.headerTitle}>Verify OTP</Text>
          <Text style={styles.headerSubtitle}>
            We sent a 4-digit OTP to
          </Text>
          <View style={styles.mobileRow}>
            <Ionicons name="call-outline" size={15} color={COLORS.accent} />
            <Text style={styles.mobileText}>+91 {mobile}</Text>
          </View>
        </Animated.View>

        {/* Card */}
        <Animated.View
          style={[
            styles.card,
            { opacity: fadeAnim, transform: [{ translateY: cardAnim }] },
          ]}
        >
          <Text style={styles.otpLabel}>Enter OTP</Text>
          <Text style={styles.otpSubLabel}>
            Type the 4-digit code below
          </Text>

          <View style={styles.otpContainer}>
            <OTPInput
              length={4}
              value={otp}
              onChange={handleOtpChange}
              error={otpError}
              autoFocus
            />
          </View>

          <CustomButton
            title="Verify OTP"
            onPress={() => handleSubmit()}
            loading={loading}
            loadingText="Verifying..."
            disabled={cleanOtp.length !== 4}
            style={styles.submitButton}
          />

          {/* Resend section */}
          <View style={styles.resendSection}>
            {canResend ? (
              <TouchableOpacity
                onPress={handleResend}
                disabled={resendLoading}
                style={styles.resendButton}
                activeOpacity={0.7}
              >
                <Ionicons name="refresh-outline" size={16} color={COLORS.primary} />
                <Text style={styles.resendActiveText}>
                  {resendLoading ? 'Sending...' : 'Resend OTP'}
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.timerRow}>
                <Ionicons name="time-outline" size={15} color={COLORS.mediumGray} />
                <Text style={styles.timerText}>
                  Resend OTP in{' '}
                  <Text style={styles.timerCount}>{resendTimer}s</Text>
                </Text>
              </View>
            )}
          </View>

          {/* Info */}
          <View style={styles.infoRow}>
            <Ionicons
              name="information-circle-outline"
              size={14}
              color={COLORS.textLight}
            />
            <Text style={styles.infoText}>
              OTP is valid for 10 minutes. Do not share it with anyone.
            </Text>
          </View>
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
    width: width * 1.1,
    height: width * 1.1,
    borderRadius: width * 0.55,
    backgroundColor: COLORS.primaryLight,
    top: -width * 0.4,
    left: -width * 0.2,
    opacity: 0.3,
  },
  bgCircle2: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: COLORS.accent,
    bottom: -width * 0.1,
    right: -width * 0.15,
    opacity: 0.07,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  backRow: {
    marginBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  backText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.white,
    fontWeight: FONTS.weights.medium,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.md,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 6,
  },
  mobileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  mobileText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 32,
    elevation: 20,
  },
  otpLabel: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  otpSubLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },
  submitButton: {
    marginBottom: 20,
  },
  resendSection: {
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 36,
    justifyContent: 'center',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.mediumGray,
  },
  timerCount: {
    color: COLORS.primary,
    fontWeight: FONTS.weights.bold,
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  resendActiveText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: COLORS.offWhite,
    padding: 12,
    borderRadius: 10,
    alignItems: 'flex-start',
  },
  infoText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    flex: 1,
    lineHeight: 18,
  },
});

export default OTPVerificationScreen;
