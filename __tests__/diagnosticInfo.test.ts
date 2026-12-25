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

  it('passes through every native field', () => {
    const snapshot = { heliumSessionId: 'session', someNewField: 'value', report: 'report' };
    nativeGet.mockReturnValue(snapshot);

    expect(getDiagnosticInfo()).toStrictEqual(snapshot);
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
