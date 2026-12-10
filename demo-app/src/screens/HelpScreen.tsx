import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Button, Heading, styles } from '../ui';

/**
 * The help page is a web page shown inside the app (a WebView).
 * It is written inline so the lesson works with no internet connection.
 */
const HELP_HTML = `<!doctype html>
<html lang="en">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brew Stop Help</title>
<style>
  body { font-family: -apple-system, Roboto, sans-serif; margin: 16px; color: #2B1D14; background: #FBF7F2; }
  h1 { font-size: 22px; }
  label { display: block; margin-top: 14px; font-size: 14px; }
  input, select, textarea { width: 100%; box-sizing: border-box; padding: 10px; font-size: 16px; margin-top: 4px; }
  button { margin-top: 16px; padding: 12px 16px; font-size: 16px; background: #8A4B2A; color: #fff; border: 0; border-radius: 8px; }
  details { margin: 8px 0; }
  #thanks { color: #1F6F43; margin-top: 16px; }
</style>
</head>
<body>
  <h1 id="help-heading">Help and feedback</h1>
  <details id="faq-hours">
    <summary>When are stores open?</summary>
    <p id="faq-hours-answer">Every store is open from 7 am to 9 pm.</p>
  </details>
  <details id="faq-refund">
    <summary>Can I get a refund?</summary>
    <p id="faq-refund-answer">Yes, within 24 hours of your order.</p>
  </details>
  <form id="feedback-form">
    <label for="fb-name">Your name</label>
    <input id="fb-name" name="name" placeholder="Name" data-testid="fb-name">
    <label for="fb-topic">Topic</label>
    <select id="fb-topic" name="topic" data-testid="fb-topic">
      <option value="order">My order</option>
      <option value="app">The app</option>
      <option value="store">A store</option>
    </select>
    <label for="fb-message">Message</label>
    <textarea id="fb-message" name="message" rows="3" placeholder="Tell us more" data-testid="fb-message"></textarea>
    <button id="fb-send" type="submit" data-testid="fb-send">Send feedback</button>
  </form>
  <p id="thanks" role="status"></p>
<script>
  document.getElementById('feedback-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fb-name').value || 'friend';
    var topic = document.getElementById('fb-topic').value;
    document.getElementById('thanks').textContent = 'Thanks, ' + name + '! We got your feedback.';
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ name: name, topic: topic }));
    }
  });
</script>
</body>
</html>`;

export function HelpScreen({ onBack }: { onBack: () => void }) {
  const [received, setReceived] = useState('');

  return (
    <View style={styles.screen} testID="help-screen">
      <Button testID="help-back" title="Back to settings" kind="plain" onPress={onBack} style={{ alignSelf: 'flex-start' }} />
      <Heading testID="help-title">Help</Heading>
      {received ? (
        // This line is native, outside the web page. It proves the page talked to the app.
        <Text testID="help-received" style={styles.success}>
          {received}
        </Text>
      ) : null}
      <WebView
        testID="help-webview"
        originWhitelist={['*']}
        source={{ html: HELP_HTML }}
        // Lets test tools look inside the web page.
        webviewDebuggingEnabled
        onMessage={(e) => {
          try {
            const data = JSON.parse(e.nativeEvent.data) as { name: string; topic: string };
            setReceived(`Feedback received from ${data.name} about ${data.topic}`);
          } catch {
            setReceived('Feedback received');
          }
        }}
        style={{ flex: 1, backgroundColor: 'transparent' }}
      />
    </View>
  );
}
