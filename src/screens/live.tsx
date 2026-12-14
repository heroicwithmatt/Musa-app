import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, NativeScrollEvent, NativeSyntheticEvent, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import type { Frame, Sample } from '../samples';
import { CoverText, useAnim } from '../ui';

const native = Platform.OS !== 'web';
const SHOT_MS = 2600;

/** A photo filling the frame, zoomed and shifted by a Frame. */
function Framed({ src, frame, w, h }: { src: number; frame: Frame; w: number; h: number }) {
  return (
    <Image
      source={src}
      resizeMode="cover"
      style={{ position: 'absolute', width: w, height: h, transform: [{ translateX: frame.x * w }, { translateY: frame.y * h }, { scale: frame.s }] }}
    />
  );
}

/** Small corner mark so people can tell a reel from a carousel at a glance. */
function KindMark({ kind }: { kind: 'reel' | 'carousel' }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top: 8, right: 8 }}>
      <Svg width={16} height={16} viewBox="0 0 24 24">
        {kind === 'reel' ? (
          <Path d="M8 5.5v13l11-6.5z" fill="#fff" />
        ) : (
          <>
            <Rect x={7} y={3} width={14} height={14} rx={3} fill="none" stroke="#fff" strokeWidth={2} />
            <Path d="M4 7v11a3 3 0 0 0 3 3h11" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
          </>
        )}
      </Svg>
    </View>
  );
}

/**
 * A sample cover that plays or swipes in place: reels run as b-roll (slow pushes and
 * cuts across the photo with the lines changing), carousels swipe or tap through slides.
 */
export function LiveCover({ sample }: { sample: Sample }) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const play = sample.play;
  return (
    <View
      onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      style={{ aspectRatio: 4 / 5, borderRadius: 14, overflow: 'hidden', backgroundColor: '#2A2724' }}
    >
      {size.w && play?.kind === 'reel' ? <Reel sample={sample} w={size.w} h={size.h} /> : null}
      {size.w && play?.kind === 'carousel' ? <Carousel sample={sample} w={size.w} h={size.h} /> : null}
      {size.w && !play ? (
        <>
          <Image source={sample.src} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          <CoverText text={sample.hook} style={sample.style} />
        </>
      ) : null}
      {play ? <KindMark kind={play.kind} /> : null}
    </View>
  );
}

function Reel({ sample, w, h }: { sample: Sample; w: number; h: number }) {
  const play = sample.play as Extract<NonNullable<Sample['play']>, { kind: 'reel' }>;
  const [shot, setShot] = useState(0);
  const t = useAnim(0);
  const fade = useAnim(1);

  useEffect(() => {
    t.setValue(0);
    fade.setValue(0);
    Animated.parallel([
      Animated.timing(t, { toValue: 1, duration: SHOT_MS, easing: Easing.linear, useNativeDriver: native }),
      Animated.timing(fade, { toValue: 1, duration: 320, useNativeDriver: native }),
    ]).start(({ finished }) => {
      if (finished) setShot((k) => (k + 1) % play.shots.length);
    });
  }, [shot, t, fade, play.shots.length]);

  const s = play.shots[shot];
  const lerp = (a: number, b: number) => t.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  const style = shot === 0 ? sample.style : { ...sample.style, sub: undefined, y: Math.max(sample.style.y, 0.7) };

  return (
    <>
      <Animated.Image
        source={sample.src}
        resizeMode="cover"
        style={{
          position: 'absolute',
          width: w,
          height: h,
          transform: [
            { translateX: lerp(s.from.x * w, s.to.x * w) },
            { translateY: lerp(s.from.y * h, s.to.y * h) },
            { scale: lerp(s.from.s, s.to.s) },
          ],
        }}
      />
      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: fade }}>
        <CoverText text={s.text} style={style} />
      </Animated.View>
      {/* Story-style progress, one segment per shot. */}
      <View pointerEvents="none" style={{ position: 'absolute', top: 6, left: 8, right: 30, flexDirection: 'row', gap: 3 }}>
        {play.shots.map((_, k) => (
          <View key={k} style={{ flex: 1, height: 2, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.35)', overflow: 'hidden' }}>
            {k < shot ? <View style={{ flex: 1, backgroundColor: '#fff' }} /> : null}
            {k === shot ? (
              <Animated.View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: t.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }), backgroundColor: '#fff' }} />
            ) : null}
          </View>
        ))}
      </View>
    </>
  );
}

function Carousel({ sample, w, h }: { sample: Sample; w: number; h: number }) {
  const play = sample.play as Extract<NonNullable<Sample['play']>, { kind: 'carousel' }>;
  const pages = 1 + play.slides.length;
  const [page, setPage] = useState(0);
  const ref = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const fam = sample.style.family;

  const go = (p: number) => {
    const next = Math.max(0, Math.min(pages - 1, p));
    ref.current?.scrollTo({ x: next * w, animated: true });
    setPage(next);
  };
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const p = Math.round(e.nativeEvent.contentOffset.x / w);
    if (p !== page) setPage(p);
  };
  const title = Math.max(10, w * 0.085);
  const body = Math.max(7, w * 0.046);
  const pad = w * 0.09;

  return (
    <>
      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={32}
        style={{ width: w, height: h }}
      >
        {Array.from({ length: pages }, (_, k) => {
          const slide = k ? play.slides[k - 1] : null;
          return (
            <Pressable
              key={k}
              accessibilityRole="button"
              accessibilityLabel={k === pages - 1 ? 'Back to the first slide' : 'Next slide'}
              onPress={(e) => {
                const back = e.nativeEvent.locationX < w * 0.3 && k > 0;
                go(back ? k - 1 : k === pages - 1 ? 0 : k + 1);
              }}
              style={{ width: w, height: h, overflow: 'hidden' }}
            >
              {slide ? (
                <>
                  <Framed src={sample.src} frame={slide.frame} w={w} h={h} />
                  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.58)' }} />
                  <View style={{ flex: 1, padding: pad, justifyContent: 'center', gap: body * 0.9 }}>
                    <Text style={{ fontFamily: 'InterTight_600SemiBold', fontSize: body * 0.82, letterSpacing: body * 0.16, color: 'rgba(255,255,255,0.7)' }}>
                      {String(k + 1).padStart(2, '0')} / {String(pages).padStart(2, '0')}
                    </Text>
                    <Text style={{ fontFamily: fam, fontSize: title, lineHeight: title * 1.08, color: '#fff', textTransform: sample.style.upper ? 'uppercase' : 'none' }}>
                      {slide.title}
                    </Text>
                    {slide.lines?.length ? (
                      <View style={{ gap: body * 0.45, marginTop: body * 0.2 }}>
                        {slide.lines.map((l) => (
                          <Text key={l} style={{ fontFamily: 'InterTight_400Regular', fontSize: body, lineHeight: body * 1.3, color: 'rgba(255,255,255,0.92)' }}>
                            {l}
                          </Text>
                        ))}
                      </View>
                    ) : null}
                  </View>
                </>
              ) : (
                <>
                  <Image source={sample.src} style={{ width: w, height: h }} resizeMode="cover" />
                  <CoverText text={sample.hook} style={sample.style} />
                </>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
      {/* Dots, like Instagram's carousel marker. */}
      <View pointerEvents="none" style={{ position: 'absolute', bottom: 7, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
        {Array.from({ length: pages }, (_, k) => (
          <View key={k} style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: k === page ? '#fff' : 'rgba(255,255,255,0.4)' }} />
        ))}
      </View>
    </>
  );
}
