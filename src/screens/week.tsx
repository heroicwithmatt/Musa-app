import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Svg, { Path } from 'react-native-svg';
import { Animated, Image, PanResponder, Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import type { Stack } from '../nav';
import { Brand, useBrand } from '../state';
import { c, f, palettes } from '../theme';
import * as ImagePicker from 'expo-image-picker';
import { BackIcon, Button, Rise, Screen, buzz, s, tap, useAnim, Tag } from '../ui';
import { fonts } from './brand';
import { Post, clipIndex, resetPlan, usePlan } from '../plan';
import { sample } from '../samples';
import { answeredCount } from './knowme';
import { totalQuestions } from '../questions';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;

export function weekDates() {
  const now = new Date();
  const monday = new Date(now);
  const dow = (now.getDay() + 6) % 7;
  monday.setDate(now.getDate() - dow + 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

const DOW = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function Week({ navigation }: P<'Week'>) {
  const { brand, set, reset } = useBrand();
  const { posts } = usePlan();
  const dates = useMemo(() => weekDates(), []);
  const [day, setDay] = useState(posts[0]?.day ?? 0);

  const approved = posts.filter((p) => p.status === 'approved').length;
  const waiting = posts.filter((p) => p.status !== 'approved').length;
  const first = dates[0];
  const last = dates[6];
  const range =
    first.getMonth() === last.getMonth()
      ? `${first.getDate()} to ${last.getDate()} ${MONTHS[last.getMonth()]}`
      : `${first.getDate()} ${MONTHS[first.getMonth()]} to ${last.getDate()} ${MONTHS[last.getMonth()]}`;
  const today = posts.filter((p) => p.day === day);

  return (
    <Screen
      bg={c.bg}
      footer={
        posts.length === 0 ? (
          <Button label="Start posting again" onPress={() => set({ away: { mode: 'off', place: '' } })} />
        ) : waiting ? (
          <Button label={`Review ${waiting} posts`} onPress={() => navigation.navigate('Approve')} />
        ) : (
          <View style={{ alignItems: 'center', gap: 4, paddingVertical: 8 }}>
            <Text style={{ fontFamily: f.display, fontSize: 21, letterSpacing: -0.4, color: c.ink }}>Week scheduled.</Text>
            <Text style={s.sub}>Go live your life. Musa has it from here.</Text>
          </View>
        )
      }
    >
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={s.eyebrow}>{range}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="You and settings"
            onPress={() => {
              tap();
              navigation.navigate('Settings');
            }}
            style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center', marginRight: -4 }}
          >
            <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.4, color: c.ink }}>{(brand.name.trim()[0] || 'M').toUpperCase()}</Text>
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text accessibilityRole="header" style={[s.h1, { fontSize: 34, lineHeight: 38 }]}>
            Your week
          </Text>
          {posts.length ? (
            <Text style={s.small}>
              {approved} of {posts.length} approved
            </Text>
          ) : null}
        </View>
      </View>
      {brand.away.mode !== 'off' ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Away')}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, backgroundColor: c.card, padding: 14 }}
        >
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.clay }} />
          <Text style={[s.body, { flex: 1, fontSize: 14 }]}>
            {brand.away.mode === 'pause' ? 'Posting is paused' : `Travel week: ${brand.away.place}`}
          </Text>
          <Text style={[s.small, { color: c.ink }]}>Change</Text>
        </Pressable>
      ) : null}
      <KnowMeHero onPress={() => navigation.navigate('KnowMe')} />
      <NewMoments />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {dates.map((d, i) => {
          const on = i === day;
          const has = posts.some((p) => p.day === i);
          return (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => {
                tap();
                setDay(i);
              }}
              style={{ width: 44, paddingVertical: 10, borderRadius: 18, alignItems: 'center', gap: 4, backgroundColor: on ? c.sand : 'transparent', borderWidth: 1.5, borderColor: on ? c.ink : 'transparent', opacity: has ? 1 : 0.4 }}
            >
              <Text style={{ fontFamily: f.sans, fontSize: 9, letterSpacing: 1, color: c.muted }}>{DOW[i]}</Text>
              <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.4, color: c.ink }}>{d.getDate()}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ gap: 12 }}>
        {posts.length === 0 ? (
          <View style={{ alignItems: 'center', gap: 6, paddingVertical: 36 }}>
            <Text style={{ fontFamily: f.display, fontSize: 22, letterSpacing: -0.4, color: c.ink }}>Enjoy the quiet.</Text>
            <Text style={[s.sub, { textAlign: 'center' }]}>Nothing posts while you're paused. Your library and plan are saved.</Text>
          </View>
        ) : today.length === 0 ? (
          <Text style={[s.sub, { textAlign: 'center', paddingVertical: 40 }]}>A rest day. Nothing posts today.</Text>
        ) : (
          today.map((p) => <PostRow key={p.id} p={p} brand={brand} onPress={() => navigation.navigate('Approve')} />)
        )}
      </View>
      <Text style={[s.small, { textAlign: 'center' }]}>Sample posts. Your real week is written from your own photos and clips.</Text>
      {brand.rampUp && brand.accountWeek < 4 && posts.length ? (
        <Text style={[s.small, { textAlign: 'center' }]}>
          Easing in: week {brand.accountWeek} of 4. Musa adds more posts as your account warms up.
        </Text>
      ) : null}
      <Button
        variant="text"
        label="Start the preview again"
        onPress={() => {
          resetPlan();
          reset();
          navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
        }}
      />
    </Screen>
  );
}

export function Thumb({
  brand,
  i,
  w,
  h,
  r = 12,
  text,
  size = 9,
}: {
  brand: Brand;
  i: number;
  w: number | string;
  h: number | string;
  r?: number;
  /** Hook text laid over the photo, like a real post. */
  text?: string;
  size?: number;
}) {
  const m = brand.moments.filter((x) => x.type === 'image');
  const src = m.length ? { uri: m[i % m.length].uri } : sample(i).src;
  return (
    <View style={{ width: w as any, height: h as any, borderRadius: r, overflow: 'hidden', backgroundColor: c.stone }}>
      <Image source={src} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      {text ? <PostText text={text} size={size} /> : null}
    </View>
  );
}

const FADE = [0, 0.04, 0.09, 0.15, 0.22, 0.3, 0.38, 0.46, 0.52];

/** White Inter Tight hook over a soft dark fade, the way creators put text on a photo. */
export function PostText({ text, size, family = f.display }: { text: string; size: number; family?: string }) {
  return (
    <>
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%' }}>
        {FADE.map((o, k) => (
          <View key={k} style={{ flex: 1, backgroundColor: `rgba(0,0,0,${o})` }} />
        ))}
      </View>
      <Text
        numberOfLines={4}
        style={{
          position: 'absolute',
          left: size * 0.9,
          right: size * 0.9,
          bottom: size * 1.1,
          fontFamily: family,
          fontSize: size,
          lineHeight: size * 1.12,
          letterSpacing: -size * 0.03,
          color: '#FFFFFF',
          textShadowColor: 'rgba(0,0,0,0.35)',
          textShadowRadius: size * 0.4,
        }}
      >
        {text}
      </Text>
    </>
  );
}

function PostRow({ p, brand, onPress }: { p: Post; brand: Brand; onPress: () => void }) {
  const i = clipIndex(p);
  const label = p.status === 'approved' ? 'Approved' : p.status === 'redo' ? 'Redoing' : 'Waiting';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ flexDirection: 'row', gap: 14, padding: 10, borderRadius: 18, backgroundColor: c.paper, alignItems: 'center' }}
    >
      <Thumb brand={brand} i={i} w={64} h={80} text={p.hook} size={8} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={s.small}>
          {p.time} · {p.kind}
        </Text>
        <Text style={{ fontFamily: f.display, fontSize: 14, letterSpacing: -0.4, lineHeight: 18, color: c.ink }}>{p.hook}</Text>
      </View>
      <View
        style={{
          paddingVertical: 4,
          paddingHorizontal: 10,
          borderRadius: 18,
          backgroundColor: p.status === 'approved' ? c.ink : c.card,
        }}
      >
        <Text style={{ fontFamily: f.sans, fontSize: 11, color: p.status === 'approved' ? c.cream : c.muted }}>{label}</Text>
      </View>
    </Pressable>
  );
}

export function Approve({ navigation }: P<'Approve'>) {
  const { brand } = useBrand();
  const { posts, update } = usePlan();
  const { width } = useWindowDimensions();
  const queue = posts.filter((p) => p.status !== 'approved');
  const current = queue[0];
  const done = posts.length - queue.length;
  const x = useAnim(0);
  const font = fonts.find((t) => t.id === brand.font) ?? fonts[0];
  const pal = palettes.find((p) => p.id === brand.palette) ?? palettes[0];

  const busy = useRef(false);
  const decide = (status: 'approved' | 'redo') => {
    if (!current || busy.current) return;
    busy.current = true;
    buzz(status === 'approved' ? 'success' : 'soft');
    const dir = status === 'approved' ? 1 : -1;
    Animated.sequence([
      Animated.timing(x, { toValue: dir * 150, duration: 160, useNativeDriver: false }),
      Animated.delay(320),
      Animated.timing(x, { toValue: dir * width * 1.2, duration: 240, useNativeDriver: false }),
    ]).start(() => {
      busy.current = false;
      x.setValue(0);
      update(current.id, status);
    });
  };

  const decideRef = useRef(decide);
  useEffect(() => {
    decideRef.current = decide;
  });
  // The handlers read the ref later, on touch, not while rendering. The lint rule can't see that.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8,
      onPanResponderMove: (_, g) => x.setValue(g.dx),
      onPanResponderRelease: (_, g) => {
        if (g.dx > 110) decideRef.current('approved');
        else if (g.dx < -110) decideRef.current('redo');
        else Animated.spring(x, { toValue: 0, useNativeDriver: false }).start();
      },
    }),
  );

  const tickOn = x.interpolate({ inputRange: [0, 110], outputRange: [0, 1], extrapolate: 'clamp' });
  const crossOn = x.interpolate({ inputRange: [-110, 0], outputRange: [1, 0], extrapolate: 'clamp' });
  const rotate = x.interpolate({ inputRange: [-300, 0, 300], outputRange: ['-8deg', '0deg', '8deg'] });
  const i = current ? clipIndex(current) : 0;

  return (
    <Screen scroll={false} bg="#F3ECE2">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to your week"
          onPress={navigation.goBack}
          style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}
        >
          <BackIcon />
        </Pressable>
        <Text style={s.eyebrow}>
          {current ? `Post ${Math.min(done + 1, posts.length)} of ${posts.length}` : "All approved"}
        </Text>
        <View style={{ width: 44 }} />
      </View>
      {current ? (
        <>
          <Animated.View
            {...pan.panHandlers}
            style={{ flex: 1, minHeight: 0, transform: [{ translateX: x }, { rotate }] }}
          >
            <View style={{ flex: 1, borderRadius: 18, overflow: 'hidden', backgroundColor: pal.colors[1] }}>
              <View style={{ position: 'absolute', inset: 0 } as any}>
                <Thumb brand={brand} i={i} w="100%" h="100%" r={0} />
                <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.22)' }} />
              </View>
              <View style={{ position: 'absolute', top: 18, left: 18, paddingVertical: 5, paddingHorizontal: 11, borderRadius: 18, backgroundColor: 'rgba(247,242,234,0.9)' }}>
                <Text style={{ fontFamily: f.sans, fontSize: 11, color: c.ink }}>
                  {current.kind === 'Trial reel' ? 'Trial reel · non-followers' : current.kind}
                </Text>
              </View>
              <Text
                style={{
                  position: 'absolute',
                  left: 24,
                  right: 24,
                  top: '24%',
                  textAlign: 'center',
                  fontFamily: font.family,
                  fontSize: 30,
                  lineHeight: 34,
                  letterSpacing: -0.6,
                  color: '#FFFFFF',
                  textShadowColor: 'rgba(0,0,0,0.4)',
                  textShadowRadius: 12,
                }}
              >
                {current.hook}
              </Text>
              <Mark on={tickOn} kind="tick" />
              <Mark on={crossOn} kind="cross" />
              <View style={{ position: 'absolute', left: 14, right: 14, bottom: 14, padding: 14, paddingHorizontal: 16, borderRadius: 18, backgroundColor: 'rgba(247,242,234,0.92)', gap: 8 }}>
                <Text style={[s.body, { fontSize: 13, lineHeight: 19 }]}>{current.caption}</Text>
                <Text style={s.small}>
                  {current.audio} · {DOW[current.day].charAt(0) + DOW[current.day].slice(1).toLowerCase()} {current.time}
                </Text>
              </View>
            </View>
          </Animated.View>
          <View style={{ gap: 12, paddingBottom: 24 }}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Button variant="outline" label="Redo" onPress={() => decide('redo')} />
              </View>
              <View style={{ flex: 1 }}>
                <Button label="Approve" onPress={() => decide('approved')} />
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                tap();
                navigation.navigate('Edit', { id: current.id });
              }}
              style={{ alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 20, minHeight: 44, justifyContent: 'center' }}
            >
              <Text style={{ fontFamily: f.sans, fontSize: 14, color: c.ink, textDecorationLine: 'underline' }}>Edit words, clip or song</Text>
            </Pressable>
            <Text style={[s.small, { textAlign: 'center', marginTop: -8 }]}>Swipe right to approve, left to redo</Text>
          </View>
        </>
      ) : (
        <Scheduled count={posts.length} onDone={navigation.goBack} />
      )}
    </Screen>
  );
}

// Shown each time she opens the app. The iPhone app checks her camera roll for photos taken
// since her last visit and shows how many; a weekly push notification nudges her too.
function NewMoments() {
  const { brand, set } = useBrand();
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  const add = async () => {
    tap();
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images', 'videos'], allowsMultipleSelection: true, selectionLimit: 60, quality: 0.8 });
    if (!res.canceled) {
      set({
        moments: [
          ...brand.moments,
          ...res.assets.map((a) => ({ uri: a.uri, type: (a.type === 'video' ? 'video' : 'image') as 'image' | 'video', duration: a.duration })),
        ],
      });
      setHidden(true);
    }
  };
  return (
    <View style={{ borderRadius: 18, backgroundColor: c.paper, borderWidth: 1, borderColor: c.line, padding: 16, gap: 10 }}>
      <View style={{ gap: 2 }}>
        <Text style={{ fontFamily: f.display, fontSize: 18, letterSpacing: -0.4, color: c.ink }}>New moments since last time</Text>
        <Text style={s.small}>
          Add your favourite new photos and clips so next week has fresh content. {brand.moments.length} in your library.
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Button variant="outline" label="Add new" onPress={add} />
        </View>
        <View style={{ flex: 1 }}>
          <Button variant="text" label="Later" onPress={() => setHidden(true)} />
        </View>
      </View>
    </View>
  );
}

function Mark({ on, kind }: { on: Animated.AnimatedInterpolation<number>; kind: 'tick' | 'cross' }) {
  const tick = kind === 'tick';
  const scale = on.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tick ? 'rgba(59,46,36,0.35)' : 'rgba(194,59,34,0.3)',
        opacity: on,
      }}
    >
      <Animated.View
        style={{
          width: 150,
          height: 150,
          borderRadius: 75,
          backgroundColor: tick ? c.ink : c.red,
          borderWidth: 4,
          borderColor: c.cream,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale }],
        }}
      >
        <Svg width={84} height={84} viewBox="0 0 24 24" fill="none" stroke={c.cream} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <Path d={tick ? 'M5 12.5l4.5 4.5L19 7.5' : 'M6.5 6.5l11 11M17.5 6.5l-11 11'} />
        </Svg>
      </Animated.View>
      <Text style={{ marginTop: 14, fontFamily: f.wideBold, fontSize: 15, color: c.cream }}>
        {tick ? 'Approved' : 'Redo'}
      </Text>
    </Animated.View>
  );
}

// The must-do. Big and impossible to miss until it is mostly answered.
function KnowMeHero({ onPress }: { onPress: () => void }) {
  const { brand } = useBrand();
  const done = answeredCount(brand.answers);
  const pct = Math.round((done / totalQuestions) * 100);
  const started = done > 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Get to know me. Build your brand."
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => ({
        borderRadius: 18,
        backgroundColor: c.card,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View style={{ padding: 20, gap: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Tag color={c.red}>{pct >= 80 ? 'Keep it fresh' : 'Do this first'}</Tag>
          <Text style={[s.small, { color: c.muted }]}>{pct}% complete</Text>
        </View>
        <View style={{ gap: 6 }}>
          <Text style={{ fontFamily: f.display, fontSize: 24, letterSpacing: -0.4, lineHeight: 28, color: c.ink }}>Get to know me</Text>
          <Text style={[s.sub, { color: c.muted }]}>
            For the best results, this is a must. The more Musa knows about you, the more every post sounds like you wrote it.
          </Text>
        </View>
        <View style={{ height: 3, backgroundColor: c.sand, borderRadius: 2 }}>
          <View style={{ width: `${Math.max(pct, 3)}%`, height: 3, backgroundColor: c.red, borderRadius: 2 }} />
        </View>
        <View style={{ borderRadius: 18, borderWidth: 1.5, borderColor: c.ink, paddingVertical: 14, alignItems: 'center' }}>
          <Text style={{ fontFamily: f.wideBold, fontSize: 15, color: c.ink }}>
            {started ? 'Keep building my brand' : 'Build my brand'}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

/** The payoff: a whole week handled. The tick lands, the line follows, then they can go. */
function Scheduled({ count, onDone }: { count: number; onDone: () => void }) {
  const grow = useAnim(0);
  useEffect(() => {
    buzz('success');
    Animated.spring(grow, { toValue: 1, friction: 8, tension: 30, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [grow]);
  return (
    <View style={{ flex: 1, justifyContent: 'center', gap: 28 }}>
      <View style={{ alignItems: 'center' }}>
        <Animated.View
          style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: c.red, alignItems: 'center', justifyContent: 'center', opacity: grow, transform: [{ scale: grow }] }}
        >
          <Svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke={c.cream} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <Path d="M5 12.5l4.5 4.5L19 7.5" />
          </Svg>
        </Animated.View>
      </View>
      <Rise delay={500} style={{ alignItems: 'center', gap: 8 }}>
        <Text accessibilityRole="header" style={{ fontFamily: f.display, fontSize: 32, letterSpacing: -1, color: c.ink }}>
          Week scheduled.
        </Text>
        <Text style={[s.sub, { textAlign: 'center', fontSize: 15 }]}>
          {count} posts, ready to go out at the right times.{'\n'}Go live your life. Musa has it from here.
        </Text>
      </Rise>
      <Rise delay={900}>
        <Button label="Back to my week" onPress={onDone} />
      </Rise>
    </View>
  );
}
