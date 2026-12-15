import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import type { Stack } from '../nav';
import { useBrand } from '../state';
import { c, f } from '../theme';
import { BASE_MAX_PER_DAY, KINDS, SLOTS } from '../plan';
import { Scene, Button, Field, Option, Progress, Screen, Title, Toggle, s, tap, Tag, Wordmark, Text } from '../ui';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;

function Step({ n, title, body, done, onHow }: { n: number; title: string; body: string; done?: boolean; onHow?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 14, paddingVertical: 14, borderTopWidth: 1, borderColor: c.line }}>
      <View
        style={{
          width: 30,
          height: 30,
          borderRadius: 15,
          borderWidth: 1,
          borderColor: c.ink,
          backgroundColor: done ? c.ink : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontFamily: f.sans, fontSize: 13, color: done ? c.cream : c.ink }}>{done ? '✓' : n}</Text>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.4, color: c.ink }}>{title}</Text>
        <Text style={s.sub}>{body}</Text>
        {onHow ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              tap();
              onHow();
            }}
            hitSlop={8}
            style={{ alignSelf: 'flex-start', marginTop: 6, paddingVertical: 7, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: c.ink }}
          >
            <Text style={{ fontFamily: f.wideBold, fontSize: 13, color: c.ink }}>Show me how</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function Check({ on, flip, label }: { on: boolean; flip: () => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      onPress={() => {
        tap();
        flip();
      }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 44, paddingBottom: 14, minHeight: 44 }}
    >
      <View style={{ width: 20, height: 20, borderRadius: 6, borderWidth: 1, borderColor: c.ink, backgroundColor: on ? c.ink : 'transparent' }} />
      <Text style={[s.body, { fontSize: 14 }]}>{label}</Text>
    </Pressable>
  );
}

export function Connect({ navigation }: P<'Connect'>) {
  const { brand, set } = useBrand();
  const [creator, setCreator] = useState(brand.igConnected);
  const [page, setPage] = useState(brand.igConnected);
  const handle = brand.igHandle.replace(/^@/, '');
  return (
    <Screen
      footer={
        brand.igConnected ? (
          <Button label="Continue" onPress={() => navigation.navigate('Moments')} />
        ) : (
          <>
            <Button
              label="Continue with Facebook"
              disabled={!creator || !page || !handle}
              onPress={() => set({ igConnected: true })}
            />
            <Button variant="text" label="I'll do this later" onPress={() => navigation.navigate('Moments')} />
          </>
        )
      }
    >
      <Progress label="Set up" step={1} total={3} onBack={navigation.goBack} />
      <Title sub="So Musa can post for you, your Instagram needs to be a free Creator account linked to a Facebook Page. Three steps, about five minutes, and you only do it once.">
        Connect Instagram
      </Title>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          tap();
          navigation.navigate('Guide', { part: 1 });
        }}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 18, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, padding: 16, transform: [{ scale: pressed ? 0.98 : 1 }] })}
      >
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.red, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: f.wideBold, fontSize: 18, color: c.cream }}>?</Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.4, color: c.ink }}>How to, step by step</Text>
          <Text style={s.small}>8 quick screens showing exactly where to tap.</Text>
        </View>
        <Text style={{ fontFamily: f.sansSemi, fontSize: 18, color: c.ink }}>›</Text>
      </Pressable>
      <View>
        <Step
          n={1}
          done={creator}
          title="Make your Instagram a Creator account"
          body="In Instagram: tap your photo, then the three lines top right, then Account type and tools, then Switch to professional account. Choose Creator. It's free, nothing changes for your followers, and you can switch back."
          onHow={() => navigation.navigate('Guide', { part: 1 })}
        />
        <Check on={creator} flip={() => setCreator(!creator)} label="Done, I'm on a Creator account" />
        <Step
          n={2}
          done={page}
          title="Link a Facebook Page"
          body="Instagram only lets apps post through a Facebook Page. In Instagram: tap Edit profile, then Page, then pick your Page or Create Facebook Page. A new, empty Page is fine. Nobody needs to see it."
          onHow={() => navigation.navigate('Guide', { part: 2 })}
        />
        <Check on={page} flip={() => setPage(!page)} label="Done, my Page is linked" />
        <Step
          n={3}
          done={brand.igConnected}
          title="Tap Continue with Facebook"
          body="Log in, pick your Page and Instagram account, and allow everything Musa asks for. That's how Musa can post and add music to your reels. Musa never sees your password, and you can disconnect any time."
          onHow={() => navigation.navigate('Guide', { part: 3 })}
        />
      </View>
      {brand.igConnected ? (
        <View style={{ borderRadius: 18, backgroundColor: c.paper, padding: 16, gap: 4 }}>
          <Text style={s.eyebrow}>Connected</Text>
          <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: c.ink }}>@{handle}</Text>
          <Text style={s.small}>Preview only. The real login comes once Meta approves the app.</Text>
        </View>
      ) : (
        <Field
          label="Your Instagram handle"
          value={brand.igHandle}
          onChangeText={(igHandle) => set({ igHandle })}
          placeholder="@sofiarae"
          autoCapitalize="none"
          autoCorrect={false}
        />
      )}
    </Screen>
  );
}

export function Moments({ navigation }: P<'Moments'>) {
  const { brand, set } = useBrand();
  const [busy, setBusy] = useState(false);

  const pick = async () => {
    setBusy(true);
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsMultipleSelection: true,
        selectionLimit: 60,
        quality: 0.8,
      });
      if (!res.canceled) {
        const added = res.assets.map((a) => ({
          uri: a.uri,
          type: (a.type === 'video' ? 'video' : 'image') as 'image' | 'video',
          duration: a.duration,
        }));
        set({ moments: [...brand.moments, ...added] });
      }
    } finally {
      setBusy(false);
    }
  };

  const n = brand.moments.length;
  const cells = n ? brand.moments : Array.from({ length: 9 }, () => null);
  return (
    <Screen
      footer={
        n ? (
          <Button label={`Add ${n} to my library`} onPress={() => navigation.navigate('Rhythm')} />
        ) : (
          <>
            <Button label={busy ? 'Opening...' : 'Choose from camera roll'} disabled={busy} onPress={pick} />
            <Button variant="text" label="Skip for now" onPress={() => navigation.navigate('Rhythm')} />
          </>
        )
      }
    >
      <Progress label="Set up" step={2} total={3} onBack={navigation.goBack} />
      <Title sub="Straight from your phone. Musa sorts them by scene, outfit and light.">Add your moments</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {cells.map((m, i) =>
          m ? (
            <View key={m.uri + i} style={{ width: '32%', aspectRatio: 0.8, borderRadius: 18, overflow: 'hidden', backgroundColor: c.sand }}>
              <Image source={{ uri: m.uri }} style={{ width: '100%', height: '100%' }} resizeMode="cover" accessibilityLabel={m.type === 'video' ? 'Video' : 'Photo'} />
              {m.type === 'video' ? (
                <Text style={{ position: 'absolute', right: 6, bottom: 6, fontFamily: f.sans, fontSize: 11, color: c.cream }}>
                  {m.duration ? `0:${String(Math.round(m.duration / 1000)).padStart(2, '0')}` : 'Video'}
                </Text>
              ) : null}
            </View>
          ) : (
            <View key={i} style={{ width: '32%', aspectRatio: 0.8 }}>
              <Scene radius={12} inset={0.26} top={i % 2 ? c.sand : c.card} bottom={i % 3 ? c.stone : c.sand} />
            </View>
          ),
        )}
      </View>
      {n ? (
        <Button variant="outline" label="Add more" onPress={pick} />
      ) : (
        <Text style={[s.small, { textAlign: 'center' }]}>Aim for 20 or more photos and clips for a full first week.</Text>
      )}
      <Toggle
        on={brand.autoAdd}
        onPress={() => set({ autoAdd: !brand.autoAdd })}
        label="Auto-add new photos and videos each week"
        sub="Only the ones you pick from new uploads, never your whole roll."
      />
    </Screen>
  );
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function Rhythm({ navigation }: P<'Rhythm'>) {
  const { brand, set } = useBrand();
  const perWeek = brand.days.filter(Boolean).length * brand.perDay;
  return (
    <Screen footer={<Button label="Plan my first week" disabled={perWeek === 0} onPress={() => navigation.navigate('FirstPost')} />}>
      <Progress label="Set up" step={3} total={3} onBack={navigation.goBack} />
      <Title sub={`${perWeek} posts a week once you're up to speed. You approve every one before it goes out.`}>Your posting rhythm</Title>
      <View style={{ gap: 10 }}>
        <Text style={s.eyebrow}>Days</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {DAYS.map((d, i) => {
            const on = brand.days[i];
            return (
              <Pressable
                key={i}
                accessibilityRole="checkbox"
                accessibilityLabel={DAY_NAMES[i]}
                accessibilityState={{ checked: on }}
                onPress={() => {
                  tap();
                  set({ days: brand.days.map((x, j) => (j === i ? !x : x)) });
                }}
                style={{ width: 44, height: 44, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.sand : c.card, borderWidth: 1.5, borderColor: on ? c.ink : 'transparent' }}
              >
                <Text style={{ fontFamily: on ? f.sansSemi : f.sans, fontSize: 14, color: c.ink }}>{d}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <Text style={s.eyebrow}>Each day</Text>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end' }}>
          {[1, 2].map((n) => (
            <Option
              key={n}
              label={`${n} a day`}
              on={brand.perDay === n}
              onPress={() => set({ perDay: n })}
              style={{ flex: 1, height: 64, paddingVertical: 0, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: c.ink }}>{n}</Text>
              <Text style={s.small}>{n === 1 ? 'post' : 'posts'}</Text>
            </Option>
          ))}
          {/* 3 and 4 a day sit together in one red bubble: they come with the Muse plan. */}
          <View style={{ flex: 2, gap: 6 }}>
            <Text style={{ fontFamily: f.sansSemi, fontSize: 11, letterSpacing: 0.6, color: c.red, textAlign: 'center' }}>Available in the Muse plan</Text>
            <View style={{ flexDirection: 'row', height: 64, borderRadius: 999, backgroundColor: c.red, padding: 5, gap: 5 }}>
              {[3, 4].map((n) => {
                const on = brand.perDay === n;
                return (
                  <Pressable
                    key={n}
                    accessibilityRole="button"
                    accessibilityLabel={`${n} a day, Muse plan`}
                    accessibilityState={{ selected: on }}
                    onPress={() => {
                      tap();
                      set({ perDay: n, plan: 'muse' });
                    }}
                    style={{ flex: 1, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.paper : 'transparent' }}
                  >
                    <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: on ? c.red : c.paper }}>{n}</Text>
                    <Text style={[s.small, { color: on ? c.red : c.paper }]}>posts</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
        <Text style={s.small}>Musa posts up to {BASE_MAX_PER_DAY} a day. Musa Muse goes up to 4.</Text>
        <View style={{ gap: 12, paddingTop: 4 }}>
          <Text style={s.eyebrow}>What each post is</Text>
          {SLOTS.slice(0, brand.perDay).map((sl, k) => {
            const kind = brand.slotKinds[k] ?? sl.kind;
            return (
              <View key={sl.time} style={{ gap: 8 }}>
                <Text style={[s.body, { fontSize: 14, fontFamily: f.sansSemi }]}>Post {k + 1} · {sl.time}</Text>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  {KINDS.map((kd) => {
                    const on = kind === kd;
                    return (
                      <Pressable
                        key={kd}
                        accessibilityRole="button"
                        accessibilityState={{ selected: on }}
                        onPress={() => {
                          tap();
                          const next = [...brand.slotKinds];
                          next[k] = kd;
                          set({ slotKinds: next });
                        }}
                        style={{ flex: 1, minHeight: 40, borderRadius: 999, borderWidth: 1, borderColor: on ? c.ink : c.line, backgroundColor: on ? c.sand : c.card, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 }}
                      >
                        <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: on ? f.sansSemi : f.sans, fontSize: 13, color: c.ink }}>
                          {kd === 'Image with text' ? 'Image + text' : kd}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>
      </View>
      <View>
        <Toggle
          on={brand.bestTimes}
          onPress={() => set({ bestTimes: !brand.bestTimes })}
          label="Best times for me"
          sub="Musa moves posts to when your followers are online"
        />
        <Toggle
          on={brand.autoPost}
          onPress={() => set({ autoPost: !brand.autoPost })}
          label="Post once I approve"
          sub="No more reminders to hit share"
        />
        <Toggle
          on={brand.trialReels}
          onPress={() => set({ trialReels: !brand.trialReels })}
          label="Trial reels"
          sub="Test new hooks on people who don't follow you yet. Musa Muse plan."
        />
      </View>
      {/* Ease in and its four-week plan sit in one red bubble so they read as one thing. */}
      <View style={{ borderRadius: 22, backgroundColor: c.red, padding: 16, gap: 14 }}>
        <Toggle
          light
          on={brand.rampUp}
          onPress={() => set({ rampUp: !brand.rampUp })}
          label="Ease in safely"
          sub="Start with 1 post a day and build up over four weeks, so Instagram sees steady growth, not a sudden burst."
        />
        {brand.rampUp && brand.perDay > 1 ? (
          <View style={{ borderRadius: 14, backgroundColor: c.paper, padding: 14, gap: 8 }}>
            <Text style={s.eyebrow}>Your first month</Text>
            {[1, 2, 3, 4].map((w) => (
              <View key={w} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={[s.body, { fontSize: 14 }]}>Week {w}</Text>
                <Text style={s.small}>{Math.min(brand.perDay, [1, 1, 2, 4][w - 1])} a day</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

// Muse goes first: it's the plan we want people to pick.
const plans = [
  {
    id: 'muse' as const,
    name: 'Musa Muse',
    tag: 'The full team',
    line: 'Make me famous',
    price: '$59.99',
    per: ' / month',
    points: [
      'Everything in Musa, turned all the way up',
      'Up to 4 posts a day',
      'Trial reels that test new hooks on people who don\'t follow you yet',
      'Unlimited Talk to Musa, by voice or text',
      'Voice memos and notes turned into brand facts you confirm',
      'Deeper follow-up questions on your values, story and how you think',
      'A voice that keeps learning, so every post sounds more like you',
      'Priority edits and first access to new features',
    ],
  },
  {
    id: 'musa' as const,
    name: 'Musa',
    tag: 'Start here',
    line: 'Kickstart my Insta',
    price: '$29.99',
    per: ' / month',
    points: ['Up to 2 posts a day', 'Your brand, built with you', 'A full week planned, written and edited for you', 'Hooks, captions and trending audio', 'Auto posting and a weekly report'],
  },
  {
    id: 'musaYear' as const,
    name: 'Musa yearly',
    tag: 'Most value',
    line: 'This year is my year',
    price: '$249',
    per: ' / year',
    points: ['Everything in Musa, all year round', 'Works out at $20.75 a month', 'Save $110 on paying monthly'],
  },
];

export function Plans({ navigation }: P<'Plans'>) {
  const { brand, set } = useBrand();
  return (
    <Screen
      footer={
        <>
          <Button
            label={brand.onboarded ? 'Save my plan' : 'Start free week'}
            onPress={() => {
              if (brand.onboarded) return navigation.goBack();
              set({ onboarded: true });
              navigation.reset({ index: 0, routes: [{ name: 'Week' }] });
            }}
          />
          <Text style={[s.small, { textAlign: 'center' }]}>Prices in AUD. You won't be charged until day 8. Cancel any time.</Text>
        </>
      }
    >
      <View style={{ alignItems: 'center' }}>
        <Wordmark size={26} />
      </View>
      <Title center sub="7 days free, then pick what suits you.">Your first week is on us</Title>
      <View style={{ gap: 12 }}>
        {plans.map((p) => {
          const on = brand.plan === p.id;
          const top = p.id === 'muse';
          const fg = top ? c.paper : c.ink;
          const soft = top ? 'rgba(248,245,239,0.82)' : c.muted;
          return (
            <Option
              key={p.id}
              label={p.name}
              on={on}
              onPress={() => set(p.id === 'muse' ? { plan: p.id } : { plan: p.id, perDay: Math.min(brand.perDay, BASE_MAX_PER_DAY) })}
              style={{
                padding: top ? 20 : 16,
                paddingHorizontal: top ? 20 : 18,
                gap: top ? 14 : 10,
                borderRadius: top ? 24 : 18,
                backgroundColor: top ? c.red : on ? c.stone : c.card,
                borderWidth: top ? 3 : 1,
                borderColor: on ? c.ink : top ? c.red : 'transparent',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ gap: 6, flex: 1 }}>
                  <Tag color={top ? c.paper : c.ink} ink={top ? c.red : undefined}>{p.tag}</Tag>
                  <Text style={{ fontFamily: f.display, fontSize: top ? 30 : 20, letterSpacing: top ? -0.9 : -0.5, color: fg }}>{p.name}</Text>
                  <Text style={{ fontFamily: f.sansSemi, fontSize: top ? 17 : 15, color: soft }}>{p.line}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 8 }}>
                  <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: top ? c.paper : on ? c.ink : c.line, backgroundColor: on ? (top ? c.paper : c.ink) : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                    {on ? <Text style={{ fontFamily: f.sansSemi, fontSize: 13, lineHeight: 16, color: top ? c.red : c.paper }}>✓</Text> : null}
                  </View>
                  <Text style={{ fontFamily: top ? f.sansSemi : f.sans, fontSize: top ? 18 : 15, color: fg }}>
                    {p.price}
                    <Text style={{ fontFamily: f.sans, fontSize: 12, color: soft }}>{p.per}</Text>
                  </Text>
                </View>
              </View>
              <View style={{ gap: top ? 6 : 4 }}>
                {p.points.map((pt) => (
                  <View key={pt} style={{ flexDirection: 'row', gap: 10 }}>
                    <Text style={{ color: top ? c.paper : c.red }}>—</Text>
                    <Text style={{ flex: 1, fontFamily: f.sans, fontSize: top ? 14 : 13, lineHeight: top ? 19 : 18, color: fg }}>{pt}</Text>
                  </View>
                ))}
              </View>
            </Option>
          );
        })}
      </View>
    </Screen>
  );
}
