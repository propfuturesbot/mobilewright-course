import React, { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { STORES, distanceKm, type Store } from '../data';
import { Button, Heading, colors, styles } from '../ui';

type Result =
  | { kind: 'idle' }
  | { kind: 'busy' }
  | { kind: 'denied' }
  | { kind: 'error'; message: string }
  | { kind: 'found'; store: Store; km: number; latitude: number; longitude: number };

export function StoresScreen() {
  const [result, setResult] = useState<Result>({ kind: 'idle' });

  const find = async () => {
    setResult({ kind: 'busy' });
    try {
      // This line makes the system show its "Allow location?" prompt the first time.
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') return setResult({ kind: 'denied' });

      // mayShowUserSettingsDialog: false stops Android asking to turn on Google's
      // "Location Accuracy". Plain GPS is all this screen needs.
      const { coords } = await Location.getCurrentPositionAsync({ mayShowUserSettingsDialog: false });
      const nearest = STORES.map((store) => ({
        store,
        km: distanceKm(coords.latitude, coords.longitude, store.latitude, store.longitude),
      })).sort((a, b) => a.km - b.km)[0];
      setResult({ kind: 'found', ...nearest, latitude: coords.latitude, longitude: coords.longitude });
    } catch (e) {
      setResult({ kind: 'error', message: e instanceof Error ? e.message : 'Could not get your location' });
    }
  };

  return (
    <View style={styles.screen} testID="stores-screen">
      <Heading testID="stores-title">Stores</Heading>
      <Button testID="stores-find" title="Find my nearest store" onPress={find} disabled={result.kind === 'busy'} />
      {result.kind === 'busy' ? (
        <ActivityIndicator testID="stores-spinner" accessibilityLabel="Finding stores" color={colors.brand} style={{ margin: 16 }} />
      ) : null}
      {result.kind === 'denied' ? (
        <Text testID="stores-denied" style={styles.error}>
          Location permission denied
        </Text>
      ) : null}
      {result.kind === 'error' ? (
        <Text testID="stores-error" style={styles.error}>
          {result.message}
        </Text>
      ) : null}
      {result.kind === 'found' ? (
        <View style={styles.card} testID="stores-nearest">
          <Text style={styles.muted}>Nearest store</Text>
          <Text testID="stores-nearest-name" style={[styles.text, { fontWeight: '700' }]}>
            {result.store.name}
          </Text>
          <Text testID="stores-nearest-city" style={styles.text}>
            {result.store.city}
          </Text>
          <Text testID="stores-nearest-distance" style={styles.muted}>
            {result.km < 1 ? 'Less than 1 km away' : `${Math.round(result.km)} km away`}
          </Text>
          <Text testID="stores-coordinates" style={styles.muted}>
            You are at {result.latitude.toFixed(4)}, {result.longitude.toFixed(4)}
          </Text>
        </View>
      ) : null}
      <Text style={[styles.muted, { marginTop: 16 }]}>All stores</Text>
      {STORES.map((s) => (
        <View key={s.id} testID={`store-${s.id}`} style={styles.card}>
          <Text style={styles.text}>{s.name}</Text>
          <Text style={styles.muted}>{s.city}</Text>
        </View>
      ))}
    </View>
  );
}
