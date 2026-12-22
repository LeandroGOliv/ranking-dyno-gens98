/** Main navigation, shared by the desktop header and the mobile menu. */
export const navLinks = [
  { to: '/', label: 'Início', exact: true },
  { to: '/ranking', label: 'Ranking', exact: false },
  { to: '/apoiadores', label: 'Apoiadores', exact: false },
] as const
