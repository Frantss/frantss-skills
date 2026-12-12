const flags = {
  savedCards: true,
  expressCheckout: false,
  onePageCheckout: false,
} as const;

export type FlagName = keyof typeof flags;

export function isEnabled(flag: FlagName) {
  return flags[flag];
}
