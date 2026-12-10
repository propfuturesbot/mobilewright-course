import React, { useState } from 'react';
import { Alert, Keyboard, ScrollView, Switch, Text, TextInput } from 'react-native';
import { Button, Heading, Row, colors, styles } from '../ui';

type Props = {
  email: string;
  name: string;
  onRename: (name: string) => void;
  onOpenHelp: () => void;
  onSignOut: () => void;
};

export function SettingsScreen({ email, name, onRename, onOpenHelp, onSignOut }: Props) {
  const [draft, setDraft] = useState(name);
  const [saved, setSaved] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const confirmSignOut = () =>
    Alert.alert('Sign out?', 'You will need to sign in again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: onSignOut },
    ]);

  return (
    <ScrollView style={styles.screen} testID="settings-screen" keyboardShouldPersistTaps="handled">
      <Heading testID="settings-title">Settings</Heading>
      <Text testID="settings-email" style={styles.muted}>
        Signed in as {email}
      </Text>

      <Text style={[styles.muted, { marginTop: 16 }]}>Display name</Text>
      <TextInput
        testID="settings-name"
        accessibilityLabel="Display name"
        placeholder="Your name"
        placeholderTextColor={colors.muted}
        value={draft}
        onChangeText={(t) => {
          setDraft(t);
          setSaved(false);
        }}
        style={styles.input}
      />
      <Button
        testID="settings-save"
        title="Save name"
        disabled={!draft.trim() || draft.trim() === name}
        onPress={() => {
          // Saving closes the keyboard, like most real forms.
          Keyboard.dismiss();
          onRename(draft.trim());
          setSaved(true);
        }}
      />
      {saved ? (
        <Text testID="settings-saved" style={styles.success}>
          Name saved
        </Text>
      ) : null}

      <Row style={{ marginTop: 16 }}>
        <Text style={styles.text}>Order updates</Text>
        <Switch
          testID="settings-order-updates"
          accessibilityLabel="Order updates"
          value={orderUpdates}
          onValueChange={setOrderUpdates}
        />
      </Row>
      <Row style={{ marginTop: 12 }}>
        <Text style={styles.text}>Marketing emails</Text>
        <Switch
          testID="settings-marketing"
          accessibilityLabel="Marketing emails"
          value={marketing}
          onValueChange={setMarketing}
        />
      </Row>

      <Button testID="settings-help" title="Help and feedback" kind="plain" onPress={onOpenHelp} style={{ marginTop: 20 }} />
      <Button testID="settings-signout" title="Sign out" kind="danger" onPress={confirmSignOut} />
      <Text testID="settings-version" style={[styles.muted, { marginVertical: 16 }]}>
        Brew Stop 1.0.0
      </Text>
    </ScrollView>
  );
}
