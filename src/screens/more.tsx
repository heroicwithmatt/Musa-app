import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { Animated, Pressable, Share, Text, View } from 'react-native';
import type { Stack } from '../nav';
import { HOOKS, resetPlan } from '../plan';
import { useBrand } from '../state';
import { c, f, palettes } from '../theme';
import { BackIcon, Button, Field, Option, Screen, Title, Toggle, s, tap, useAnim, Stripes } from '../ui';
import { fonts } from './brand';
import { Thumb } from './week';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;

function TopBar({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={onBack}
        style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}
      >
        <BackIcon />
      </Pressable>
      <Text style={s.eyebrow}>{label}</Text>
    </View>
  );
}

/** The moment before the paywall: her own photo, her type, her palette, one finished post. */
export function FirstPost({ navigation }: P<'FirstPost'>) {
  const { brand } = useBrand();
  const pal = palettes.find((p) => p.id === brand.palette) ?? palettes[0];
  const font = fonts.find((t) => t.id === brand.font) ?? fonts[0];
  const hook = brand.message.trim()
    ? brand.message.trim().split(/[,.]/)[0]
    : brand.picture.escape
      ? `A slow week, ${brand.picture.escape} edition`
      : HOOKS[1];
  const fade = useAnim(0);
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 900, delay: 250, useNativeDriver: true }).start();
  }, [fade]);
  const scale = fade.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] });
  const hasPhoto = brand.moments.some((m) => m.type === 'image');

  return (
    <Screen footer={<Button label="I want this every week" onPress={() => navigation.navigate('Plans')} />}>
      <Text style={[s.eyebrow, { textAlign: 'center' }]}>Your first post</Text>
      <Title center sub={hasPhoto ? 'Made from your photo, in your type and your colours.' : 'In your type and your colours. Add photos and it uses yours.'}>
        This is you on Musa
      </Title>
      <Animated.View style={{ opacity: fade, transform: [{ scale }] }}>
        <View style={{ aspectRatio: 4 / 5, borderRadius: 24, overflow: 'hidden', backgroundColor: pal.colors[1] }}>
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
            <Thumb brand={brand} i={0} w="100%" h="100%" r={0} />
          </View>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '45%', backgroundColor: 'rgba(0,0,0,0.12)' }} />
          <Text
            style={{
              position: 'absolute',
              left: 22,
              right: 22,
              bottom: 26,
              fontFamily: font.family,
              fontSize: 28,
              lineHeight: 32,
              color: pal.colors[0],
              textShadowColor: 'rgba(0,0,0,0.25)',
              textShadowRadius: 10,
            }}
          >
            {hook}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12 }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: pal.colors[3] }} />
          <View style={{ flex: 1 }}>
            <Text style={[s.body, { fontSize: 14 }]}>{brand.igHandle ? `@${brand.igHandle.replace(/^@/, '')}` : brand.name || 'you'}</Text>
            <Text style={s.small} numberOfLines={1}>
              {brand.feel.join(' · ')}
            </Text>
          </View>
        </View>
      </Animated.View>
      <Text style={[s.sub, { textAlign: 'center' }]}>Musa makes a whole week of these. You just swipe to approve.</Text>
    </Screen>
  );
}

export function Away({ navigation }: P<'Away'>) {
  const { brand, set } = useBrand();
  const [mode, setMode] = useState(brand.away.mode);
  const [place, setPlace] = useState(brand.away.place);
  const opts = [
    { id: 'off' as const, name: 'Posting as normal', sub: 'Your week runs as planned.' },
    { id: 'travel' as const, name: "I'm travelling", sub: 'Musa plans your week around the trip.' },
    { id: 'pause' as const, name: 'Pause posting', sub: 'Nothing posts until you switch it back on.' },
  ];
  return (
    <Screen
      footer={
        <Button
          label="Save"
          disabled={mode === 'travel' && !place.trim()}
          onPress={() => {
            set({ away: { mode, place } });
            navigation.goBack();
          }}
        />
      }
    >
      <TopBar onBack={navigation.goBack} label="Holiday mode" />
      <Title sub="Life happens. Tell Musa and it adjusts your week.">Away this week?</Title>
      <View style={{ gap: 10 }}>
        {opts.map((o) => (
          <Option key={o.id} label={o.name} on={mode === o.id} onPress={() => setMode(o.id)} style={{ padding: 16, gap: 2 }}>
            <Text style={{ fontFamily: f.display, fontSize: 18, color: c.ink }}>{o.name}</Text>
            <Text style={s.small}>{o.sub}</Text>
          </Option>
        ))}
      </View>
      {mode === 'travel' ? (
        <Field label="Where are you going?" value={place} onChangeText={setPlace} placeholder="Bali" autoCapitalize="words" />
      ) : null}
      {mode === 'pause' ? (
        <Text style={s.sub}>Your approved posts stay saved. Pausing keeps your account safe too, as a gap is better than rushed posts.</Text>
      ) : null}
    </Screen>
  );
}

export function referCode(name: string) {
  const base = (name.trim().split(' ')[0] || 'MUSA').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'MUSA';
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 1296;
  return `${base}-${h.toString(36).toUpperCase().padStart(2, '0')}`;
}

export function Refer({ navigation }: P<'Refer'>) {
  const { brand } = useBrand();
  const code = referCode(brand.name);
  const [note, setNote] = useState('');
  const share = async () => {
    try {
      await Share.share({ message: `I've been using Musa to plan my Instagram. Use my code ${code} and we both get a month free.` });
    } catch {
      setNote('Sharing works in the iPhone app. For now, just tell them your code.');
    }
  };
  return (
    <Screen footer={<Button label="Share my code" onPress={share} />}>
      <TopBar onBack={navigation.goBack} label="Invite a friend" />
      <Title sub="When a friend joins with your code, you both get a month free.">Share Musa, get a month free</Title>
      <View style={{ borderRadius: 14, overflow: 'hidden', backgroundColor: c.stone }}>
        <Stripes height={22} />
        <View style={{ paddingVertical: 30, alignItems: 'center', gap: 8 }}>
          <Text style={s.eyebrow}>Your code</Text>
          <Text selectable style={{ fontFamily: f.display, fontSize: 32, letterSpacing: 6, color: c.red }}>
            {code}
          </Text>
        </View>
      </View>
      <View style={{ gap: 6 }}>
        <Text style={s.body}>How it works</Text>
        <Text style={s.sub}>1. They download Musa and enter your code.</Text>
        <Text style={s.sub}>2. When their free week ends and they stay, you both get a month free.</Text>
        <Text style={s.sub}>3. No limit. Five friends is five free months.</Text>
      </View>
      {note ? <Text style={[s.small, { textAlign: 'center' }]}>{note}</Text> : null}
    </Screen>
  );
}

function Row({ label, sub, onPress }: { label: string; sub?: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderTopWidth: 1, borderColor: c.line, minHeight: 44 }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: f.sans, fontSize: 15, color: c.ink }}>{label}</Text>
        {sub ? <Text style={s.small}>{sub}</Text> : null}
      </View>
      <Text style={{ fontFamily: f.sans, fontSize: 18, color: c.muted }}>›</Text>
    </Pressable>
  );
}

const PLAN_NAMES = { musa: 'Musa, monthly', musaYear: 'Musa, yearly', muse: 'Musa Muse' };

export function Settings({ navigation }: P<'Settings'>) {
  const { brand, set, reset } = useBrand();
  const [confirm, setConfirm] = useState(false);
  const away = brand.away.mode === 'pause' ? 'Paused' : brand.away.mode === 'travel' ? `Travelling: ${brand.away.place}` : 'Posting as normal';
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <TopBar onBack={navigation.goBack} label="You" />
        <View style={{ gap: 4 }}>
          <Text style={[s.h1, { fontSize: 34 }]}>{brand.name || 'You'}</Text>
          <Text style={s.small}>
            {[brand.niche, brand.city].filter(Boolean).join(' · ')}
            {brand.igConnected ? `  ·  @${brand.igHandle.replace(/^@/, '')}` : ''}
          </Text>
        </View>

        <View>
          <Text style={[s.eyebrow, { paddingBottom: 6 }]}>Your brand</Text>
          <Row label="Get to know me" sub="The more you answer, the more it sounds like you" onPress={() => navigation.navigate('KnowMe')} />
          <Row label="Look and feel" sub="Aesthetic, type, palette and feel" onPress={() => navigation.navigate('Aesthetic')} />
          <Row label="Holiday mode" sub={away} onPress={() => navigation.navigate('Away')} />
        </View>

        <View>
          <Text style={[s.eyebrow, { paddingBottom: 6 }]}>Posting</Text>
          <Toggle on={brand.autoPost} onPress={() => set({ autoPost: !brand.autoPost })} label="Post once I approve" />
          <Toggle
            on={brand.rampUp}
            onPress={() => set({ rampUp: !brand.rampUp })}
            label="Ease in safely"
            sub={brand.rampUp ? `Week ${Math.min(brand.accountWeek, 4)} of 4 of your build-up` : 'Full posting from day one'}
          />
          <Row label="Instagram" sub={brand.igConnected ? 'Connected' : 'Not connected yet'} onPress={() => navigation.navigate('Connect')} />
        </View>

        <View>
          <Text style={[s.eyebrow, { paddingBottom: 6 }]}>Plan</Text>
          <Row label={PLAN_NAMES[brand.plan]} sub="Change or cancel any time" onPress={() => navigation.navigate('Plans')} />
          <Row label="Invite a friend" sub="You both get a month free" onPress={() => navigation.navigate('Refer')} />
        </View>

        <View>
          <Text style={[s.eyebrow, { paddingBottom: 6 }]}>Privacy</Text>
          <Text style={[s.sub, { paddingBottom: 10 }]}>
            Your photos and answers are only used to make your posts. They're never sold, shared or used to train anyone else's content.
          </Text>
          <Row label="Privacy policy" onPress={() => {}} />
          <Row label="Terms" onPress={() => {}} />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              tap();
              setConfirm(true);
            }}
            style={{ paddingVertical: 16, borderTopWidth: 1, borderColor: c.line, minHeight: 44 }}
          >
            <Text style={{ fontFamily: f.sans, fontSize: 15, color: '#9A3B2E' }}>Delete my account and data</Text>
          </Pressable>
        </View>
      </Screen>

      {confirm ? (
        <View
          accessibilityViewIsModal
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(59,49,41,0.5)', justifyContent: 'flex-end' }}
        >
          <View style={{ backgroundColor: c.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40, gap: 14 }}>
            <Text style={[s.h2, { fontSize: 28 }]}>Delete everything?</Text>
            <Text style={s.sub}>
              This removes your photos, answers, plans and Instagram connection from Musa for good. Posts already on Instagram stay there. It can't be undone.
            </Text>
            <Button
              label="Delete my account"
              onPress={() => {
                resetPlan();
                reset();
                navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
              }}
            />
            <Button variant="text" label="Keep my account" onPress={() => setConfirm(false)} />
          </View>
        </View>
      ) : null}
    </View>
  );
}
