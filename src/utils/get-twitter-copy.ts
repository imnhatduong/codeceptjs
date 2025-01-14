export const REFERRAL_BASE_URL = 'https://app.defi.app/join/';

export const getJoinArenaCopy = (referralCode: string) => {
  const refLink = `${REFERRAL_BASE_URL}${referralCode}`;
  const joinArenaCopy = [
    encodeURIComponent(
      [
        `I entered @defidotapp's Degen Arena, a massive esports-themed beta tournament to reward every degen in DeFi.`,
        `Defi.app is the first decentralized “Everything” app, offering gasless and lightning-fast x-chain swaps, yield farming and perps all in one.`,
        `Enter the Degen Arena: ${refLink}`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Me: I'm done with crypto apps, they're too complicated.`,
        `Also me: Joins @defidotapp's Degen Arena beta because… no gas, no approvals, no bridge drama 👀`,
        `If you're over the hassle, want seamless swaps all while earning rewards, try it out. Seriously. ${refLink} #DegenArena`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Confession: I joined the Degen Arena on @defidotapp without knowing what to expect. But swapping without worrying about bridging, gas, or approvals….AND rewards?`,
        `Yeah, I'm sold. This app is INSANE.`,
        `Wanna see what it's about? Here's my link if you wanna try it too: ${refLink} #DegenArena`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Finally joined the Degen Arena beta tournament on @defidotapp!`,
        `It's a whole new way to compete and earn in crypto without all the gas and bridge drama. This has to be one of the best new apps I've seen in a while.`,
        `Wanna try it out? ${refLink} #DegenArena`,
      ].join('\n\n'),
    ),
  ];

  return joinArenaCopy[Math.floor(Math.random() * joinArenaCopy.length)];
};

export const getJoinFactionCopy = (
  referralCode: string,
  factionName: string,
) => {
  const refLink = `${REFERRAL_BASE_URL}${referralCode}`;
  const joinFactionCopy = [
    encodeURIComponent(
      [
        `I joined ${factionName} Faction on @defidotapp's Degen Arena, a massive esports-themed beta tournament to reward every degen in DeFi.`,
        `@defidotapp solved crypto's UX problem. Cefi + Defi all in one SuperApp,`,
        `Use my referral code and join my Faction to earn points on your swaps: ${refLink}`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Joined ${factionName} Faction in the Degen Arena on @defidotapp!`,
        `Trading in crypto just got way more easy and fun, and being part of a team means we earn rewards while swapping.`,
        `Wanna join us? Jump in! ${refLink}`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Just joined ${factionName} in @defidotapp's Degen Arena, where every trade and swap brings us closer to winning rewards as a team!`,
        `This is DeFi gamified—no gas, no hassle, just smooth cross-chain action and epic competition.`,
        `Come be part of it! ${refLink}`,
      ].join('\n\n'),
    ),
    encodeURIComponent(
      [
        `Thrilled to join ${factionName} on @defidotapp's Degen Arena! It's like DeFi meets esports, where every trade counts towards faction points and rewards.`,
        `You won't believe how smooth this app is—come see it for yourself!`,
        `${refLink}`,
      ].join('\n\n'),
    ),
  ];

  return joinFactionCopy[Math.floor(Math.random() * joinFactionCopy.length)];
};
