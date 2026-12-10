import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

export const colors = {
  bg: '#FBF7F2',
  card: '#FFFFFF',
  ink: '#2B1D14',
  muted: '#7A6A5E',
  line: '#E6DDD3',
  brand: '#8A4B2A',
  brandInk: '#FFFFFF',
  danger: '#B3261E',
  ok: '#1F6F43',
};

type ButtonProps = {
  title: string;
  testID: string;
  onPress: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  kind?: 'primary' | 'plain' | 'danger';
  style?: ViewStyle;
};

/**
 * Every button in the app goes through this component, so every button has
 * a test ID, a button role and a label. That is what makes the app easy to test.
 */
export function Button({ title, testID, onPress, onLongPress, disabled, kind = 'primary', style }: ButtonProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.button,
        kind === 'plain' && styles.plain,
        kind === 'danger' && styles.danger,
        disabled && styles.disabled,
        pressed && { opacity: 0.7 },
        style,
      ]}
    >
      <Text style={[styles.buttonText, kind === 'plain' && { color: colors.brand }]}>{title}</Text>
    </Pressable>
  );
}

export function Heading({ children, testID }: { children: React.ReactNode; testID?: string }) {
  return (
    <Text testID={testID} accessibilityRole="header" style={styles.heading}>
      {children}
    </Text>
  );
}

export function Row({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
  heading: { fontSize: 26, fontWeight: '700', color: colors.ink, marginVertical: 12 },
  text: { fontSize: 16, color: colors.ink },
  muted: { fontSize: 14, color: colors.muted },
  error: { fontSize: 15, color: colors.danger, marginVertical: 8 },
  success: { fontSize: 15, color: colors.ok, marginVertical: 8 },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.ink,
    marginVertical: 6,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginVertical: 5,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  button: {
    backgroundColor: colors.brand,
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginVertical: 6,
  },
  plain: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.brand },
  danger: { backgroundColor: colors.danger },
  disabled: { opacity: 0.4 },
  buttonText: { color: colors.brandInk, fontSize: 16, fontWeight: '600' },
});
