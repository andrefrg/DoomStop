import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  // Script JS + CSS para adaptar o layout Desktop a uma experiência Mobile NTV
  const customTikTokUI = `
    (function() {
      console.log('DoomStop TikTok DOM Inspection:', {
        sidebar: document.querySelector('aside, [data-e2e="sidebar"], [class*="DivSideNav"]'),
        header: document.querySelector('header[class*="Header"], [data-e2e="tiktok-header"]'),
        feed: document.querySelector('[data-e2e="feed-active"], [data-e2e="recommend-feed"], [class*="DivFeedContainer"]'),
        navLinks: document.querySelectorAll('aside a, [data-e2e="sidebar"] a'),
        svgs: document.querySelectorAll('aside svg, [data-e2e="sidebar"] svg')
      });

      const style = document.createElement('style');
      style.innerHTML = \`
        /* 1. Esconde o feed compulsivo ("For You" / Recomendados) */
        [data-e2e="feed-active"],
        [data-e2e="recommend-feed"],
        [class*="DivFeedContainer"] {
          display: none !important;
        }

        /* 2. Esconde o topo/cabeçalho inutil (barra de pesquisa Desktop, logo grande) */
        header[class*="Header"],
        [data-e2e="tiktok-header"] {
          display: none !important;
        }

        /* 3. Adapta o container principal para ocupar o ecrã todo */
        body, html {
          background-color: #000 !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow-x: hidden !important;
        }

        main, [class*="DivMainContainer"], [class*="DivBodyContainer"] {
          padding-left: 0 !important;
          margin-left: 0 !important;
          width: 100% !important;
          max-width: 100vw !important;
          padding-bottom: 60px !important; /* Espaço para a nova barra no fundo */
        }

        /* 4. Transforma a Sidebar Lateral numa Navbar Inferior Mobile */
        aside, 
        [data-e2e="sidebar"], 
        [class*="DivSideNav"] {
          position: fixed !important;
          bottom: 0 !important;
          top: auto !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          height: 60px !important;
          background-color: #121212 !important;
          border-top: 1px solid #222 !important;
          z-index: 999999 !important;
          display: flex !important;
          flex-direction: row !important;
          justify-content: space-around !important;
          align-items: center !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        /* Ajusta as listas e links dentro da barra para ficarem na horizontal */
        aside ul, 
        [data-e2e="sidebar"] ul, 
        [class*="DivSideNav"] ul,
        aside nav,
        [class*="NavContainer"] {
          display: flex !important;
          flex-direction: row !important;
          width: 100% !important;
          justify-content: space-around !important;
          align-items: center !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        /* Garante visibilidade e alinhamento dos links, listas e ícones SVG */
        aside a,
        [data-e2e="sidebar"] a,
        aside li,
        [data-e2e="sidebar"] li {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        aside svg,
        [data-e2e="sidebar"] svg {
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
          width: 28px !important;
          height: 28px !important;
        }

        /* Esconde apenas textos dentro da sidebar mantendo os wrappers de SVG visíveis */
        aside span, 
        [data-e2e="sidebar"] span {
          display: none !important;
        }

        aside span:has(svg),
        [data-e2e="sidebar"] span:has(svg) {
          display: flex !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        /* Esconde seções irrelevantes da sidebar desktop (contas sugeridas, footer) */
        [class*="DivUserList"],
        [class*="DivFooter"],
        [class*="DivDiscover"] {
          display: none !important;
        }
      \`;
      document.head.appendChild(style);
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
        // User-Agent Desktop para manter o acesso às DMs / Chats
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
