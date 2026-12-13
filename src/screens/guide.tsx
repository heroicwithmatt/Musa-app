import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Line, Path } from 'react-native-svg';
import type { Stack } from '../nav';
import { c, f } from '../theme';
import { Button, Rise, s, tap } from '../ui';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;

// A drawn phone screen standing in for a real screenshot. One spot is ringed in red: that's where to tap.
type Mock = {
  header: string;
  rows: string[];
  tap?: number; // row index to ring
  tapCorner?: boolean; // ring the menu icon top right
  tapButton?: string; // ring a button under the rows
  profile?: boolean; // show a profile header
};

type GuideStep = { part: 1 | 2 | 3; title: string; body: string; mock: Mock };

export const GUIDE: GuideStep[] = [
  {
    part: 1,
    title: 'Open your profile',
    body: 'Open Instagram and tap your photo in the bottom right. Then tap the three lines in the top right corner.',
    mock: { header: 'yourname', rows: [], tapCorner: true, profile: true },
  },
  {
    part: 1,
    title: 'Find Account type and tools',
    body: 'Scroll down the menu until you see "Account type and tools" and tap it.',
    mock: { header: 'Settings and activity', rows: ['Saved', 'Archive', 'Your activity', 'Notifications', 'Account type and tools', 'Help'], tap: 4 },
  },
  {
    part: 1,
    title: 'Switch to professional',
    body: 'Tap "Switch to professional account". It is free and you can switch back any time.',
    mock: { header: 'Account type and tools', rows: ['Switch to professional account', 'Verification', 'Supervision'], tap: 0 },
  },
  {
    part: 1,
    title: 'Pick a category, then Creator',
    body: 'Pick the category closest to what you post, for example Digital creator. When it asks what best describes you, pick Creator, not Business.',
    mock: { header: 'What best describes you?', rows: ['Creator', 'Business'], tap: 0, tapButton: 'Next' },
  },
  {
    part: 2,
    title: 'Go to Edit profile',
    body: 'Back on your profile, tap "Edit profile".',
    mock: { header: 'yourname', rows: [], tapButton: 'Edit profile', profile: true },
  },
  {
    part: 2,
    title: 'Tap Page',
    body: 'Scroll to "Public business information" and tap "Page".',
    mock: { header: 'Edit profile', rows: ['Name', 'Username', 'Bio', 'Links', 'Public business information', 'Page'], tap: 5 },
  },
  {
    part: 2,
    title: 'Connect or create a Page',
    body: 'Already have a Facebook Page? Pick it. If not, tap "Create Facebook Page". A brand new Page is fine. Nobody needs to see it, Instagram just needs it to allow posting.',
    mock: { header: 'Connect a Facebook Page', rows: ['Your Pages', 'Create Facebook Page'], tap: 1, tapButton: 'Done' },
  },
  {
    part: 3,
    title: 'Come back to Musa',
    body: 'Tick both boxes in Musa, add your handle and tap "Continue with Facebook". Log in, choose your Page and Instagram account, and allow everything Musa asks for. That is it.',
    mock: { header: 'Musa', rows: ['Creator account', 'Facebook Page linked', '@yourname'], tapButton: 'Continue with Facebook' },
  },
];

const PART = { 1: 'Switch to Creator', 2: 'Link a Facebook Page', 3: 'Connect Musa' } as const;

function Ring({ children, on }: { children: React.ReactNode; on: boolean }) {
  return (
    <View style={{ borderRadius: 12, borderWidth: on ? 2.5 : 0, borderColor: c.red, padding: on ? 2 : 4.5 }}>
      {children}
      {on ? (
        <View style={{ position: 'absolute', right: -6, top: -10, backgroundColor: c.red, borderRadius: 999, paddingHorizontal: 7, paddingVertical: 2 }}>
          <Text style={{ fontFamily: f.wideBold, fontSize: 10, color: c.cream }}>Tap</Text>
        </View>
      ) : null}
    </View>
  );
}

function Phone({ m }: { m: Mock }) {
  const grey = '#E7E7E7';
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{ alignSelf: 'center', width: 200, height: 360, borderRadius: 30, borderWidth: 6, borderColor: c.ink, backgroundColor: '#FFFFFF', overflow: 'hidden', paddingHorizontal: 12, paddingTop: 22, gap: 10 }}
    >
      <View style={{ position: 'absolute', top: 6, alignSelf: 'center', width: 60, height: 14, borderRadius: 7, backgroundColor: c.ink }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
        <Text numberOfLines={1} style={{ fontFamily: f.sansSemi, fontSize: 13, color: '#111', flex: 1 }}>{m.header}</Text>
        {m.profile ? (
          <Ring on={!!m.tapCorner}>
            <Svg width={20} height={20} viewBox="0 0 24 24" stroke="#111" strokeWidth={2}>
              <Line x1="4" y1="7" x2="20" y2="7" />
              <Line x1="4" y1="12" x2="20" y2="12" />
              <Line x1="4" y1="17" x2="20" y2="17" />
            </Svg>
          </Ring>
        ) : null}
      </View>
      {m.profile ? (
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: grey }} />
            <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-around' }}>
              {['Posts', 'Followers', 'Following'].map((x) => (
                <View key={x} style={{ alignItems: 'center' }}>
                  <View style={{ width: 18, height: 8, borderRadius: 2, backgroundColor: '#CFCFCF' }} />
                  <Text style={{ fontFamily: f.sans, fontSize: 8, color: '#555', marginTop: 3 }}>{x}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={{ height: 8, width: '60%', borderRadius: 2, backgroundColor: grey }} />
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {['Edit profile', 'Share profile'].map((x) => (
              <View key={x} style={{ flex: 1 }}>
                <Ring on={m.tapButton === x}>
                  <View style={{ backgroundColor: '#EFEFEF', borderRadius: 8, paddingVertical: 7, alignItems: 'center' }}>
                    <Text style={{ fontFamily: f.sansSemi, fontSize: 10, color: '#111' }}>{x}</Text>
                  </View>
                </Ring>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 2, marginTop: 6 }}>
            {Array.from({ length: 9 }, (_, i) => (
              <View key={i} style={{ width: '32.5%', aspectRatio: 1, backgroundColor: i % 2 ? '#EDEDED' : '#E2E2E2' }} />
            ))}
          </View>
        </View>
      ) : (
        <View style={{ gap: 4, marginTop: 4 }}>
          {m.rows.map((r, i) => (
            <Ring key={r} on={m.tap === i}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, paddingHorizontal: 4 }}>
                <View style={{ width: 18, height: 18, borderRadius: 5, backgroundColor: grey }} />
                <Text style={{ flex: 1, fontFamily: m.tap === i ? f.sansSemi : f.sans, fontSize: 12, color: '#111' }}>{r}</Text>
                <Svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={2.5}>
                  <Path d="M9 5l7 7-7 7" />
                </Svg>
              </View>
            </Ring>
          ))}
          {m.tapButton && !m.profile ? (
            <View style={{ marginTop: 10 }}>
              <Ring on>
                <View style={{ backgroundColor: '#0095F6', borderRadius: 8, paddingVertical: 9, alignItems: 'center' }}>
                  <Text style={{ fontFamily: f.sansSemi, fontSize: 11, color: '#FFF' }}>{m.tapButton}</Text>
                </View>
              </Ring>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
}

export function Guide({ navigation, route }: P<'Guide'>) {
  const inset = useSafeAreaInsets();
  const start = Math.max(0, GUIDE.findIndex((g) => g.part === (route.params?.part ?? 1)));
  const [i, setI] = useState(start);
  const step = GUIDE[i];
  const last = i === GUIDE.length - 1;
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: inset.top + 12, paddingHorizontal: 24, paddingBottom: inset.bottom + 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={s.eyebrow}>
          Part {step.part} · {PART[step.part]}
        </Text>
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} hitSlop={10} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={[s.body, { fontFamily: f.sansSemi }]}>Close</Text>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', gap: 4, marginTop: 6 }}>
        {GUIDE.map((_, n) => (
          <View key={n} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: n <= i ? c.red : c.line }} />
        ))}
      </View>
      <ScrollView style={{ flex: 1, marginTop: 18 }} contentContainerStyle={{ paddingBottom: 16 }}>
      <Rise key={i} style={{ gap: 16 }}>
        <Phone m={step.mock} />
        <View style={{ gap: 8 }}>
          <Text style={s.eyebrow}>
            Step {i + 1} of {GUIDE.length}
          </Text>
          <Text accessibilityRole="header" style={[s.h2, { fontSize: 24, lineHeight: 28 }]}>
            {step.title}
          </Text>
          <Text style={[s.sub, { fontSize: 15, lineHeight: 22 }]}>{step.body}</Text>
        </View>
      </Rise>
      </ScrollView>
      <View style={{ flexDirection: 'row', gap: 10, paddingTop: 8 }}>
        {i > 0 ? (
          <View style={{ flex: 1 }}>
            <Button variant="outline" label="Back" onPress={() => setI(i - 1)} />
          </View>
        ) : null}
        <View style={{ flex: 2 }}>
          <Button
            label={last ? 'Got it' : 'Next'}
            onPress={() => {
              tap();
              if (last) navigation.goBack();
              else setI(i + 1);
            }}
          />
        </View>
      </View>
      <Text style={[s.small, { textAlign: 'center', marginTop: 10 }]}>Instagram moves things around now and then. If a button looks different, look for the same words.</Text>
    </View>
  );
}

