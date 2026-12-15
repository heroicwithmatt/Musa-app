import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import type { Stack } from '../nav';
import { CAPTIONS, HOOKS, KINDS, TRACKS, audioFor, clipIndex, usePlan } from '../plan';
import { useBrand } from '../state';
import { c } from '../theme';
import { BackIcon, Button, Chip, Field, Screen, Title, s, tap, Text } from '../ui';
import { SAMPLES } from '../samples';
import { Thumb } from './week';

type P<K extends keyof Stack> = NativeStackScreenProps<Stack, K>;

// Tweak a post before approving it, so she only uses redo when the whole idea is wrong.
export function Edit({ navigation, route }: P<'Edit'>) {
  const { brand } = useBrand();
  const { posts, edit } = usePlan();
  const post = posts.find((p) => p.id === route.params.id);
  const [hook, setHook] = useState(post?.hook ?? '');
  const [caption, setCaption] = useState(post?.caption ?? '');
  const [clip, setClip] = useState(post ? clipIndex(post) : 0);
  const [kind, setKind] = useState(post?.kind === 'Trial reel' ? 'Reel' : post?.kind ?? 'Reel');
  const isCarousel = kind !== 'Reel';
  const current = post?.audio.split(' · ')[1] ?? '';
  const [track, setTrack] = useState(TRACKS.find((t) => t.toLowerCase() === current) ?? TRACKS[0]);

  if (!post) {
    return (
      <Screen footer={<Button label="Back" onPress={navigation.goBack} />}>
        <Title>This post has moved on</Title>
      </Screen>
    );
  }

  const clips = Math.max(brand.moments.filter((m) => m.type === 'image').length, 6);
  // With no photos of their own yet, offer every sample photo.
  const shown = brand.moments.some((m) => m.type === 'image') ? clips : SAMPLES.length;
  const altHooks = HOOKS.filter((h) => h !== hook).slice((clip * 3) % 9, ((clip * 3) % 9) + 3);
  const save = () => {
    edit(post.id, {
      hook: hook.trim() || post.hook,
      caption: caption.trim() || post.caption,
      clip,
      kind: post.kind === 'Trial reel' && kind === 'Reel' ? post.kind : kind,
      audio: kind === 'Reel' ? `Trending audio · ${track.toLowerCase()}` : audioFor(kind, 0),
    });
    navigation.goBack();
  };

  return (
    <Screen
      footer={
        <>
          <Button label="Save changes" onPress={save} />
          <Button variant="text" label="Cancel" onPress={navigation.goBack} />
        </>
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={navigation.goBack}
          style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}
        >
          <BackIcon />
        </Pressable>
        <Text style={s.eyebrow}>
          Edit · {post.kind} · {post.time}
        </Text>
      </View>
      <Title>Make it yours</Title>

      <View style={{ gap: 10 }}>
        <Text style={s.label}>Post type</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {KINDS.map((k) => (
            <Chip key={k} label={k} on={kind === k} onPress={() => setKind(k)} />
          ))}
        </View>
      </View>

      <Field label="The hook" value={hook} onChangeText={setHook} multiline />
      <View style={{ gap: 8, marginTop: -8 }}>
        <Text style={s.small}>Or try one of these</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {altHooks.map((h) => (
            <Chip key={h} label={h} on={false} onPress={() => setHook(h)} />
          ))}
        </View>
      </View>

      <Field label="The caption" value={caption} onChangeText={setCaption} multiline />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -8 }}>
        {CAPTIONS.filter((x) => x !== caption).slice(0, 2).map((x) => (
          <Chip key={x} label={x.split('\n')[0]} on={false} onPress={() => setCaption(x)} />
        ))}
      </View>

      <View style={{ gap: 10 }}>
        <Text style={s.label}>{kind === 'Reel' ? 'Clip' : kind === 'Carousel' ? 'Cover photo' : 'Photo'}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {Array.from({ length: shown }, (_, n) => (
            <Pressable
              key={n}
              accessibilityRole="button"
              accessibilityLabel={`Option ${n + 1}`}
              accessibilityState={{ selected: clip === n }}
              onPress={() => {
                tap();
                setClip(n);
              }}
              style={{ borderRadius: 18, borderWidth: 2, borderColor: clip === n ? c.ink : 'transparent', padding: 2 }}
            >
              <Thumb brand={brand} i={n} w={64} h={84} r={10} />
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {isCarousel ? null : (
        <View style={{ gap: 10 }}>
          <Text style={s.label}>Song</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {TRACKS.map((t) => (
              <Chip key={t} label={t} on={track === t} onPress={() => setTrack(t)} />
            ))}
          </View>
          <Text style={s.small}>Trending tracks picked for your niche this week.</Text>
        </View>
      )}
    </Screen>
  );
}
