import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { Stack } from '../nav';
import { useBrand } from '../state';
import { STORIES } from '../stories';
import { c, f } from '../theme';
import { Button, Field, Progress, Screen, Title, s, tap } from '../ui';

/** Onboarding step 7. Also opened from Get to know me, where it goes back instead of on to the reveal. */
export function Stories({ navigation, route }: NativeStackScreenProps<Stack, 'Stories'>) {
  const { brand, set } = useBrand();
  const [i, setI] = useState(0);
  const story = STORIES[i];
  const text = brand.stories[story.id] ?? '';
  const last = i === STORIES.length - 1;
  const done = () => (route.params?.edit ? navigation.goBack() : navigation.navigate('Reveal'));
  const next = () => (last ? done() : setI(i + 1));
  const back = () => (i > 0 ? setI(i - 1) : navigation.goBack());
  const finish = route.params?.edit ? 'Save my stories' : 'Show me my brand';
  return (
    <Screen
      footer={
        <>
          <Button label={last ? finish : 'Next story'} disabled={text.trim().length < 15} onPress={next} />
          <Button variant="text" label="Skip this one" onPress={next} />
        </>
      }
    >
      <Progress label={route.params?.edit ? 'Your stories' : 'Build your brand'} step={route.params?.edit ? i + 1 : 7} total={route.params?.edit ? STORIES.length : 7} onBack={back} />
      <Title sub="These make your posts sound like you and nobody else. A sentence or two is plenty. Add a place, a number or what someone said.">In your own words</Title>
      <Field
        key={story.id}
        label={story.q}
        multiline
        maxLength={600}
        value={text}
        onChangeText={(t) => set({ stories: { ...brand.stories, [story.id]: t } })}
        placeholder={story.placeholder}
      />
      <Text style={[s.small, { marginTop: -12 }]}>Rather talk? Tap the mic on your keyboard. Only share what you're happy to post about.</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {STORIES.map((x, n) => (
          <Pressable
            key={x.id}
            accessibilityRole="button"
            accessibilityLabel={x.q}
            accessibilityState={{ selected: n === i }}
            onPress={() => {
              tap();
              setI(n);
            }}
            style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: n === i ? c.ink : c.line, backgroundColor: brand.stories[x.id]?.trim() ? c.paper : 'transparent' }}
          >
            <Text style={{ fontFamily: f.sans, fontSize: 12, color: c.muted }}>{x.tag}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
