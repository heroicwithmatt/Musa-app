import { CormorantGaramond_700Bold } from '@expo-google-fonts/cormorant-garamond/700Bold';
import { CormorantGaramond_700Bold_Italic } from '@expo-google-fonts/cormorant-garamond/700Bold_Italic';
import { CormorantGaramond_300Light_Italic } from '@expo-google-fonts/cormorant-garamond/300Light_Italic';
import { BodoniModa_700Bold } from '@expo-google-fonts/bodoni-moda/700Bold';
import { BodoniModa_400Regular_Italic } from '@expo-google-fonts/bodoni-moda/400Regular_Italic';
import { InterTight_400Regular_Italic } from '@expo-google-fonts/inter-tight/400Regular_Italic';
import { Oswald_700Bold } from '@expo-google-fonts/oswald/700Bold';
import { PlayfairDisplay_700Bold_Italic } from '@expo-google-fonts/playfair-display/700Bold_Italic';
import { DMSerifDisplay_400Regular_Italic } from '@expo-google-fonts/dm-serif-display/400Regular_Italic';
import { JosefinSans_700Bold } from '@expo-google-fonts/josefin-sans/700Bold';
import { JosefinSans_300Light_Italic } from '@expo-google-fonts/josefin-sans/300Light_Italic';
import { Poppins_700Bold } from '@expo-google-fonts/poppins/700Bold';
import { Poppins_400Regular_Italic } from '@expo-google-fonts/poppins/400Regular_Italic';
import { SpaceMono_700Bold } from '@expo-google-fonts/space-mono/700Bold';
import { SpaceMono_400Regular_Italic } from '@expo-google-fonts/space-mono/400Regular_Italic';
import { Caveat_700Bold } from '@expo-google-fonts/caveat/700Bold';
import { Caveat_400Regular } from '@expo-google-fonts/caveat/400Regular';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display/400Regular';
import { BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue/400Regular';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { Caveat_600SemiBold } from '@expo-google-fonts/caveat/600SemiBold';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono/400Regular';
import { AbrilFatface_400Regular } from '@expo-google-fonts/abril-fatface/400Regular';
import { JosefinSans_300Light } from '@expo-google-fonts/josefin-sans/300Light';
import { ArchivoBlack_400Regular } from '@expo-google-fonts/archivo-black/400Regular';
import { BodoniModa_400Regular } from '@expo-google-fonts/bodoni-moda/400Regular';
import { CormorantGaramond_300Light } from '@expo-google-fonts/cormorant-garamond/300Light';
import { CormorantGaramond_400Regular } from '@expo-google-fonts/cormorant-garamond/400Regular';
import { CormorantGaramond_400Regular_Italic } from '@expo-google-fonts/cormorant-garamond/400Regular_Italic';
import { CormorantGaramond_500Medium } from '@expo-google-fonts/cormorant-garamond/500Medium';
import { InterTight_400Regular } from '@expo-google-fonts/inter-tight/400Regular';
import { InterTight_500Medium } from '@expo-google-fonts/inter-tight/500Medium';
import { InterTight_600SemiBold } from '@expo-google-fonts/inter-tight/600SemiBold';
import { InterTight_700Bold } from '@expo-google-fonts/inter-tight/700Bold';
import { InterTight_800ExtraBold } from '@expo-google-fonts/inter-tight/800ExtraBold';
import { Oswald_500Medium } from '@expo-google-fonts/oswald/500Medium';
import { PlayfairDisplay_400Regular_Italic } from '@expo-google-fonts/playfair-display/400Regular_Italic';
import { Italiana_400Regular } from '@expo-google-fonts/italiana/400Regular';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { Stack as S } from './src/nav';
import { About, Aesthetic, Feel, Fonts, Palette, Picture, Reveal, Welcome } from './src/screens/brand';
import { Connect, Moments, Plans, Rhythm } from './src/screens/setup';
import { Edit } from './src/screens/edit';
import { Guide } from './src/screens/guide';
import { KnowMe, KnowPack, Talk } from './src/screens/knowme';
import { Away, FirstPost, Refer, Settings } from './src/screens/more';
import { Approve, Week } from './src/screens/week';
import { BrandProvider, useBrand } from './src/state';
import { c } from './src/theme';

const Stack = createNativeStackNavigator<S>();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: c.bg } };

function Root() {
  const { brand, ready } = useBrand();
  if (!ready) return <View style={{ flex: 1, backgroundColor: c.bg }} />;
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        initialRouteName={brand.onboarded ? 'Week' : 'Welcome'}
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg }, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Welcome" component={Welcome} options={{ animation: 'fade' }} />
        <Stack.Screen name="Aesthetic" component={Aesthetic} />
        <Stack.Screen name="Fonts" component={Fonts} />
        <Stack.Screen name="Palette" component={Palette} />
        <Stack.Screen name="Feel" component={Feel} />
        <Stack.Screen name="Picture" component={Picture} />
        <Stack.Screen name="About" component={About} />
        <Stack.Screen name="Reveal" component={Reveal} options={{ animation: 'fade' }} />
        <Stack.Screen name="Connect" component={Connect} />
        <Stack.Screen name="Moments" component={Moments} />
        <Stack.Screen name="Rhythm" component={Rhythm} />
        <Stack.Screen name="FirstPost" component={FirstPost} options={{ animation: 'fade' }} />
        <Stack.Screen name="Plans" component={Plans} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="Week" component={Week} options={{ animation: 'fade' }} />
        <Stack.Screen name="Approve" component={Approve} options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="KnowMe" component={KnowMe} />
        <Stack.Screen name="KnowPack" component={KnowPack} />
        <Stack.Screen name="Talk" component={Talk} options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="Edit" component={Edit} options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="Away" component={Away} />
        <Stack.Screen name="Refer" component={Refer} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="Guide" component={Guide} options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [loaded] = useFonts({
    CormorantGaramond_300Light,
    CormorantGaramond_400Regular,
    CormorantGaramond_400Regular_Italic,
    CormorantGaramond_500Medium,
    Italiana_400Regular,
    BodoniModa_400Regular,
    Oswald_500Medium,
    PlayfairDisplay_400Regular_Italic,
    DMSerifDisplay_400Regular,
    BebasNeue_400Regular,
    Poppins_600SemiBold,
    Caveat_600SemiBold,
    SpaceMono_400Regular,
    AbrilFatface_400Regular,
    JosefinSans_300Light,
    ArchivoBlack_400Regular,
    CormorantGaramond_700Bold,
    CormorantGaramond_700Bold_Italic,
    CormorantGaramond_300Light_Italic,
    BodoniModa_700Bold,
    BodoniModa_400Regular_Italic,
    InterTight_400Regular_Italic,
    Oswald_700Bold,
    PlayfairDisplay_700Bold_Italic,
    DMSerifDisplay_400Regular_Italic,
    JosefinSans_700Bold,
    JosefinSans_300Light_Italic,
    Poppins_700Bold,
    Poppins_400Regular_Italic,
    SpaceMono_700Bold,
    SpaceMono_400Regular_Italic,
    Caveat_700Bold,
    Caveat_400Regular,
    InterTight_400Regular,
    InterTight_500Medium,
    InterTight_600SemiBold,
    InterTight_700Bold,
    InterTight_800ExtraBold,
    'Advercase-Regular': require('./assets/fonts/Advercase-Regular.ttf'),
    'Advercase-Bold': require('./assets/fonts/Advercase-Bold.ttf'),
  });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: c.bg }} />;
  return (
    <SafeAreaProvider>
      <BrandProvider>
        <StatusBar style="dark" />
        {/* On a wide browser window, keep the app at phone width in the middle. */}
        <View style={{ flex: 1, backgroundColor: Platform.OS === 'web' ? c.stone : c.bg }}>
          <View style={{ flex: 1, width: '100%', maxWidth: Platform.OS === 'web' ? 440 : undefined, alignSelf: 'center', overflow: 'hidden' }}>
            <Root />
          </View>
        </View>
      </BrandProvider>
    </SafeAreaProvider>
  );
}
