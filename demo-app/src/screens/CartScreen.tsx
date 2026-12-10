import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SIZE_EXTRA, money, type MenuItem, type Size } from '../data';
import { Button, Heading, Row, styles } from '../ui';

export type CartLine = { item: MenuItem; size: Size; quantity: number };

type Props = {
  lines: CartLine[];
  onChangeQuantity: (index: number, delta: number) => void;
  onClear: () => void;
};

export const lineTotal = (l: CartLine) => (l.item.price + SIZE_EXTRA[l.size]) * l.quantity;

export function CartScreen({ lines, onChangeQuantity, onClear }: Props) {
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const total = lines.reduce((sum, l) => sum + lineTotal(l), 0);

  // Native alerts: the system draws these, not the app. Mobilewright sees them as dialogs.
  const confirmOrder = () =>
    Alert.alert('Place order?', `Your total is ${money(total)}.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Place order',
        onPress: () => {
          setOrderNumber(1042);
          onClear();
        },
      },
    ]);

  const confirmClear = () =>
    Alert.alert('Clear cart?', 'This removes every item.', [
      { text: 'Keep items', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: onClear },
    ]);

  if (orderNumber !== null && lines.length === 0) {
    return (
      <View style={styles.screen} testID="order-screen">
        <Heading testID="order-title">Order placed</Heading>
        <Text testID="order-number" style={styles.text}>
          Order #{orderNumber} is being prepared
        </Text>
        <Button testID="order-done" title="Done" onPress={() => setOrderNumber(null)} />
      </View>
    );
  }

  return (
    <View style={styles.screen} testID="cart-screen">
      <Heading testID="cart-title">Your cart</Heading>
      {lines.length === 0 ? (
        <Text testID="cart-empty" style={styles.muted}>
          Your cart is empty
        </Text>
      ) : (
        <ScrollView testID="cart-list">
          {lines.map((l, i) => {
            // The size is part of every ID, so a Small and a Large of the same drink stay distinct.
            const key = `${l.item.id}-${l.size.toLowerCase()}`;
            return (
            <View key={key} testID={`cart-line-${key}`} style={styles.card}>
              <Row>
                <Text testID={`cart-line-name-${key}`} style={styles.text}>
                  {l.size} {l.item.name}
                </Text>
                <Text testID={`cart-line-total-${key}`} style={styles.text}>
                  {money(lineTotal(l))}
                </Text>
              </Row>
              <Row style={{ justifyContent: 'flex-start' }}>
                <Button testID={`cart-minus-${key}`} title="−" kind="plain" onPress={() => onChangeQuantity(i, -1)} />
                <Text testID={`cart-qty-${key}`} style={[styles.text, { marginHorizontal: 16 }]}>
                  {l.quantity}
                </Text>
                <Button testID={`cart-plus-${key}`} title="+" kind="plain" onPress={() => onChangeQuantity(i, 1)} />
              </Row>
            </View>
            );
          })}
          <Row style={{ marginVertical: 12 }}>
            <Text style={styles.text}>Total</Text>
            <Text testID="cart-total" style={[styles.text, { fontWeight: '700' }]}>
              {money(total)}
            </Text>
          </Row>
          <Button testID="cart-checkout" title="Place order" onPress={confirmOrder} />
          <Button testID="cart-clear" title="Clear cart" kind="plain" onPress={confirmClear} />
        </ScrollView>
      )}
    </View>
  );
}
