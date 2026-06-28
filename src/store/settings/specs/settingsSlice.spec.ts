import settingsReducer from '@/store/settings/settingsSlice';
import { settingsActions } from '@/store/settings/settingsActions';

jest.mock('@/utils/navigationUtils', () => ({ navigate: jest.fn() }));

jest.mock('@/i18n', () => ({ t: (key: string) => key }));

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn() }));

const initialState = {
  baseUrl: 'app.chatwoot.com',
  installationUrl: 'https://app.chatwoot.com/',
  uiFlags: { isSettingUrl: false, isUpdating: false, isLocaleSet: false },
  localeValue: 'en',
  notificationSettings: {
    account_id: 0,
    all_email_flags: [],
    all_push_flags: [],
    id: 0,
    selected_email_flags: [],
    selected_push_flags: [],
    user_id: 0,
  },
  webSocketUrl: 'wss://app.chatwoot.com/cable',
  theme: 'system',
  version: '',
  pushToken: '',
  allowedLoginMethods: ['email'],
};

describe('Settings Slice', () => {
  it('should handle initial state', () => {
    expect(settingsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should reset allowedLoginMethods to email on setInstallationUrl fulfilled', () => {
    const stateWithSaml = { ...initialState, allowedLoginMethods: ['email', 'saml'] };
    const action = {
      type: settingsActions.setInstallationUrl.fulfilled.type,
      payload: {
        installationUrl: 'https://example.com/',
        baseUrl: 'example.com',
        webSocketUrl: 'wss://example.com/cable',
      },
    };
    const state = settingsReducer(stateWithSaml, action);
    expect(state.allowedLoginMethods).toEqual(['email']);
  });

  it('should update allowedLoginMethods on fetchCapabilities fulfilled', () => {
    const action = {
      type: settingsActions.fetchCapabilities.fulfilled.type,
      payload: { allowed_login_methods: ['email', 'saml'] },
    };
    const state = settingsReducer(initialState, action);
    expect(state.allowedLoginMethods).toEqual(['email', 'saml']);
  });

  it('should set isSettingUrl on setInstallationUrl pending', () => {
    const action = { type: settingsActions.setInstallationUrl.pending.type };
    const state = settingsReducer(initialState, action);
    expect(state.uiFlags.isSettingUrl).toBe(true);
  });
});
