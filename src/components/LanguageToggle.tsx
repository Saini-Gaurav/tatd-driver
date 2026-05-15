import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants';
import { useAppDispatch, useLanguage } from '../hooks';
import { switchLanguage, setLanguageLocally } from '../store/slices/languageSlice';

const LanguageToggle: React.FC = () => {
  const dispatch = useAppDispatch();
  const { current, loading } = useLanguage();
  const slideAnim = useRef(new Animated.Value(current === 'english' ? 0 : 1)).current;

  const isEnglish = current === 'english';

 const handleToggle = () => {
  const next = isEnglish ? 'hindi' : 'english';

  Animated.spring(slideAnim, {
    toValue: isEnglish ? 1 : 0,
    useNativeDriver: true,
    speed: 20,
    bounciness: 8,
  }).start();

  // Update locally first for instant UI response, then sync to API
  dispatch(setLanguageLocally(next));
  dispatch(switchLanguage(next));
};

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 62],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Language</Text>

      <TouchableOpacity
        style={styles.track}
        onPress={handleToggle}
        activeOpacity={0.85}
        disabled={loading}
      >
        {/* Background labels */}
        <View style={styles.labelContainer}>
          <Text style={[styles.optionText, isEnglish && styles.optionActive]}>EN</Text>
          <Text style={[styles.optionText, !isEnglish && styles.optionActive]}>हि</Text>
        </View>

        {/* Sliding thumb */}
        <Animated.View
          style={[styles.thumb, { transform: [{ translateX }] }]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={COLORS.white} />
          ) : (
            <Text style={styles.thumbText}>{isEnglish ? 'EN' : 'हि'}</Text>
          )}
        </Animated.View>
      </TouchableOpacity>

      <Text style={styles.currentText}>
        {isEnglish ? 'English' : 'हिंदी'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    fontWeight: FONTS.weights.medium,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  track: {
    width: 124,
    height: 40,
    backgroundColor: COLORS.lightGray,
    borderRadius: 20,
    justifyContent: 'center',
    position: 'relative',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    position: 'absolute',
    left: 0,
    right: 0,
  },
  optionText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.mediumGray,
  },
  optionActive: {
    color: COLORS.white,
  },
  thumb: {
    position: 'absolute',
    width: 60,
    height: 36,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  thumbText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  currentText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
  },
});

export default LanguageToggle;
