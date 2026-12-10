import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, Linking, Pressable, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ACCOUNTS, MENU, type MenuItem, type Size } from './src/data';
import { CartScreen, type CartLine } from './src/screens/CartScreen';
import { HelpScreen } from './src/screens/HelpScreen';
import { ItemScreen } from './src/screens/ItemScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { MenuScreen } from './src/screens/MenuScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { StoresScreen } from './src/screens/StoresScreen';
import { colors } from './src/ui';

type Tab = 'menu' | 'cart' | 'stores' | 'settings';
type User = { email: string; name: string };

const TABS: { id: Tab; label: string }[] = [
  { id: 'menu', label: 'Menu' },
  { id: 'cart', label: 'Cart' },
  { id: 'stores', label: 'Stores' },
  { id: 'settings', label: 'Settings' },
];

// Keys for what the app remembers between launches.
const SEEN_WELCOME = 'brewstop.seenWelcome';
const REMEMBERED_USER = 'brewstop.user';

/**
 * Deep links the app understands (scheme "brewstop"):
 *   brewstop://menu | cart | stores | settings | help
 *   brewstop://item/5              open one menu item
 *   brewstop://cart?add=1,5,201    put items in the cart, then open the cart
 *   brewstop://login?as=demo       sign in as the demo user without the form
 * A link that needs a signed-in user signs the demo user in first.
 */
function parseLink(url: string) {
  const rest = url.replace(/^brewstop:\/\//, '');
  const [path, query = ''] = rest.split('?');
  const [screen = '', arg = ''] = path.split('/').filter(Boolean);
  const params: Record<string, string> = {};
  for (const pair of query.split('&').filter(Boolean)) {
    const [k, v = ''] = pair.split('=');
    params[k] = decodeURIComponent(v);
  }
  return { screen, arg, params };
}

function Root() {
  const insets = useSafeAreaInsets();
  const [ready, setReady] = useState(false);
  const [seenWelcome, setSeenWelcome] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<Tab>('menu');
  const [openItem, setOpenItem] = useState<MenuItem | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  const addToCart = useCallback((item: MenuItem, size: Size) => {
    setCart((lines) => {
      const i = lines.findIndex((l) => l.item.id === item.id && l.size === size);
      if (i === -1) return [...lines, { item, size, quantity: 1 }];
      return lines.map((l, n) => (n === i ? { ...l, quantity: l.quantity + 1 } : l));
    });
  }, []);

  const handleLink = useCallback(
    (url?: string | null) => {
      if (!url || !url.startsWith('brewstop://')) return;
      const { screen, arg, params } = parseLink(url);
      const demo = { email: 'demo@brewstop.app', name: ACCOUNTS['demo@brewstop.app'].name };

      setOpenItem(null);
      setShowHelp(false);

      if (screen === 'login') {
        setUser(params.as === 'demo' ? demo : null);
        setTab('menu');
        return;
      }
      setUser((u) => u ?? demo);

      if (screen === 'item') {
        const item = MENU.find((m) => m.id === Number(arg));
        setTab('menu');
        if (item) setOpenItem(item);
      } else if (screen === 'cart') {
        const ids = (params.add ?? '').split(',').map(Number).filter(Boolean);
        for (const id of ids) {
          const item = MENU.find((m) => m.id === id);
          if (item) addToCart(item, 'Small');
        }
        setTab('cart');
      } else if (screen === 'help') {
        setTab('settings');
        setShowHelp(true);
      } else if (screen === 'stores' || screen === 'settings' || screen === 'menu') {
        setTab(screen);
      }
    },
    [addToCart],
  );

  // On launch: read what the app remembered, then handle the link that opened it (if any).
  useEffect(() => {
    (async () => {
      const [seen, remembered] = await Promise.all([AsyncStorage.getItem(SEEN_WELCOME), AsyncStorage.getItem(REMEMBERED_USER)]);
      setSeenWelcome(seen === 'yes');
      if (remembered) setUser(JSON.parse(remembered) as User);
      handleLink(await Linking.getInitialURL());
      setReady(true);
    })();
    const sub = Linking.addEventListener('url', (e) => handleLink(e.url));
    return () => sub.remove();
  }, [handleLink]);

  // Android's hardware Back button: close the open item or the help page first.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showHelp) {
        setShowHelp(false);
        return true;
      }
      if (openItem) {
        setOpenItem(null);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [openItem, showHelp]);

  const signOut = () => {
    AsyncStorage.removeItem(REMEMBERED_USER);
    setUser(null);
    setCart([]);
    setFavorites([]);
    setOpenItem(null);
    setShowHelp(false);
    setTab('menu');
  };

  let body: React.ReactNode;
  if (!ready) {
    body = <ActivityIndicator testID="app-loading" color={colors.brand} style={{ flex: 1 }} />;
  } else if (!user) {
    body = (
      <LoginScreen
        // First launch only. Clearing the app's data brings the banner back.
        showWelcome={!seenWelcome}
        onDismissWelcome={() => {
          AsyncStorage.setItem(SEEN_WELCOME, 'yes');
          setSeenWelcome(true);
        }}
        onSignedIn={(email, name, remember) => {
          const u = { email, name };
          if (remember) AsyncStorage.setItem(REMEMBERED_USER, JSON.stringify(u));
          setUser(u);
        }}
      />
    );
  } else if (tab === 'menu') {
    body = openItem ? (
      <ItemScreen item={openItem} onBack={() => setOpenItem(null)} onAdd={addToCart} />
    ) : (
      <MenuScreen
        name={user.name}
        favorites={favorites}
        onToggleFavorite={(id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))}
        onOpenItem={setOpenItem}
      />
    );
  } else if (tab === 'cart') {
    body = (
      <CartScreen
        lines={cart}
        onClear={() => setCart([])}
        onChangeQuantity={(index, delta) =>
          setCart((lines) =>
            lines.map((l, n) => (n === index ? { ...l, quantity: l.quantity + delta } : l)).filter((l) => l.quantity > 0),
          )
        }
      />
    );
  } else if (tab === 'stores') {
    body = <StoresScreen />;
  } else {
    body = showHelp ? (
      <HelpScreen onBack={() => setShowHelp(false)} />
    ) : (
      <SettingsScreen
        email={user.email}
        name={user.name}
        onRename={(name) => setUser({ ...user, name })}
        onOpenHelp={() => setShowHelp(true)}
        onSignOut={signOut}
      />
    );
  }

  const cartCount = cart.reduce((n, l) => n + l.quantity, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>{body}</View>
      {ready && user ? (
        <View
          testID="tab-bar"
          accessibilityRole="tablist"
          style={{
            flexDirection: 'row',
            borderTopWidth: 1,
            borderTopColor: colors.line,
            backgroundColor: colors.card,
            paddingBottom: insets.bottom,
          }}
        >
          {TABS.map((t) => {
            const label = t.id === 'cart' && cartCount > 0 ? `Cart (${cartCount})` : t.label;
            return (
              <Pressable
                key={t.id}
                testID={`tab-${t.id}`}
                accessibilityRole="tab"
                accessibilityLabel={label}
                accessibilityState={{ selected: tab === t.id }}
                onPress={() => {
                  setTab(t.id);
                  setOpenItem(null);
                  setShowHelp(false);
                }}
                style={{ flex: 1, alignItems: 'center', paddingVertical: 12 }}
              >
                <Text style={{ color: tab === t.id ? colors.brand : colors.muted, fontWeight: tab === t.id ? '700' : '400' }}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Root />
    </SafeAreaProvider>
  );
}
