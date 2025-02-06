import { getJoinArenaCopy, getJoinFactionCopy } from '../get-twitter-copy';
import { REFERRAL_BASE_URL } from '@/constants';

describe('getJoinArenaCopy', () => {
  it('should return a valid encoded tweet with the referral link', () => {
    const referralCode = 'testCode';
    const result = getJoinArenaCopy(referralCode);
    const refLink = `${REFERRAL_BASE_URL}${referralCode}`;

    expect(result).toContain(encodeURIComponent(refLink));
    expect(result).toContain(encodeURIComponent('@defidotapp'));
  });

  it('should return a different tweet on subsequent calls', () => {
    const referralCode = 'testCode';
    const result1 = getJoinArenaCopy(referralCode);
    const result2 = getJoinArenaCopy(referralCode);

    expect(result1).not.toBe(result2);
  });
});

describe('getJoinFactionCopy', () => {
  it('should return a valid encoded tweet with the referral link and faction name', () => {
    const referralCode = 'testCode';
    const factionName = 'testFaction';
    const result = getJoinFactionCopy(referralCode, factionName);
    const refLink = `${REFERRAL_BASE_URL}${referralCode}`;

    expect(result).toContain(encodeURIComponent(refLink));
    expect(result).toContain(encodeURIComponent(factionName));
    expect(result).toContain(encodeURIComponent('@defidotapp'));
  });

  it.skip('should return a different tweet on subsequent calls', () => {
    const referralCode = 'testCode';
    const factionName = 'testFaction';
    const result1 = getJoinFactionCopy(referralCode, factionName);
    const result2 = getJoinFactionCopy(referralCode, factionName);

    expect(result1).not.toBe(result2);
  });
});
