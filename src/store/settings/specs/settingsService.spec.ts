import axios from 'axios';
import { SettingsService } from '@/store/settings/settingsService';

jest.mock('@/services/APIService', () => ({
  apiService: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() },
}));

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('SettingsService.fetchCapabilities', () => {
  it('returns allowed_login_methods from API', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: { allowed_login_methods: ['email', 'saml'] },
    });
    const result = await SettingsService.fetchCapabilities('https://example.com/');
    expect(result).toEqual({ allowed_login_methods: ['email', 'saml'] });
    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://example.com/auth/api/v1/capabilities',
    );
  });

  it('falls back to email only on network error', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network Error'));
    const result = await SettingsService.fetchCapabilities('https://example.com/');
    expect(result).toEqual({ allowed_login_methods: ['email'] });
  });

  it('falls back to email only on 404 (old Chatwoot instance)', async () => {
    mockedAxios.get.mockRejectedValueOnce({ response: { status: 404 } });
    const result = await SettingsService.fetchCapabilities('https://example.com/');
    expect(result).toEqual({ allowed_login_methods: ['email'] });
  });
});
