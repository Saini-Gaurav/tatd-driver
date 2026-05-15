import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Animated,
  Text,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS } from '../constants';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  autoFocus?: boolean;
}

const OTPInput: React.FC<OTPInputProps> = ({
  length = 4,
  value,
  onChange,
  error,
  autoFocus = true,
}) => {
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Auto-focus first box on mount
  useEffect(() => {
    if (autoFocus) {
      const timer = setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (error) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  }, [error]);

  const handleChange = (text: string, index: number) => {
    // Only allow digits
    const digit = text.replace(/\D/g, '').slice(-1);
    const otpArray = value.padEnd(length, ' ').split('').slice(0, length);

    if (digit) {
      otpArray[index] = digit;
      const newOtp = otpArray.join('').replace(/ /g, '');
      onChange(otpArray.join(''));
      // Auto-advance to next box
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      } else {
        // Last box — dismiss keyboard
        inputRefs.current[index]?.blur();
      }
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace') {
      const otpArray = value.padEnd(length, ' ').split('').slice(0, length);
      if (otpArray[index] && otpArray[index] !== ' ') {
        // Clear current box
        otpArray[index] = ' ';
        onChange(otpArray.join(''));
      } else if (index > 0) {
        // Move to previous box and clear it
        otpArray[index - 1] = ' ';
        onChange(otpArray.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const focusBox = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.boxesRow, { transform: [{ translateX: shakeAnim }] }]}
      >
        {Array.from({ length }).map((_, index) => {
          const rawChar = value[index];
          const digit = rawChar && rawChar.trim() ? rawChar : '';
          const isFocused = focusedIndex === index;
          const hasValue = !!digit;

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={1}
              onPress={() => focusBox(index)}
              style={[
                styles.box,
                isFocused && styles.boxFocused,
                hasValue && styles.boxFilled,
                error ? styles.boxError : null,
              ]}
            >
              <TextInput
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.boxInput,
                  // Text color: white when filled (navy bg), dark when focused/empty
                  { color: hasValue ? COLORS.white : COLORS.text },
                ]}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleKeyPress(nativeEvent.key, index)
                }
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(-1)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                caretHidden
                textContentType="oneTimeCode"
              />
            </TouchableOpacity>
          );
        })}
      </Animated.View>

      {error ? (
        <View style={styles.errorRow}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
  },
  box: {
    width: 66,
    height: 72,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  boxFocused: {
    borderColor: COLORS.primary,
    backgroundColor: '#EEF2FF',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
    transform: [{ scale: 1.05 }],
  },
  boxFilled: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
    transform: [{ scale: 1.02 }],
  },
  boxError: {
    borderColor: COLORS.error,
    backgroundColor: '#FFF5F5',
  },
  boxInput: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    textAlign: 'center',
    width: '100%',
    height: '100%',
    padding: 0,
  },
  errorRow: {
    marginTop: 12,
    alignItems: 'center',
  },
  errorText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.error,
    fontWeight: FONTS.weights.medium,
    textAlign: 'center',
  },
});

export default OTPInput;
