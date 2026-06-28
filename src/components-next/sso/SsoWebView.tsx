import React, { useRef, useCallback } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { WebView, WebViewNavigation } from 'react-native-webview';
import { tailwind } from '@/theme';

interface SsoWebViewProps {
  url: string;
  onSuccess: (params: { email?: string; sso_auth_token?: string; error?: string }) => void;
  onCancel: () => void;
}

const SSO_SCHEME = 'chatwootapp://';

const SsoWebView = ({ url, onSuccess, onCancel }: SsoWebViewProps) => {
  const webViewRef = useRef<WebView>(null);

  const handleNavigationStateChange = useCallback(
    (navState: WebViewNavigation) => {
      const { url: navUrl } = navState;
      if (navUrl.startsWith(SSO_SCHEME)) {
        // Parse the callback URL
        try {
          const urlObj = new URL(navUrl);
          const email = urlObj.searchParams.get('email') || undefined;
          const sso_auth_token = urlObj.searchParams.get('sso_auth_token') || undefined;
          const error = urlObj.searchParams.get('error') || undefined;
          onSuccess({ email, sso_auth_token, error });
        } catch {
          onSuccess({ error: 'invalid-callback-url' });
        }
        return false;
      }
      return true;
    },
    [onSuccess],
  );

  const handleShouldStartLoad = useCallback(
    (event: { url: string }) => {
      if (event.url.startsWith(SSO_SCHEME)) {
        const urlObj = new URL(event.url);
        const email = urlObj.searchParams.get('email') || undefined;
        const sso_auth_token = urlObj.searchParams.get('sso_auth_token') || undefined;
        const error = urlObj.searchParams.get('error') || undefined;
        onSuccess({ email, sso_auth_token, error });
        return false;
      }
      return true;
    },
    [onSuccess],
  );

  return (
    <View style={tailwind.style('flex-1')}>
      <WebView
        ref={webViewRef}
        source={{ uri: url }}
        incognito={true}
        onNavigationStateChange={handleNavigationStateChange}
        onShouldStartLoadWithRequest={handleShouldStartLoad}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={tailwind.style('absolute inset-0 justify-center items-center bg-white')}>
            <ActivityIndicator size="large" />
          </View>
        )}
      />
    </View>
  );
};

export default SsoWebView;
