import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import type { Stack } from '../nav';
import { packs, totalQuestions } from '../questions';
import { useBrand } from '../state';
import { STORIES } from '../stories';
import { c, f } from '../theme';
import { AddOwn, BackIcon, Button, Chip, Field, Progress, Screen, Title, s, tap } from '../ui';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;
export const FREE_TALKS = 3;

export function answeredCount(answers: Record<string, string[]>) {
  return packs.reduce((n, p) => n + p.questions.filter((q) => answers[`${p.id}.${q.id}`]?.length).length, 0);
}

function Mic({ color = c.ink }: { color?: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round">
      <Rect x={9} y={3} width={6} height={11} rx={3} />
      <Path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </Svg>
  );
}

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

export function KnowMe({ navigation }: P<'KnowMe'>) {
  const { brand } = useBrand();
  const done = answeredCount(brand.answers);
  const told = STORIES.filter((q) => brand.stories[q.id]?.trim()).length;
  const pct = Math.round((done / totalQuestions) * 100);
  const muse = brand.plan === 'muse';
  const left = Math.max(0, FREE_TALKS - brand.talksUsed);

  return (
    <Screen>
      <TopBar onBack={navigation.goBack} label="Your brand" />
      <Title sub="This is how Musa learns to sound like you. The deeper you go, the more your posts feel like you wrote them yourself. Start with the first five, they matter most.">
        Get to know me
      </Title>

      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={s.small}>
            {done} of {totalQuestions} answered
          </Text>
          <Text style={s.small}>{pct < 25 ? 'Just getting started' : pct < 60 ? 'Your voice is taking shape' : pct < 100 ? 'Musa knows you well' : 'All done'}</Text>
        </View>
        <View style={{ height: 3, backgroundColor: c.line, borderRadius: 2 }}>
          <View style={{ width: `${pct}%`, height: 3, backgroundColor: c.red, borderRadius: 2 }} />
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          tap();
          navigation.navigate('Talk');
        }}
        style={{ borderRadius: 18, backgroundColor: c.stone, padding: 18, gap: 10 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.red, alignItems: 'center', justifyContent: 'center' }}>
            <Mic color={c.cream} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: c.ink }}>Talk to Musa</Text>
            <Text style={{ fontFamily: f.sansLight, fontSize: 13, color: c.muted }}>
              Say or type anything about you. Musa picks out what matters.
            </Text>
          </View>
        </View>
        <Text style={[s.eyebrow, { color: c.clay }]}>
          {muse ? 'Musa Muse · unlimited' : left > 0 ? `${left} of ${FREE_TALKS} free talks left` : 'Unlimited with Musa Muse'}
        </Text>
      </Pressable>

      <View style={{ gap: 10 }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            tap();
            navigation.navigate('Stories', { edit: true });
          }}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 18, backgroundColor: c.card }}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontFamily: f.display, fontSize: 18, letterSpacing: -0.4, color: c.ink }}>Your stories</Text>
            <Text style={s.small}>Three things only you could say</Text>
          </View>
          <Text style={{ fontFamily: f.sans, fontSize: 12, color: told === STORIES.length ? c.ink : c.muted }}>
            {told === STORIES.length ? 'Done' : `${told} / ${STORIES.length}`}
          </Text>
        </Pressable>
        {packs.map((p) => {
          const n = p.questions.filter((q) => brand.answers[`${p.id}.${q.id}`]?.length).length;
          const complete = n === p.questions.length;
          return (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              onPress={() => {
                tap();
                navigation.navigate('KnowPack', { id: p.id });
              }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 18, backgroundColor: c.card }}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontFamily: f.display, fontSize: 18, letterSpacing: -0.4, color: c.ink }}>{p.name}</Text>
                  {p.deep ? (
                    <Text style={{ fontFamily: f.sans, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: c.clay }}>Deep</Text>
                  ) : null}
                </View>
                <Text style={s.small}>{p.blurb}</Text>
              </View>
              <Text style={{ fontFamily: f.sans, fontSize: 12, color: complete ? c.ink : c.muted }}>
                {complete ? 'Done' : `${n} / ${p.questions.length}`}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={[s.small, { textAlign: 'center' }]}>New questions land here every few weeks.</Text>
    </Screen>
  );
}

export function KnowPack({ navigation, route }: P<'KnowPack'>) {
  const { brand, set } = useBrand();
  const pack = packs.find((p) => p.id === route.params.id) ?? packs[0];
  const firstOpen = pack.questions.findIndex((q) => !brand.answers[`${pack.id}.${q.id}`]?.length);
  const [i, setI] = useState(firstOpen < 0 ? 0 : firstOpen);
  const [deeper, setDeeper] = useState(false);

  const main = pack.questions[i];
  const mainKey = `${pack.id}.${main.id}`;
  const mainPicked = brand.answers[mainKey] ?? [];
  const followRaw = main.then ? main.then[mainPicked[0]] ?? main.then['*'] : undefined;
  const followOptions = followRaw ? (followRaw.options[0] === '$picked' ? mainPicked : followRaw.options) : [];
  const follow = followRaw && followOptions.length >= 2 ? followRaw : undefined;

  const q = deeper && follow ? follow : main;
  const options = deeper && follow ? followOptions : main.options;
  const key = deeper && follow ? `${mainKey}.${follow.id}` : mainKey;
  const picked = brand.answers[key] ?? [];
  const lastMain = i === pack.questions.length - 1;
  const finishing = lastMain && (deeper || !follow);

  const toggle = (o: string) => {
    const next = q.multi ? (picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o]) : picked[0] === o ? [] : [o];
    set({ answers: { ...brand.answers, [key]: next } });
  };
  const advance = (skip?: boolean) => {
    if (!deeper && follow && !skip) return setDeeper(true);
    setDeeper(false);
    if (lastMain) navigation.goBack();
    else setI(i + 1);
  };
  const back = () => {
    if (deeper) return setDeeper(false);
    if (i > 0) setI(i - 1);
    else navigation.goBack();
  };

  return (
    <Screen
      footer={
        <>
          <Button label={finishing ? 'Done' : 'Next'} disabled={!picked.length} onPress={() => advance()} />
          <Button variant="text" label={finishing ? 'Back to all questions' : 'Skip this one'} onPress={() => advance(true)} />
        </>
      }
    >
      <Progress label={pack.name} step={i + 1} total={pack.questions.length} onBack={back} />
      {deeper ? (
        <Text style={[s.eyebrow, { color: c.clay, marginBottom: -12 }]}>Going deeper</Text>
      ) : null}
      <Title sub={q.sub ?? (q.multi ? 'Pick as many as feel true.' : 'Pick the one that feels most true.')}>{q.q}</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {[...options, ...picked.filter((o) => !options.includes(o))].map((o) => (
          <Chip key={o} label={o} on={picked.includes(o)} onPress={() => toggle(o)} />
        ))}
        <AddOwn key={key} onAdd={(v) => !picked.includes(v) && toggle(v)} />
      </View>
    </Screen>
  );
}

// Preview stand-in for the AI read. The real app sends the note to the AI, which returns brand facts.
function pickOut(text: string) {
  return text
    .split(/[.!?\n]+|,\s(?:and|but)\s/)
    .map((x) => x.trim())
    .filter((x) => x.split(' ').length >= 3)
    .slice(0, 4)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1));
}

export function Talk({ navigation }: P<'Talk'>) {
  const { brand, set } = useBrand();
  const muse = brand.plan === 'muse';
  const left = Math.max(0, FREE_TALKS - brand.talksUsed);
  const locked = !muse && left === 0;
  const [text, setText] = useState('');
  const [facts, setFacts] = useState<string[] | null>(null);
  const [keep, setKeep] = useState<Record<number, boolean>>({});

  if (locked) {
    return (
      <Screen
        footer={
          <>
            <Button label="Upgrade to Musa Muse" onPress={() => set({ plan: 'muse' })} />
            <Button variant="text" label="Keep answering questions" onPress={navigation.goBack} />
          </>
        }
      >
        <TopBar onBack={navigation.goBack} label="Talk to Musa" />
        <Title sub="You've used your 3 free talks. Musa Muse lets you talk or type to Musa as often as you like, so your posts keep getting closer to you.">
          Go deeper with Muse
        </Title>
        <View style={{ borderRadius: 18, backgroundColor: c.card, padding: 18, gap: 6 }}>
          <Text style={{ fontFamily: f.display, fontSize: 19, letterSpacing: -0.4, color: c.ink }}>Musa Muse</Text>
          <Text style={s.body}>$59.99 a month</Text>
          <Text style={s.small}>Unlimited talks, more posts a day, trial reels and priority edits.</Text>
        </View>
        <Text style={[s.small, { textAlign: 'center' }]}>Preview only. Tapping upgrade switches your plan here, no payment.</Text>
      </Screen>
    );
  }

  if (facts) {
    return (
      <Screen
        footer={
          <Button
            label="Save to my brand"
            onPress={() => {
              const kept = facts.filter((_, n) => keep[n] !== false);
              set({
                notes: [...brand.notes, ...kept.map((t) => ({ text: t, at: new Date().toISOString() }))],
                talksUsed: brand.talksUsed + 1,
              });
              navigation.goBack();
            }}
          />
        }
      >
        <TopBar onBack={() => setFacts(null)} label="Talk to Musa" />
        <Title sub="Keep what's right, remove anything you don't want Musa to use.">Here's what I picked up</Title>
        <View style={{ gap: 10 }}>
          {facts.length === 0 ? (
            <Text style={s.sub}>Nothing to pick up yet. Try saying a bit more.</Text>
          ) : (
            facts.map((t, n) => {
              const on = keep[n] !== false;
              return (
                <Pressable
                  key={n}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  onPress={() => {
                    tap();
                    setKeep({ ...keep, [n]: !on });
                  }}
                  style={{ flexDirection: 'row', gap: 12, alignItems: 'center', padding: 14, borderRadius: 18, backgroundColor: on ? c.paper : 'transparent', borderWidth: 1, borderColor: on ? c.line : c.line }}
                >
                  <View style={{ width: 20, height: 20, borderRadius: 6, borderWidth: 1, borderColor: c.ink, backgroundColor: on ? c.ink : 'transparent' }} />
                  <Text style={[s.body, { flex: 1, opacity: on ? 1 : 0.45 }]}>{t}</Text>
                </Pressable>
              );
            })
          )}
        </View>
        <Text style={[s.small, { textAlign: 'center' }]}>Preview. In the app, Musa's AI reads what you said and writes these.</Text>
      </Screen>
    );
  }

  return (
    <Screen footer={<Button label="Send to Musa" disabled={text.trim().length < 10} onPress={() => setFacts(pickOut(text))} />}>
      <TopBar onBack={navigation.goBack} label={muse ? 'Talk to Musa · unlimited' : `Talk to Musa · ${left} free left`} />
      <Title sub="Tell Musa about your week, your story, what you love, or what you want your page to be. Talk like you would to a friend.">
        What's on your mind?
      </Title>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Hold to talk"
        onPress={tap}
        style={{ alignSelf: 'center', width: 96, height: 96, borderRadius: 48, backgroundColor: c.red, alignItems: 'center', justifyContent: 'center' }}
      >
        <Mic color={c.cream} />
      </Pressable>
      <Text style={[s.small, { textAlign: 'center', marginTop: -10 }]}>Hold to talk. Voice works in the iPhone app, so type here for now.</Text>
      <Field
        label="Or type it"
        multiline
        value={text}
        onChangeText={setText}
        placeholder="I'm a nurse, I do pilates before my shifts, and I want to show you can have a soft life on a busy schedule."
      />
    </Screen>
  );
}
