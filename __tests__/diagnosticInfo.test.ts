jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));

jest.mock('expo-file-system', () => ({}));

jest.mock('../src/HeliumPaywallSdkModule', () => ({
  __esModule: true,
  default: {
    setWrapperSdkInfo: jest.fn(),
    getDiagnosticInfo: jest.fn(),
  },
}));

import { getDiagnosticInfo } from '../src/index';
import HeliumPaywallSdkModule from '../src/HeliumPaywallSdkModule';

const nativeGet = HeliumPaywallSdkModule.getDiagnosticInfo as jest.Mock;

describe('getDiagnosticInfo', () => {
  afterEach(() => jest.restoreAllMocks());

  it('returns the native snapshot without unset values', () => {
    nativeGet.mockReturnValue({ userId: null, heliumSessionId: '', report: 'report' });

    expect(getDiagnosticInfo()).toStrictEqual({ heliumSessionId: '', report: 'report' });
  });

  it('returns undefined when native has no snapshot', () => {
    nativeGet.mockReturnValue(null);

    expect(getDiagnosticInfo()).toBeUndefined();
  });

  it('returns undefined instead of throwing when the native call fails', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    nativeGet.mockImplementation(() => {
      throw new Error('boom');
    });

    expect(getDiagnosticInfo()).toBeUndefined();
  });
});
