import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const customTikTokUI = `
    (function() {
      // 1. Injeta CSS para esconder o feed principal e a sidebar original
      const style = document.createElement('style');
      style.innerHTML = \`
        [data-e2e="feed-active"],
        [data-e2e="recommend-feed"],
        aside,
        [data-e2e="sidebar"] {
          display: none !important;
        }

        body, html {
          background-color: #000 !important;
          padding-bottom: 60px !important;
        }
      \`;
      document.head.appendChild(style);

      // 2. Cria a navbar customizada se ainda não existir
      if (!document.getElementById('custom-bottom-nav')) {
        const nav = document.createElement('div');
        nav.id = 'custom-bottom-nav';
        nav.style.cssText = 'position: fixed; bottom: 0; left: 0; width: 100%; height: 60px; background: #121212; display: flex; justify-content: space-around; align-items: center; z-index: 999999; border-top: 1px solid #222;';

        const buttons = [
          { label: 'Home', url: '/' },
          { label: 'DMs/Messages', url: '/messages' },
          { 
            label: 'Profile', 
            getUrl: () => {
              const profileLink = document.querySelector('a[href*="/@"]');
              return profileLink ? profileLink.getAttribute('href') : '/profile';
            } 
          }
        ];

        buttons.forEach(btn => {
          const button = document.createElement('button');
          button.innerText = btn.label;
          button.style.cssText = 'background: transparent; color: #fff; border: none; font-size: 14px; font-weight: bold; cursor: pointer; flex: 1; height: 100%;';
          button.onclick = function() {
            const targetUrl = btn.getUrl ? btn.getUrl() : btn.url;
            window.location.href = targetUrl;
          };
          nav.appendChild(button);
        });

        document.body.appendChild(nav);
      }
    })();
    true;
  `;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <WebView
        source={{ uri: 'https://www.tiktok.com' }}
        injectedJavaScript={customTikTokUI}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        setSupportMultipleWindows={false}
        userAgent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        onShouldStartLoadWithRequest={(request) => {
          return request.url.includes('tiktok.com');
        }}
        style={{ flex: 1 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
