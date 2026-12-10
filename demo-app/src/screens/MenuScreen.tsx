import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { MENU, money, type Category, type MenuItem } from '../data';
import { Heading, Row, colors, styles } from '../ui';

type Props = {
  name: string;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onOpenItem: (item: MenuItem) => void;
};

const FILTERS: ('All' | Category)[] = ['All', 'Coffee', 'Tea', 'Bakery'];

export function MenuScreen({ name, favorites, onToggleFavorite, onOpenItem }: Props) {
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

  // The menu "loads" for a moment, like a real app calling its server.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const items = useMemo(
    () =>
      MENU.filter(
        (m) => (filter === 'All' || m.category === filter) && m.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query, filter],
  );

  return (
    <View style={styles.screen} testID="menu-screen">
      <Heading testID="menu-title">Hi {name}, what would you like?</Heading>
      <TextInput
        testID="menu-search"
        accessibilityLabel="Search the menu"
        placeholder="Search drinks and bakes"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        style={styles.input}
      />
      <Row style={{ justifyContent: 'flex-start', marginVertical: 6 }}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            testID={`menu-filter-${f.toLowerCase()}`}
            accessibilityRole="button"
            accessibilityLabel={`Show ${f}`}
            accessibilityState={{ selected: filter === f }}
            onPress={() => setFilter(f)}
            style={{
              paddingVertical: 7,
              paddingHorizontal: 14,
              borderRadius: 18,
              marginRight: 8,
              backgroundColor: filter === f ? colors.brand : colors.card,
              borderWidth: 1,
              borderColor: colors.line,
            }}
          >
            <Text style={{ color: filter === f ? colors.brandInk : colors.ink }}>{f}</Text>
          </Pressable>
        ))}
      </Row>
      <Text testID="menu-count" style={styles.muted}>
        {loading ? 'Loading menu…' : `${items.length} items`}
      </Text>
      {loading ? (
        <ActivityIndicator testID="menu-spinner" accessibilityLabel="Loading menu" color={colors.brand} style={{ margin: 24 }} />
      ) : (
        <FlatList
          testID="menu-list"
          data={items}
          keyExtractor={(m) => String(m.id)}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text testID="menu-empty" style={[styles.muted, { marginTop: 24, textAlign: 'center' }]}>
              Nothing matches your search
            </Text>
          }
          renderItem={({ item }) => {
            const fav = favorites.includes(item.id);
            return (
              <Pressable
                testID={`menu-item-${item.id}`}
                accessibilityRole="button"
                accessibilityLabel={`${item.name}, ${money(item.price)}${fav ? ', favorite' : ''}`}
                onPress={() => onOpenItem(item)}
                // Long-press marks a favourite. This is the app's long-press example.
                onLongPress={() => onToggleFavorite(item.id)}
                style={styles.card}
              >
                <Row>
                  <Text style={styles.text}>
                    {fav ? '★ ' : ''}
                    {item.name}
                  </Text>
                  <Text style={styles.text}>{money(item.price)}</Text>
                </Row>
                <Text style={styles.muted}>{item.category}</Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
}
