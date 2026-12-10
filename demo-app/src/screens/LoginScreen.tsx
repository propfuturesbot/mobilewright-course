import React, { useState } from 'react';
import { ActivityIndicator, Switch, Text, TextInput, View } from 'react-native';
import { ACCOUNTS } from '../data';
import { Button, Heading, Row, colors, styles } from '../ui';

type Props = {
  showWelcome: boolean;
  onDismissWelcome: () => void;
  onSignedIn: (email: string, name: string, remember: boolean) => void;
};

export function LoginScreen({ showWelcome, onDismissWelcome, onSignedIn }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = () => {
    setError('');
    setBusy(true);
    // A short fake network delay. Tests must wait for the result, which is
    // exactly what Mobilewright's auto-waiting is for.
    setTimeout(() => {
      setBusy(false);
      const account = ACCOUNTS[email.trim().toLowerCase()];
      if (!account || account.password !== password) return setError('Wrong email or password');
      if (account.locked) return setError('This account is locked');
      onSignedIn(email.trim().toLowerCase(), account.name, remember);
    }, 900);
  };

  return (
    <View style={styles.screen} testID="login-screen">
      {showWelcome ? (
        <View style={styles.card} testID="welcome-banner">
          <Text testID="welcome-text" style={styles.text}>
            Welcome to Brew Stop. Order ahead and skip the queue.
          </Text>
          <Button testID="welcome-dismiss" title="Got it" kind="plain" onPress={onDismissWelcome} />
        </View>
      ) : null}
      <Heading testID="login-title">Sign in to Brew Stop</Heading>
      <TextInput
        testID="login-email"
        accessibilityLabel="Email"
        placeholder="Email"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        // Demo app only: stop iOS offering to save the password. That system sheet covers the
        // app and hides every element from tests. (Section 13 shows how to handle it instead.)
        autoComplete="off"
        textContentType="none"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        testID="login-password"
        accessibilityLabel="Password"
        placeholder="Password"
        placeholderTextColor={colors.muted}
        secureTextEntry
        autoComplete="off"
        textContentType="oneTimeCode"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <Row style={{ marginVertical: 8 }}>
        <Text style={styles.text}>Remember me</Text>
        <Switch testID="login-remember" accessibilityLabel="Remember me" value={remember} onValueChange={setRemember} />
      </Row>
      {error ? (
        <Text testID="login-error" style={styles.error}>
          {error}
        </Text>
      ) : null}
      {busy ? (
        <ActivityIndicator testID="login-spinner" accessibilityLabel="Signing in" color={colors.brand} style={{ margin: 12 }} />
      ) : (
        <Button testID="login-submit" title="Sign in" onPress={submit} disabled={!email || !password} />
      )}
      <Text style={[styles.muted, { marginTop: 16 }]} testID="login-hint">
        Demo account: demo@brewstop.app / coffee123
      </Text>
    </View>
  );
}
