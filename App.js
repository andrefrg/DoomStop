import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

const injectedJS = `
  (function() {
    // Inject custom CSS to hide "For You" navigation tabs and feed items
    const style = document.createElement('style');
    style.innerHTML = \`
      a[href*="/foryou"],
      a[href*="/explore"],
      [data-e2e="navigation-foryou"],
      [data-e2e="recommend-list-item-container"] {
        display: none !important;
      }
    \`;
    document.head.appendChild(style);

    // Function to hide elements matching selectors
    function hideElements() {
      const selectors = [
        'a[href*="/foryou"]',
        '[data-e2e="navigation-foryou"]'
      ];
      selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
          el.style.setProperty('display', 'none', 'important');
        });
      });
    }

    // Run initial check
    hideElements();

    // Use MutationObserver to continually hide dynamic elements
    const observer = new MutationObserver(function(mutations) {
      hideElements();
    });

    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
  })();
  true; // Required for WebView injectedJavaScript execution
`;

export default function App() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://www.tiktok.com/following' }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        sharedCookiesEnabled={true}
        injectedJavaScript={injectedJS}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
