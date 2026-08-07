import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const customTikTokUI = `
    (function() {
      // 1. Meta Viewport (Fix do Zoom)
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.getElementsByTagName('head')[0].appendChild(meta);

      // 2. CSS para esconder a sidebar e ajustar a página
      const style = document.createElement('style');
      style.innerHTML = \`
        [data-e2e="feed-active"],
        [data-e2e="recommend-feed"],
        aside, 
        [data-e2e="sidebar"], 
        [class*="DivSideNav"],
        [class*="SideNav"],
        nav[class*="Nav"] {
          display: none !important;
          width: 0 !important;
          visibility: hidden !important;
        }

        body, html {
          background-color: #000 !important;
          padding-bottom: 60px !important;
          margin-bottom: 0 !important;
          overflow-x: hidden !important;
        }
      \`;
      document.head.appendChild(style);

      // 3. Remover elementos de sidebar da árvore DOM
      function removeSidebarElements() {
        const selectors = [
          'aside',
          '[data-e2e="sidebar"]',
          '[class*="DivSideNav"]',
          '[class*="SideNav"]'
        ];
        selectors.forEach(selector => {
          document.querySelectorAll(selector).forEach(el => {
            if (el && el.parentNode) {
              el.parentNode.removeChild(el);
            }
          });
        });
      }

      removeSidebarElements();

      const observer = new MutationObserver(() => {
        removeSidebarElements();
      });
      observer.observe(document.body, { childList: true, subtree: true });

      setInterval(removeSidebarElements, 1000);

      // 4. Cria a navbar customizada
      if (!document.getElementById('custom-bottom-nav')) {
        const nav = document.createElement('div');
        nav.id = 'custom-bottom-nav';
        nav.style.cssText = 'position: fixed; bottom: 0; left: 0; width: 100vw; height: 60px; background: #121212; display: flex; justify-content: space-around; align-items: center; z-index: 9999999; border-top: 1px solid #222; box-sizing: border-box;';

        const buttons = [
          { label: 'Home', url: '/' },
          { label: 'DMs/Messages', url: '/messages' },
          { 
            label: 'Profile', 
            getUrl: () => {
              // 1. Tenta encontrar links com '@' que pertençam ao menu do utilizador logado
              const userAvatarLink = document.querySelector('a[data-e2e="user-avatar"], [class*="DivHeaderUserContainer"] a[href*="/@"]');
              if (userAvatarLink && userAvatarLink.href) {
                return userAvatarLink.href;
              }
              
              // 2. Procura qualquer link que comece por '/@' fora de feeds
              const allUserLinks = Array.from(document.querySelectorAll('a[href*="/@"]'));
              const headerUserLink = allUserLinks.find(link => link.closest('header') || link.closest('[class*="Header"]'));
              if (headerUserLink) {
                return headerUserLink.href;
              }

              // 3. Fallback dinâmico: Se não encontrar o link no DOM, vai para as definições de conta
              return 'https://www.tiktok.com/setting';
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
