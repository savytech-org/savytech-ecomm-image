
// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { DefaultTheme } from 'styled-components';

const Theme: DefaultTheme = {
  colors: {
    // Astronomy Shop brand colours
    otelBlue: '#0B1F3A',       // Deep navy: primary brand colour
    otelYellow: '#D6A84F',     // Gold: buttons and accents
    otelGray: '#071629',       // Dark navy: footer and dark sections
    otelRed: '#DC6262',

    // Backgrounds and borders
    backgroundGray: '#F4F6FA',
    lightBorderGray: '#DCE3EC',
    borderGray: '#CBD5E1',

    // Text colours
    textGray: '#172B45',
    textLightGray: '#64748B',
    white: '#FFFFFF',
  },

  breakpoints: {
    desktop: '@media (min-width: 768px)',
  },

  sizes: {
    mxLarge: '22px',
    mLarge: '20px',
    mMedium: '14px',
    mSmall: '12px',
    dxLarge: '58px',
    dLarge: '40px',
    dMedium: '18px',
    dSmall: '16px',
    nano: '8px',
  },

  fonts: {
    bold: '800',
    regular: '500',
    semiBold: '700',
    light: '400',
  },
};

export default Theme;
