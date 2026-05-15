import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import LanguageToggle from '../components/LanguageToggle';
import { COLORS, FONTS } from '../constants';
import { useAppDispatch, useStrings, useLanguage } from '../hooks';
import { logout } from '../store/slices/authSlice';
import type { RootStackParamList } from '../types';

type DashNavProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;
type DashRouteProp = RouteProp<RootStackParamList, 'Dashboard'>;

const { width } = Dimensions.get('window');

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  color: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color, delay }) => {
  const animVal = useRef(new Animated.Value(0)).current;
  const scaleVal = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animVal, { toValue: 1, duration: 400, delay, useNativeDriver: true }),
      Animated.spring(scaleVal, { toValue: 1, speed: 10, bounciness: 6, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.statCard, { opacity: animVal, transform: [{ scale: scaleVal }] }]}>
      <View style={[styles.statIconBg, { backgroundColor: color + '18' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
};

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashNavProp>();
  const route = useRoute<DashRouteProp>();
  const dispatch = useAppDispatch();
  const strings = useStrings();
  const { current: language } = useLanguage();

  const { mobile } = route.params;

  // Animations
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(30)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(headerAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(contentAnim, { toValue: 0, duration: 500, delay: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      language === 'english' ? 'Logout' : 'लॉगआउट',
      language === 'english' ? 'Are you sure you want to logout?' : 'क्या आप लॉगआउट करना चाहते हैं?',
      [
        { text: strings.common.cancel, style: 'cancel' },
        {
          text: strings.dashboard.logoutButton,
          style: 'destructive',
          onPress: () => {
            dispatch(logout());
            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          },
        },
      ]
    );
  };

  const greetingByTime = () => {
    const hour = new Date().getHours();
    if (language === 'english') {
      if (hour < 12) return 'Good Morning';
      if (hour < 17) return 'Good Afternoon';
      return 'Good Evening';
    } else {
      if (hour < 12) return 'सुप्रभात';
      if (hour < 17) return 'नमस्कार';
      return 'शुभ संध्या';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: headerAnim }]}>
        <View style={styles.bgCircle} />
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={28} color={COLORS.white} />
            </View>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={22} color="rgba(255,255,255,0.8)" />
            </TouchableOpacity>
          </View>

          <Text style={styles.greeting}>{greetingByTime()}</Text>
          <Text style={styles.welcomeTitle}>
            {strings.dashboard.welcome}{' '}
            <Text style={styles.driverHighlight}>{strings.dashboard.driver}!</Text>
          </Text>

          <View style={styles.mobileChip}>
            <Ionicons name="call-outline" size={14} color="rgba(255,255,255,0.9)" />
            <Text style={styles.mobileChipText}>+91 {mobile}</Text>
          </View>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <Animated.View style={[styles.statsRow, { opacity: fadeAnim, transform: [{ translateY: contentAnim }] }]}>
          <StatCard
            icon="car-outline"
            value="148"
            label={strings.dashboard.stats.trips}
            color={COLORS.primary}
            delay={100}
          />
          <StatCard
            icon="star-outline"
            value="4.8"
            label={strings.dashboard.stats.rating}
            color={COLORS.accent}
            delay={200}
          />
          <StatCard
            icon="wallet-outline"
            value="₹12.4K"
            label={strings.dashboard.stats.earnings}
            color={COLORS.success}
            delay={300}
          />
        </Animated.View>

        {/* Language Card */}
        <Animated.View
          style={[styles.languageCard, { opacity: fadeAnim, transform: [{ translateY: contentAnim }] }]}
        >
          <View style={styles.languageCardHeader}>
            <View style={styles.languageIconBg}>
              <Ionicons name="globe-outline" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.languageCardText}>
              <Text style={styles.languageCardTitle}>
                {strings.dashboard.languageLabel}
              </Text>
              <Text style={styles.languageCardSubtitle}>
                {language === 'english' ? 'Currently: English' : 'वर्तमान: हिंदी'}
              </Text>
            </View>
          </View>
          <View style={styles.toggleWrapper}>
            <LanguageToggle />
          </View>
        </Animated.View>

        {/* Info Card */}
        <Animated.View
          style={[styles.infoCard, { opacity: fadeAnim, transform: [{ translateY: contentAnim }] }]}
        >
          <View style={styles.infoCardHeader}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoCardTitle}>
              {language === 'english' ? 'Account Info' : 'खाता जानकारी'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{strings.dashboard.mobileLabel}</Text>
            <Text style={styles.infoValue}>+91 {mobile}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              {language === 'english' ? 'Account Type' : 'खाता प्रकार'}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Driver</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              {language === 'english' ? 'App Version' : 'ऐप संस्करण'}
            </Text>
            <Text style={styles.infoValue}>v2.37</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              {language === 'english' ? 'Status' : 'स्थिति'}
            </Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>
                {language === 'english' ? 'Active' : 'सक्रिय'}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Logout Button */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: contentAnim }] }}>
          <TouchableOpacity style={styles.logoutCard} onPress={handleLogout} activeOpacity={0.7}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
            <Text style={styles.logoutCardText}>{strings.dashboard.logoutButton}</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.error} />
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  bgCircle: {
    position: 'absolute',
    width: width,
    height: width,
    borderRadius: width / 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -width * 0.4,
    right: -width * 0.2,
  },
  headerContent: {
    position: 'relative',
    zIndex: 1,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  greeting: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  welcomeTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: 12,
    lineHeight: 32,
  },
  driverHighlight: {
    color: COLORS.accent,
  },
  mobileChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  mobileChipText: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: FONTS.weights.medium,
    letterSpacing: 0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 16,
    paddingBottom: 40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    gap: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIconBg: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.extrabold,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: FONTS.weights.medium,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  languageCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  languageCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  languageIconBg: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageCardText: {
    flex: 1,
  },
  languageCardTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  languageCardSubtitle: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    marginTop: 2,
  },
  toggleWrapper: {
    alignItems: 'center',
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  infoCardTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoDivider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
  },
  infoLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textLight,
    fontWeight: FONTS.weights.medium,
  },
  infoValue: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: FONTS.weights.semibold,
  },
  badge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.3,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.success,
  },
  statusText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.success,
    fontWeight: FONTS.weights.bold,
  },
  logoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFF5F5',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutCardText: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.error,
    fontWeight: FONTS.weights.semibold,
  },
});

export default DashboardScreen;
