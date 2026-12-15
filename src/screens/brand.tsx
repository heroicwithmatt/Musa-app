import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CREATORS, type CreatorWeek } from '../creators';
import { LiveCover } from './live';
import type { Stack } from '../nav';
import { useBrand } from '../state';
import { c, f, paletteGroups, palettes } from '../theme';
import { AddOwn, Button, Chip, Field, Option, Progress, Rise, Screen, Title, Wordmark, s, tap, Text } from '../ui';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;
const TOTAL = 6;

export function Welcome({ navigation }: P<'Welcome'>) {
  const [open, setOpen] = useState<CreatorWeek | null>(null);
  return (
    <Screen
      footer={
        <>
          <Button label="Begin" onPress={() => navigation.navigate('Aesthetic')} />
          <Button variant="text" label="I already have an account" onPress={() => navigation.navigate('Week')} />
        </>
      }
    >
      <View style={{ alignItems: 'center', gap: 10, paddingTop: 12 }}>
        <Wordmark size={56} />
        <Text style={{ fontFamily: f.display, fontSize: 22, letterSpacing: -0.3, color: c.ink, textAlign: 'center' }}>The Instagram team you never hired.</Text>
      </View>
      <View style={{ gap: 12 }}>
        <View style={{ gap: 4 }}>
          <Text style={s.eyebrow}>A week Musa made</Text>
          <Text style={{ fontFamily: f.display, fontSize: 18, letterSpacing: -0.3, color: c.ink }}>Pick a creator, see their week</Text>
          <Text style={s.small}>Six posts each, all in their own style. Tap a name to open it.</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {CREATORS.map((x) => (
            <Pressable
              key={x.id}
              accessibilityRole="button"
              accessibilityLabel={`See ${x.name}'s week`}
              onPress={() => {
                tap();
                setOpen(x);
              }}
              style={({ pressed }) => ({ width: '48%', flexGrow: 1, aspectRatio: 1, borderRadius: 18, overflow: 'hidden', backgroundColor: '#2A2724', transform: [{ scale: pressed ? 0.97 : 1 }] })}
            >
              <Image source={x.cover} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" />
              <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(20,18,16,0.38)' }} />
              <View style={{ flex: 1, justifyContent: 'space-between', padding: 12 }}>
                <Image source={x.avatar} style={{ width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#F8F5EF' }} accessibilityIgnoresInvertColors />
                <View style={{ gap: 2 }}>
                  <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.3, color: '#fff' }} numberOfLines={2}>{x.name}</Text>
                  <Text style={{ fontFamily: f.sans, fontSize: 11, color: 'rgba(255,255,255,0.82)' }} numberOfLines={1}>{x.niche}</Text>
                  <Text style={{ fontFamily: f.sansSemi, fontSize: 11, color: '#fff', marginTop: 6 }}>See their week  →</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
      <Text style={[s.sub, { textAlign: 'center', fontSize: 15 }]}>
        Musa plans, writes, edits and posts your week, in your voice. You just live and film.
      </Text>
      <WeekSheet
        creator={open}
        onClose={() => setOpen(null)}
        onStart={() => {
          setOpen(null);
          navigation.navigate('Aesthetic');
        }}
      />
    </Screen>
  );
}

const kindOf = (x: CreatorWeek['posts'][number]) => (x.sample.play?.kind === 'carousel' ? 'Carousel' : 'B-roll reel');

/** One creator's week, popped open over the welcome screen. No new page. */
function WeekSheet({ creator, onClose, onStart }: { creator: CreatorWeek | null; onClose: () => void; onStart: () => void }) {
  const inset = useSafeAreaInsets();
  return (
    <Modal visible={!!creator} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'rgba(20,18,16,0.4)', alignItems: 'center' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 440, marginTop: inset.top + 18, backgroundColor: c.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' }}>
          {creator ? (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 14, borderBottomWidth: 1, borderColor: c.line }}>
                <Image source={creator.avatar} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.stone }} accessibilityIgnoresInvertColors />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: c.ink }} numberOfLines={1}>{creator.name}</Text>
                  <Text style={[s.small, { fontSize: 12 }]} numberOfLines={1}>{creator.handle}  ·  {creator.niche}</Text>
                </View>
                <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} hitSlop={12} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.stone, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: f.sansSemi, fontSize: 16, color: c.ink }}>✕</Text>
                </Pressable>
              </View>
              <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: inset.bottom + 24, gap: 16 }}>
                <View style={{ gap: 4 }}>
                  <Text style={s.eyebrow}>Their week, made by Musa</Text>
                  <Text style={s.small}>3 carousels and 3 reels. Reels play on their own, swipe or tap the carousels.</Text>
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                  {creator.posts.map((x) => (
                    <View key={x.when} style={{ width: '48%', flexGrow: 1, gap: 6 }}>
                      <LiveCover sample={x.sample} />
                      <Text style={[s.small, { fontSize: 11 }]}>
                        <Text style={{ fontFamily: f.sansSemi, color: c.ink }}>{x.when}</Text>  ·  {kindOf(x)}
                      </Text>
                    </View>
                  ))}
                </View>
                <Button label="Make my week like this" onPress={onStart} />
              </ScrollView>
            </>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

// Ordered from the most neutral (what most people pick) to the most colourful.
// Each aesthetic is a photo graded in that look, and comes with a palette that suits it.
const aesthetics = [
  { name: 'Clean and minimal', img: require('../../assets/aesthetics/clean.jpg'), palette: 'cream' },
  { name: 'Quiet luxury', img: require('../../assets/aesthetics/luxury.jpg'), palette: 'oat' },
  { name: 'Black and white', img: require('../../assets/aesthetics/bw.jpg'), palette: 'blush' },
  { name: 'Fresh and natural', img: require('../../assets/aesthetics/fresh.jpg'), palette: 'cream' },
  { name: 'Old money', img: require('../../assets/aesthetics/oldmoney.jpg'), palette: 'forest' },
  { name: 'Dark and moody', img: require('../../assets/aesthetics/moody.jpg'), palette: 'midnight' },
  { name: 'Coastal calm', img: require('../../assets/aesthetics/coastal.jpg'), palette: 'sea' },
  { name: 'Gym and grind', img: require('../../assets/aesthetics/gym.jpg'), palette: 'concrete' },
  { name: 'Earthy', img: require('../../assets/aesthetics/earthy.jpg'), palette: 'terracotta' },
  { name: 'Outdoors', img: require('../../assets/aesthetics/outdoors.jpg'), palette: 'olive' },
  { name: 'Surf', img: require('../../assets/aesthetics/surf.jpg'), palette: 'sea' },
  { name: 'Golden hour', img: require('../../assets/aesthetics/golden.jpg'), palette: 'citrus' },
  { name: 'Soft and light', img: require('../../assets/aesthetics/soft.jpg'), palette: 'rose' },
  { name: 'Wine bar', img: require('../../assets/aesthetics/wine.jpg'), palette: 'cherry' },
  { name: 'Streetwear', img: require('../../assets/aesthetics/street.jpg'), palette: 'sand' },
  { name: 'City night', img: require('../../assets/aesthetics/night.jpg'), palette: 'midnight' },
];

export function Aesthetic({ navigation }: P<'Aesthetic'>) {
  const { brand, set } = useBrand();
  return (
    <Screen footer={<Button label="Continue" onPress={() => navigation.navigate('Fonts')} />}>
      <Progress label="Build your brand" step={1} total={TOTAL} onBack={navigation.goBack} />
      <Title sub="This is the mood of your page. Musa edits every photo and video in this style, so your posts look like they belong together. You pick your exact colours on a later page.">What's your aesthetic?</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
        {aesthetics.map((a) => (
          <Option
            key={a.name}
            label={a.name}
            on={brand.aesthetic === a.name}
            onPress={() => set({ aesthetic: a.name, palette: a.palette })}
            style={{ width: '47%', flexGrow: 1, padding: 8, gap: 10 }}
          >
            <Image source={a.img} resizeMode="cover" style={{ width: '100%', height: 124, borderRadius: 12 }} />
            <Text style={{ fontFamily: f.display, fontSize: 16, letterSpacing: -0.4, color: c.ink, paddingHorizontal: 6, paddingBottom: 4 }}>
              {a.name}
            </Text>
          </Option>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {brand.aesthetic && !aesthetics.some((a) => a.name === brand.aesthetic) ? (
          <Chip label={brand.aesthetic} on onPress={() => set({ aesthetic: '' })} />
        ) : null}
        <AddOwn placeholder="Describe your aesthetic" onAdd={(v) => set({ aesthetic: v })} />
      </View>
    </Screen>
  );
}

export const fonts = [
  { id: 'cover', name: 'Cover', family: 'Advercase-Regular', head: 'Advercase-Bold', sub: 'CormorantGaramond_400Regular_Italic', size: 26, spacing: 0 },
  { id: 'editorial', name: 'Editorial', family: 'CormorantGaramond_400Regular', head: 'CormorantGaramond_700Bold', sub: 'CormorantGaramond_400Regular_Italic', size: 30, spacing: 0 },
  { id: 'airy', name: 'Thin and airy', family: 'Italiana_400Regular', head: 'Italiana_400Regular', sub: 'CormorantGaramond_300Light_Italic', size: 28, spacing: 1 },
  { id: 'fashion', name: 'High fashion', family: 'BodoniModa_400Regular', head: 'BodoniModa_700Bold', sub: 'BodoniModa_400Regular_Italic', size: 26, spacing: 0 },
  { id: 'modern', name: 'Clean and modern', family: f.sansLight, head: 'InterTight_600SemiBold', sub: 'InterTight_400Regular_Italic', size: 26, spacing: 0 },
  { id: 'bold', name: 'Bold and tight', family: 'InterTight_800ExtraBold', head: 'InterTight_800ExtraBold', sub: 'InterTight_400Regular_Italic', size: 26, spacing: -1 },
  { id: 'strong', name: 'Strong and condensed', family: 'Oswald_500Medium', head: 'Oswald_700Bold', sub: 'InterTight_400Regular_Italic', size: 28, spacing: 0 },
  { id: 'romantic', name: 'Romantic italic', family: 'PlayfairDisplay_400Regular_Italic', head: 'PlayfairDisplay_700Bold_Italic', sub: 'PlayfairDisplay_400Regular_Italic', size: 28, spacing: 0 },
  { id: 'soft', name: 'Soft italic', family: 'CormorantGaramond_400Regular_Italic', head: 'CormorantGaramond_700Bold_Italic', sub: 'CormorantGaramond_300Light_Italic', size: 30, spacing: 0 },
  { id: 'classic', name: 'Classic serif', family: 'DMSerifDisplay_400Regular', head: 'DMSerifDisplay_400Regular', sub: 'DMSerifDisplay_400Regular_Italic', size: 27, spacing: 0 },
  { id: 'glossy', name: 'Big and glossy', family: 'AbrilFatface_400Regular', head: 'AbrilFatface_400Regular', sub: 'PlayfairDisplay_400Regular_Italic', size: 26, spacing: 0 },
  { id: 'deco', name: 'Light and elegant', family: 'JosefinSans_300Light', head: 'JosefinSans_700Bold', sub: 'JosefinSans_300Light_Italic', size: 26, spacing: 0.5 },
  { id: 'friendly', name: 'Round and friendly', family: 'Poppins_600SemiBold', head: 'Poppins_700Bold', sub: 'Poppins_400Regular_Italic', size: 24, spacing: -0.5 },
  { id: 'poster', name: 'Poster caps', family: 'BebasNeue_400Regular', head: 'BebasNeue_400Regular', sub: 'InterTight_400Regular_Italic', size: 32, spacing: 0.5 },
  { id: 'heavy', name: 'Heavy headline', family: 'ArchivoBlack_400Regular', head: 'ArchivoBlack_400Regular', sub: 'InterTight_400Regular_Italic', size: 23, spacing: -0.5 },
  { id: 'typewriter', name: 'Typewriter', family: 'SpaceMono_400Regular', head: 'SpaceMono_700Bold', sub: 'SpaceMono_400Regular_Italic', size: 21, spacing: -0.5 },
  { id: 'hand', name: 'Handwritten', family: 'Caveat_600SemiBold', head: 'Caveat_700Bold', sub: 'Caveat_400Regular', size: 32, spacing: 0 },
];

export function Fonts({ navigation }: P<'Fonts'>) {
  const { brand, set } = useBrand();
  return (
    <Screen footer={<Button label="Continue" onPress={() => navigation.navigate('Palette')} />}>
      <Progress label="Build your brand" step={2} total={TOTAL} onBack={navigation.goBack} />
      <Title sub="This sets the words on every post, so choose the one that sounds like you.">Pick your type</Title>
      <View style={{ gap: 10 }}>
        {fonts.map((t) => (
          <Option
            key={t.id}
            label={t.name}
            on={brand.font === t.id}
            onPress={() => set({ font: t.id })}
            style={{ paddingVertical: 18, paddingHorizontal: 18, gap: 4 }}
          >
            <Text style={{ fontFamily: t.head, fontSize: t.size, lineHeight: t.size * 1.18, letterSpacing: t.spacing, color: c.ink }}>
              The Instagram team you never hired.
            </Text>
            <Text style={{ fontFamily: t.sub, fontSize: Math.round(t.size * 0.62), lineHeight: Math.round(t.size * 0.62 * 1.35), color: c.muted, marginTop: 2, marginBottom: 6 }}>
              Musa plans, writes and posts your week.
            </Text>
            <Text style={s.small}>{t.name}</Text>
          </Option>
        ))}
      </View>
    </Screen>
  );
}

export function Swatches({ colors, size = 30 }: { colors: string[]; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 4 }} accessibilityElementsHidden importantForAccessibility="no">
      {colors.map((col) => (
        <View
          key={col}
          style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: col, borderWidth: 1, borderColor: 'rgba(59,49,41,0.12)' }}
        />
      ))}
    </View>
  );
}

export function Palette({ navigation }: P<'Palette'>) {
  const { brand, set } = useBrand();
  return (
    <Screen footer={<Button label="Continue" onPress={() => navigation.navigate('Feel')} />}>
      <Progress label="Build your brand" step={3} total={TOTAL} onBack={navigation.goBack} />
      <Title sub="Sticking to a few colours makes your grid look like one brand, so people know it's you before they read your name. Musa uses them for cover text, borders and backgrounds, and picks photos that match.">
        Choose your palette
      </Title>
      {aesthetics.some((a) => a.name === brand.aesthetic && a.palette === brand.palette) ? (
        <Text style={[s.small, { marginTop: -8 }]}>We picked {palettes.find((p) => p.id === brand.palette)?.name} to match {brand.aesthetic}. Keep it or choose another.</Text>
      ) : null}
      <View style={{ gap: 22 }}>
        {paletteGroups.map((g) => (
          <View key={g.id} style={{ gap: 10 }}>
            <View style={{ gap: 2 }}>
              <Text style={{ fontFamily: f.sansSemi, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: c.ink }}>{g.name}</Text>
              <Text style={[s.small, { fontSize: 12 }]}>{g.note}</Text>
            </View>
            {palettes
              .filter((p) => p.group === g.id)
              .map((p) => (
                <Option
                  key={p.id}
                  label={p.name}
                  on={brand.palette === p.id}
                  onPress={() => set({ palette: p.id })}
                  style={{ padding: 14, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
                >
                  <View style={{ flex: 1, gap: 3 }}>
                    <Text style={{ fontFamily: f.display, fontSize: 17, letterSpacing: -0.4, color: c.ink }}>{p.name}</Text>
                    <Text style={[s.small, { fontSize: 12, lineHeight: 16 }]}>{p.why}</Text>
                  </View>
                  <Swatches colors={p.colors} size={22} />
                </Option>
              ))}
          </View>
        ))}
      </View>
    </Screen>
  );
}

const feels = ['Calm', 'Confident', 'Dreamy', 'Playful', 'Luxe', 'Warm', 'Bold', 'Honest', 'Soft', 'Feminine', 'Masculine', 'Romantic', 'Gritty', 'Elegant', 'Edgy', 'Sporty', 'Classic', 'Raw', 'Sweet', 'Moody'];

export function Feel({ navigation }: P<'Feel'>) {
  const { brand, set } = useBrand();
  const toggle = (w: string) => {
    const has = brand.feel.includes(w);
    if (has) set({ feel: brand.feel.filter((x) => x !== w) });
    else set({ feel: [...brand.feel, w].slice(-3) });
  };
  return (
    <Screen
      footer={
        <Button label="Continue" disabled={brand.feel.length === 0} onPress={() => navigation.navigate('Picture')} />
      }
    >
      <Progress label="Build your brand" step={4} total={TOTAL} onBack={navigation.goBack} />
      <Title sub="Pick three words.">How should your page feel?</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {[...feels, ...brand.feel.filter((w) => !feels.includes(w))].map((w) => (
          <Chip key={w} label={w} on={brand.feel.includes(w)} onPress={() => toggle(w)} />
        ))}
        <AddOwn placeholder="Your own word" onAdd={(w) => !brand.feel.includes(w) && toggle(w)} />
      </View>
      <Field
        label="What do you want people to feel or learn from you?"
        multiline
        value={brand.message}
        onChangeText={(message) => set({ message })}
        placeholder="That a slow, soft life is a choice, and how to make it yours."
      />
      <Text style={[s.small, { marginTop: -12 }]}>Musa turns this into your message and the hooks on your posts.</Text>
    </Screen>
  );
}

const questions: { key: string; tag: string; q: string; options: string[] }[] = [
  { key: 'party', tag: 'Party', q: "At a party you're", options: ['On the dance floor', 'Deep chat in the kitchen', 'Running the playlist', 'Hosting', 'Making everyone laugh', 'Taking the photos', 'Patting the dog', 'Meeting everyone', 'Home by ten', 'Not at the party'] },
  { key: 'friend', tag: 'Friends', q: 'Your friends come to you for', options: ['Honest advice', 'A laugh', 'Outfit help', 'Where to eat', 'Training tips', 'A plan', 'Calm', 'Hype', 'Money sense', 'Travel tips', 'A reality check', 'A shoulder'] },
  { key: 'obsession', tag: 'Obsession', q: 'You never shut up about', options: ['My dog', 'My training', 'A show I love', 'My coffee order', 'My hometown', 'My star sign', 'My team', 'My skincare', 'A trip I took', 'My business', "Mum's cooking", 'A podcast', 'My partner', 'Music'] },
  { key: 'habit', tag: 'Bad habit', q: 'Your bad habit, the fun kind', options: ['Always late', 'One more episode', 'Overthinking texts', 'Midnight online shopping', 'Starting, never finishing', "Can't say no", 'Too competitive', 'Another coffee', 'Leaving people on read', 'Talking over the movie'] },
  { key: 'sunday', tag: 'Day off', q: 'Your perfect day off', options: ['Farmers market', 'Workout then brunch', 'Beach all day', 'Gallery and wine', 'Bed and a book', 'Long lunch', 'Hike', 'Reset and meal prep', 'Footy and a pub', 'Surf then brekkie', 'Golf', 'Gaming', 'Nails and lunch', 'Gym then a big feed'] },
  { key: 'bed', tag: 'Mornings', q: 'What gets you out of bed', options: ['Coffee', 'Training', 'My dog', 'Work I love', 'The sunrise', 'My kids', 'A goal I am chasing', 'My alarm, barely', 'Breakfast', 'Not wanting to miss out'] },
  { key: 'year', tag: 'This year', q: "This year you're all about", options: ['Getting strong', 'Making money', 'Slowing down', 'Travel', 'Love', 'Starting something', 'Saying yes', 'Saying no', 'Healing', 'Having fun', 'Finding my people', 'Levelling up'] },
];

export function Picture({ navigation }: P<'Picture'>) {
  const { brand, set } = useBrand();
  const [i, setI] = useState(0);
  const q = questions[i];
  const pick = (o: string) => set({ picture: { ...brand.picture, [q.key]: o } });
  const next = () => (i < questions.length - 1 ? setI(i + 1) : navigation.navigate('About'));
  const back = () => (i > 0 ? setI(i - 1) : navigation.goBack());
  return (
    <Screen
      footer={
        <Button
          label={i < questions.length - 1 ? 'Next question' : 'Continue'}
          disabled={!brand.picture[q.key]}
          onPress={next}
        />
      }
    >
      <Progress label="Build your brand" step={5} total={TOTAL} onBack={back} />
      <Title sub="A few fun ones. They tell Musa who you really are, so your posts sound like you and not like everyone else.">Paint your picture</Title>
      <View style={{ gap: 12 }}>
        <Text style={s.label}>{q.q}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {[...q.options, ...(brand.picture[q.key] && !q.options.includes(brand.picture[q.key]) ? [brand.picture[q.key]] : [])].map((o) => (
            <Chip key={o} label={o} on={brand.picture[q.key] === o} onPress={() => pick(o)} />
          ))}
          <AddOwn key={q.key} onAdd={pick} />
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <Text style={s.eyebrow}>
          Question {i + 1} of {questions.length}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {questions.map((qq, n) => (
            <Pressable
              key={qq.key}
              accessibilityRole="button"
              accessibilityLabel={qq.q}
              onPress={() => {
                tap();
                setI(n);
              }}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 18,
                borderWidth: 1,
                borderColor: n === i ? c.ink : c.line,
                backgroundColor: brand.picture[qq.key] ? c.paper : 'transparent',
              }}
            >
              <Text style={{ fontFamily: f.sans, fontSize: 12, color: c.muted }}>
                {qq.tag}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const niches = [
  'Lifestyle', 'Slow living', 'Day in the life', 'Fashion', 'Menswear', 'Streetwear', 'Sneakers', 'Beauty', 'Makeup', 'Skincare',
  'Grooming', 'Hair', 'Nails', 'Fitness', 'Gym and lifting', 'Running', 'Pilates and yoga', 'Martial arts', 'Wellness', 'Mental health',
  'Food', 'Cooking', 'Coffee', 'Travel', 'Vanlife', 'Outdoors', 'Surf', 'Home and interiors', 'DIY and renovation', 'Plants and garden',
  'Parenting', 'Pets', 'Cars', 'Motorbikes', 'Gaming', 'Tech', 'Sport', 'Music', 'Art and design', 'Photography', 'Comedy',
  'Books', 'Study and uni', 'Career', 'Business', 'Money and investing', 'Small business', 'Weddings', 'Faith', 'Sustainability',
];

export function About({ navigation }: P<'About'>) {
  const { brand, set } = useBrand();
  return (
    <Screen
      footer={<Button label="Show me my brand" disabled={!brand.name.trim() || !brand.ageOk} onPress={() => navigation.navigate('Reveal')} />}
    >
      <Progress label="Build your brand" step={6} total={TOTAL} onBack={navigation.goBack} />
      <Title sub="This goes on your covers and your bio.">Last bit, about you</Title>
      <Field label="Your name" value={brand.name} onChangeText={(name) => set({ name })} placeholder="Sofia Rae" autoCapitalize="words" />
      <View style={{ gap: 10 }}>
        <Text style={s.label}>What do you post about?</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {[...niches, ...(brand.niche && !niches.includes(brand.niche) ? [brand.niche] : [])].map((n) => (
            <Chip key={n} label={n} on={brand.niche === n} onPress={() => set({ niche: n })} />
          ))}
          <AddOwn placeholder="What you post about" onAdd={(n) => set({ niche: n })} />
        </View>
      </View>
      <Field label="Where you're based" value={brand.city} onChangeText={(city) => set({ city })} placeholder="Gold Coast" />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: brand.ageOk }}
        onPress={() => {
          tap();
          set({ ageOk: !brand.ageOk });
        }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 }}
      >
        <View style={{ width: 22, height: 22, borderRadius: 6, borderWidth: 1, borderColor: c.ink, backgroundColor: brand.ageOk ? c.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
          {brand.ageOk ? <Text style={{ color: c.cream, fontSize: 13, fontFamily: f.sansSemi }}>✓</Text> : null}
        </View>
        <Text style={[s.body, { flex: 1, fontSize: 14 }]}>I'm 18 or older</Text>
      </Pressable>
    </Screen>
  );
}

let rowN = 0;
function Row({ k, children }: { k: string; children: React.ReactNode }) {
  const [delay] = useState(() => 250 + (rowN++ % 6) * 110);
  return (
    <Rise delay={delay}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 16, paddingVertical: 10, borderTopWidth: 1, borderColor: c.line }}>
      <Text style={[s.eyebrow, { letterSpacing: 2 }]}>{k}</Text>
      <View style={{ flex: 1, alignItems: 'flex-end' }}>{children}</View>
    </View>
    </Rise>
  );
}

export function Reveal({ navigation }: P<'Reveal'>) {
  const { brand } = useBrand();
  const pal = palettes.find((p) => p.id === brand.palette) ?? palettes[0];
  const font = fonts.find((t) => t.id === brand.font) ?? fonts[0];
  const world = Object.values(brand.picture).join(', ');
  const val = (t: string) => <Text style={[s.body, { fontSize: 14, textAlign: 'right' }]}>{t}</Text>;
  return (
    <Screen
      footer={
        <>
          <Button label="This is me" onPress={() => navigation.navigate('Connect')} />
          <Button variant="text" label="Tweak something" onPress={() => navigation.navigate('Aesthetic')} />
        </>
      }
    >
      <Text style={[s.eyebrow, { textAlign: 'center' }]}>Build your brand · done</Text>
      <Title center>Meet your brand</Title>
      <View style={{ borderRadius: 18, backgroundColor: c.paper, padding: 20, gap: 4 }}>
        <View
          style={{ height: 130, borderRadius: 18, backgroundColor: pal.colors[1], alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 10, paddingHorizontal: 12 }}
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{ fontFamily: font.family, fontSize: 32, letterSpacing: 6, color: pal.colors[4], textTransform: 'uppercase' }}
          >
            {brand.name || 'Your name'}
          </Text>
          <Text style={{ fontFamily: f.sans, fontSize: 10, letterSpacing: 4, textTransform: 'uppercase', color: pal.colors[4] }}>
            {[brand.niche, brand.city].filter(Boolean).join(' · ')}
          </Text>
        </View>
        <Row k="Aesthetic">{val(brand.aesthetic)}</Row>
        <Row k="Type">{val(font.name)}</Row>
        <Row k="Palette">
          <Swatches colors={pal.colors} size={24} />
        </Row>
        <Row k="Feel">{val(brand.feel.join(', ').toLowerCase().replace(/^./, (m) => m.toUpperCase()))}</Row>
        {brand.message ? <Row k="Message">{val(brand.message)}</Row> : null}
        {world ? <Row k="Your world">{val(world)}</Row> : null}
      </View>
      <View style={{ borderRadius: 18, borderWidth: 1.5, borderColor: c.ink, padding: 16, gap: 6 }}>
        <Text style={[s.eyebrow, { color: c.red }]}>Next, and it matters most</Text>
        <Text style={{ fontFamily: f.display, fontSize: 20, letterSpacing: -0.4, lineHeight: 20, color: c.ink }}>This is just the surface.</Text>
        <Text style={s.sub}>
          Inside the app, Get to know me goes deep: your story, what you believe, who you're talking to. The more you answer, the more your posts sound like you.
        </Text>
      </View>
    </Screen>
  );
}
