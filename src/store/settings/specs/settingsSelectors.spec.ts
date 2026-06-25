import {
  selectInstallationUrl,
  selectBaseUrl,
  selectAllowedLoginMethods,
  selectIsSettingUrl,
} from '@/store/settings/settingsSelectors';
import { RootState } from '@/store';

const mockState = {
  settings: {
    installationUrl: 'https://app.chatwoot.com/',
    baseUrl: 'app.chatwoot.com',
    allowedLoginMethods: ['email', 'saml'],
    uiFlags: { isSettingUrl: false, isUpdating: false, isLocaleSet: false },
    localeValue: 'en',
    notificationSettings: {},
    webSocketUrl: 'wss://app.chatwoot.com/cable',
    theme: 'system',
    version: '',
    pushToken: '',
  },
} as unknown as RootState;

describe('Settings Selectors', () => {
  it('selectInstallationUrl returns installationUrl', () => {
    expect(selectInstallationUrl(mockState)).toBe('https://app.chatwoot.com/');
  });

  it('selectBaseUrl returns baseUrl', () => {
    expect(selectBaseUrl(mockState)).toBe('app.chatwoot.com');
  });

  it('selectAllowedLoginMethods returns allowedLoginMethods', () => {
    expect(selectAllowedLoginMethods(mockState)).toEqual(['email', 'saml']);
  });

  it('selectIsSettingUrl returns isSettingUrl flag', () => {
    expect(selectIsSettingUrl(mockState)).toBe(false);
  });
});
