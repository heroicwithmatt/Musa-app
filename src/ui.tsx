import * as Haptics from 'expo-haptics';
import React, { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { c, f } from './theme';

/** A stable Animated.Value. React Native Web has no useAnimatedValue yet. */
export function useAnim(initial: number) {
  const [v] = useState(() => new Animated.Value(initial));
  return v;
}

export const tap = () => {
  if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
};

export const buzz = (kind: 'success' | 'soft') => {
  if (Platform.OS === 'web') return;
  if (kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
};

let reduceMotion = false;
AccessibilityInfo.isReduceMotionEnabled?.()
  .then((v) => (reduceMotion = v))
  .catch(() => {});

/** Content settles in: a short fade and lift, skipped when Reduce Motion is on. */
export function Rise({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: ViewStyle }) {
  const v = useAnim(reduceMotion ? 1 : 0);
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 420, delay, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [v, delay]);
  const y = v.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });
  return <Animated.View style={[{ opacity: v, transform: [{ translateY: y }] }, style]}>{children}</Animated.View>;
}

export function Screen({
  children,
  footer,
  scroll = true,
  bg = c.bg,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
  scroll?: boolean;
  bg?: string;
}) {
  const inset = useSafeAreaInsets();
  const pad = { paddingTop: inset.top + 16, paddingHorizontal: 24 };
  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      {scroll ? (
        <ScrollView contentContainerStyle={[pad, { paddingBottom: 24 }]} keyboardShouldPersistTaps="handled">
          <Rise style={{ gap: 22 }}>{children}</Rise>
        </ScrollView>
      ) : (
        <View style={[pad, { flex: 1 }]}>
          <Rise style={{ flex: 1, gap: 22 }}>{children}</Rise>
        </View>
      )}
      {footer ? (
        <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: inset.bottom + 20, gap: 12 }}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

export function BackIcon({ color = c.ink }: { color?: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5}>
      <Path d="M15 5l-7 7 7 7" />
    </Svg>
  );
}

export function Progress({
  label,
  step,
  total,
  onBack,
}: {
  label: string;
  step?: number;
  total?: number;
  onBack?: () => void;
}) {
  const to = step && total ? step / total : 0;
  const from = step && total ? Math.max(0, (step - 1) / total) : 0;
  const w = useAnim(reduceMotion ? to : from);
  useEffect(() => {
    Animated.timing(w, { toValue: to, duration: 500, useNativeDriver: false }).start();
  }, [w, to]);
  const width = w.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={8}
          style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}
        >
          <BackIcon />
        </Pressable>
      ) : null}
      <View style={{ flex: 1, gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={s.eyebrow}>{label}</Text>
          {step && total ? <Text style={s.eyebrow}>{`${String(step).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}</Text> : null}
        </View>
        {step && total ? (
          <View style={{ height: 2, backgroundColor: c.line }}>
            <Animated.View style={{ width, height: 2, backgroundColor: c.red, borderRadius: 2 }} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

export function Title({ children, sub, center }: { children: string; sub?: string; center?: boolean }) {
  return (
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={[s.h1, center && { textAlign: 'center' }]}>
        {children}
      </Text>
      {sub ? <Text style={[s.sub, center && { textAlign: 'center' }]}>{sub}</Text> : null}
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'solid',
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'outline' | 'text';
  disabled?: boolean;
}) {
  const base: ViewStyle =
    variant === 'solid'
      ? { backgroundColor: c.red }
      : variant === 'outline'
        ? { borderWidth: 1.5, borderColor: c.ink }
        : { paddingVertical: 8 };
  const color = variant === 'solid' ? c.cream : variant === 'outline' ? c.ink : c.muted;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        { borderRadius: 999, paddingVertical: 17, alignItems: 'center', justifyContent: 'center' },
        base,
        { opacity: disabled ? 0.4 : pressed ? 0.85 : 1, transform: [{ scale: pressed && !disabled ? 0.98 : 1 }] },
      ]}
    >
      <Text
        style={
          variant === 'text'
            ? { fontFamily: f.sans, fontSize: 14, color }
            : { fontFamily: f.wideBold, fontSize: 15, letterSpacing: -0.1, color }
        }
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Chip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => ({
        paddingVertical: 10,
        paddingHorizontal: 16,
        minHeight: 44,
        justifyContent: 'center',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: on ? c.ink : c.line,
        backgroundColor: on ? c.sand : c.card,
        transform: [{ scale: pressed ? 0.96 : 1 }],
      })}
    >
      <Text style={{ fontFamily: on ? f.sansSemi : f.sans, fontSize: 14, color: c.ink }}>{label}</Text>
    </Pressable>
  );
}

/** "Add your own" chip: opens a small field so any question can take a custom answer. */
export function AddOwn({ onAdd, placeholder = 'Type your answer' }: { onAdd: (v: string) => void; placeholder?: string }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const done = () => {
    const v = text.trim();
    if (v) onAdd(v.charAt(0).toUpperCase() + v.slice(1));
    setText('');
    setOpen(false);
  };
  if (!open) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          tap();
          setOpen(true);
        }}
        style={({ pressed }) => ({
          paddingVertical: 10,
          paddingHorizontal: 16,
          minHeight: 44,
          justifyContent: 'center',
          borderRadius: 999,
          borderWidth: 1,
          borderStyle: 'dashed',
          borderColor: c.clay,
          transform: [{ scale: pressed ? 0.96 : 1 }],
        })}
      >
        <Text style={{ fontFamily: f.sansMedium, fontSize: 14, color: c.muted }}>+ Add your own</Text>
      </Pressable>
    );
  }
  return (
    <View style={{ width: '100%', flexDirection: 'row', gap: 8, alignItems: 'center' }}>
      <TextInput
        autoFocus
        value={text}
        onChangeText={setText}
        onSubmitEditing={done}
        returnKeyType="done"
        placeholder={placeholder}
        placeholderTextColor="#9A9289"
        accessibilityLabel="Your own answer"
        style={[s.input, { flex: 1, borderRadius: 999, paddingVertical: 11 }]}
      />
      <Pressable
        accessibilityRole="button"
        onPress={done}
        style={{ minHeight: 44, paddingHorizontal: 18, borderRadius: 999, backgroundColor: c.ink, justifyContent: 'center' }}
      >
        <Text style={{ fontFamily: f.wideBold, fontSize: 14, color: c.cream }}>{text.trim() ? 'Add' : 'Close'}</Text>
      </Pressable>
    </View>
  );
}

export function Option({
  on,
  onPress,
  children,
  style,
  label,
}: {
  on: boolean;
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  label?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        { borderRadius: 18, backgroundColor: on ? c.sand : c.card, borderWidth: 1, borderColor: on ? c.ink : c.line },
        style,
        { transform: [{ scale: pressed ? 0.985 : 1 }] },
      ]}
    >
      {children}
    </Pressable>
  );
}

export function Toggle({ on, onPress, label, sub }: { on: boolean; onPress: () => void; label: string; sub?: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 14, borderTopWidth: 1, borderColor: c.line }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: f.sans, fontSize: 15, color: c.ink }}>{label}</Text>
        {sub ? <Text style={{ fontFamily: f.sansLight, fontSize: 13, color: c.muted }}>{sub}</Text> : null}
      </View>
      <View
        style={{
          width: 46,
          height: 28,
          borderRadius: 14,
          padding: 3,
          backgroundColor: on ? c.ink : c.line,
          alignItems: on ? 'flex-end' : 'flex-start',
        }}
      >
        <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: c.paper }} />
      </View>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#9A8771"
        {...props}
        accessibilityLabel={label}
        style={[s.input, props.multiline && { minHeight: 96, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

/** A flat two-tone tile used in place of photos until real ones are added. */
export function Scene({
  height,
  top = c.stone,
  bottom = c.sand,
  radius = 14,
  children,
}: {
  height?: number;
  top?: string;
  bottom?: string;
  /** Unused, kept so older call sites still type-check. */
  arch?: string;
  radius?: number;
  inset?: number;
  children?: React.ReactNode;
}) {
  return (
    <View style={{ height: height ?? '100%', borderRadius: radius, overflow: 'hidden', backgroundColor: top }}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '38%', backgroundColor: bottom }} />
      {children}
    </View>
  );
}

/** Beach club awning: tomato and cream bands. */
export function Stripes({
  height = 26,
  band = 26,
  a = c.red,
  b = c.cream,
  radius = 14,
}: {
  height?: number;
  band?: number;
  a?: string;
  b?: string;
  radius?: number;
}) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{ height, flexDirection: 'row', overflow: 'hidden', borderRadius: radius }}
    >
      {Array.from({ length: 40 }, (_, i) => (
        <View key={i} style={{ width: band, height, backgroundColor: i % 2 ? b : a }} />
      ))}
    </View>
  );
}

/** Round tomato badge with a cream M. */
export function Badge({ size = 44, color = c.red, ink = c.cream }: { size?: number; color?: string; ink?: string }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}
    >
      <Text style={{ fontFamily: f.display, fontSize: size * 0.46, color: ink }}>M</Text>
    </View>
  );
}

/** Small espresso caps tag, like POST CLUB. */
export function Tag({ children, color = c.ink, ink = c.cream, center }: { children: string; color?: string; ink?: string; center?: boolean }) {
  return (
    <View style={{ alignSelf: center ? 'center' : 'flex-start', backgroundColor: color, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
      <Text style={{ fontFamily: f.wideBold, fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase', color: ink }}>
        {children}
      </Text>
    </View>
  );
}

export function Wordmark({ size = 30, color = c.ink }: { size?: number; color?: string }) {
  const t: TextStyle = {
    fontFamily: f.display,
    fontSize: size,
    letterSpacing: size >= 40 ? -1.5 : -0.8,
    color,
    textAlign: 'center',
  };
  return (
    <Text accessibilityRole="header" accessibilityLabel="Musa" style={t}>
      MUSA<Text style={{ color: c.red }}>.</Text>
    </Text>
  );
}

export const s = StyleSheet.create({
  eyebrow: { fontFamily: f.wide, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: c.soft },
  h1: { fontFamily: f.display, fontSize: 32, lineHeight: 35, letterSpacing: -1, color: c.ink },
  h2: { fontFamily: f.display, fontSize: 22, lineHeight: 26, letterSpacing: -0.5, color: c.ink },
  sub: { fontFamily: f.sans, fontSize: 14, lineHeight: 21, color: c.muted },
  body: { fontFamily: f.sans, fontSize: 15, lineHeight: 22, color: c.ink },
  small: { fontFamily: f.sans, fontSize: 12, lineHeight: 17, color: c.muted },
  label: { fontFamily: f.display, fontSize: 19, lineHeight: 24, letterSpacing: -0.4, color: c.ink },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: c.line,
    backgroundColor: c.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: f.sans,
    fontSize: 16,
    color: c.ink,
  },
});

/** The house cover font, as on Matt's own covers. */
export const COVER_FONT = 'Advercase-Regular';

/**
 * Cover text the way the content playbook sets it: the photo darkened so white text reads,
 * one centred white block about 68% of the frame wide, soft blurred shadow, no band or box.
 * size is the font size; about 5% of the tile width matches a 54px line on a 1080 frame.
 */
export function PostText({
  text,
  size,
  family = COVER_FONT,
  y = 0.62,
}: {
  text: string;
  size: number;
  family?: string;
  /** Where the middle of the block sits, from the top (0 to 1). */
  y?: number;
}) {
  return (
    <>
      <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.28)' }} />
      <View
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, right: 0, top: `${y * 100}%` as any, alignItems: 'center', transform: [{ translateY: -size * 1.6 }] }}
      >
        <Text
          numberOfLines={5}
          style={{
            width: '72%',
            textAlign: 'center',
            fontFamily: family,
            fontSize: size,
            lineHeight: size * 1.31,
            color: '#FFFFFF',
            textShadowColor: 'rgba(0,0,0,0.55)',
            textShadowRadius: Math.max(4, size * 0.35),
            textShadowOffset: { width: 0, height: 0 },
          }}
        >
          {text}
        </Text>
      </View>
    </>
  );
}
