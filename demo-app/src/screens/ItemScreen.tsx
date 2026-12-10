import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SIZES, SIZE_EXTRA, money, type MenuItem, type Size } from '../data';
import { Button, Heading, Row, colors, styles } from '../ui';

type Props = {
  item: MenuItem;
  onBack: () => void;
  onAdd: (item: MenuItem, size: Size) => void;
};

export function ItemScreen({ item, onBack, onAdd }: Props) {
  const [size, setSize] = useState<Size>('Small');
  const [added, setAdded] = useState(false);
  const price = item.price + SIZE_EXTRA[size];

  return (
    <View style={styles.screen} testID="item-screen">
      <Button testID="item-back" title="Back to menu" kind="plain" onPress={onBack} style={{ alignSelf: 'flex-start' }} />
      <Heading testID="item-name">{item.name}</Heading>
      <Text testID="item-description" style={styles.text}>
        {item.description}
      </Text>
      <Text style={[styles.muted, { marginTop: 16 }]}>Size</Text>
      <Row style={{ justifyContent: 'flex-start', marginVertical: 8 }}>
        {SIZES.map((s) => (
          <Pressable
            key={s}
            testID={`item-size-${s.toLowerCase()}`}
            accessibilityRole="radio"
            accessibilityLabel={s}
            accessibilityState={{ selected: size === s, checked: size === s }}
            onPress={() => {
              setSize(s);
              setAdded(false);
            }}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 10,
              marginRight: 8,
              backgroundColor: size === s ? colors.brand : colors.card,
              borderWidth: 1,
              borderColor: colors.line,
            }}
          >
            <Text style={{ color: size === s ? colors.brandInk : colors.ink }}>{s}</Text>
          </Pressable>
        ))}
      </Row>
      <Text testID="item-price" style={[styles.text, { fontSize: 22, marginVertical: 10 }]}>
        {money(price)}
      </Text>
      <Button
        testID="item-add"
        title="Add to cart"
        onPress={() => {
          onAdd(item, size);
          setAdded(true);
        }}
      />
      {added ? (
        <Text testID="item-added" style={styles.success}>
          Added {size} {item.name} to your cart
        </Text>
      ) : null}
    </View>
  );
}
