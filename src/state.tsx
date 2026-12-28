import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Moment = { uri: string; type: 'image' | 'video'; duration?: number | null };

export type Brand = {
  aesthetic: string;
  font: string;
  palette: string;
  feel: string[];
  message: string;
  picture: Record<string, string>;
  name: string;
  niche: string;
  city: string;
  igHandle: string;
  igConnected: boolean;
  moments: Moment[];
  autoAdd: boolean;
  days: boolean[];
  perDay: number;
  bestTimes: boolean;
  /** Post type for each daily slot, in time order. */
  slotKinds: string[];
  autoPost: boolean;
  trialReels: boolean;
  plan: 'musa' | 'musaYear' | 'muse';
  onboarded: boolean;
  answers: Record<string, string[]>;
  /** The three story questions, in their own words. Keys are in stories.ts. */
  stories: Record<string, string>;
  notes: { text: string; at: string }[];
  talksUsed: number;
  away: { mode: 'off' | 'pause' | 'travel'; place: string };
  rampUp: boolean;
  accountWeek: number;
  ageOk: boolean;
};

export const initialBrand: Brand = {
  aesthetic: 'Coastal calm',
  font: 'editorial',
  palette: 'sand',
  feel: ['Calm', 'Dreamy', 'Luxe'],
  message: '',
  picture: {},
  name: '',
  niche: 'Slow living',
  city: '',
  igHandle: '',
  igConnected: false,
  moments: [],
  autoAdd: true,
  days: [true, true, true, true, true, true, true],
  perDay: 2,
  bestTimes: true,
  slotKinds: ['Carousel', 'Reel', 'Image with text', 'Reel'],
  autoPost: true,
  trialReels: true,
  plan: 'musa',
  onboarded: false,
  answers: {},
  stories: {},
  notes: [],
  talksUsed: 0,
  away: { mode: 'off', place: '' },
  rampUp: true,
  accountWeek: 1,
  ageOk: false,
};

type Ctx = { brand: Brand; set: (patch: Partial<Brand>) => void; reset: () => void; ready: boolean };
const BrandCtx = createContext<Ctx | null>(null);
const KEY = 'musa.brand.v1';

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState<Brand>(initialBrand);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setBrand({ ...initialBrand, ...JSON.parse(raw) }))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    // Photo URIs on web are temporary blob: links, so they are not saved there.
    const { moments, ...rest } = brand;
    AsyncStorage.setItem(KEY, JSON.stringify(rest)).catch(() => {});
  }, [brand, ready]);

  const set = (patch: Partial<Brand>) => setBrand((b) => ({ ...b, ...patch }));
  const reset = () => setBrand(initialBrand);
  return <BrandCtx.Provider value={{ brand, set, reset, ready }}>{children}</BrandCtx.Provider>;
}

export function useBrand() {
  const ctx = useContext(BrandCtx);
  if (!ctx) throw new Error('useBrand outside BrandProvider');
  return ctx;
}
