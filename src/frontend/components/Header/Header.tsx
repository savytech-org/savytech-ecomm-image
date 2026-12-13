
'use client';

import { useState } from 'react';
import CartIcon from '../CartIcon';
import CurrencySwitcher from '../CurrencySwitcher';
import * as S from './Header.styled';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <S.Header>
      <S.NavBar>
        <S.Container>
          <S.NavBarBrand href="/" onClick={closeMenu}>
            <S.BrandImg>
  <S.BrandText>
    <S.BrandName>SAVYTECH</S.BrandName>
    <S.BrandSubtitle>ASTRONOMY STORE</S.BrandSubtitle>
  </S.BrandText>
</S.BrandImg>
          </S.NavBarBrand>

          <S.Navigation $open={menuOpen}>
            <S.NavLink href="/" onClick={closeMenu}>
              Home
            </S.NavLink>
            <S.NavLink href="/#hot-products" onClick={closeMenu}>
              Telescopes
            </S.NavLink>
            <S.NavLink href="/#hot-products" onClick={closeMenu}>
              Binoculars
            </S.NavLink>
            <S.NavLink href="/#hot-products" onClick={closeMenu}>
              Accessories
            </S.NavLink>
          </S.Navigation>

          <S.Controls>
            <CurrencySwitcher />
            <CartIcon />

            <S.MenuButton
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? '✕' : '☰'}
            </S.MenuButton>
          </S.Controls>
        </S.Container>
      </S.NavBar>
    </S.Header>
  );
};

export default Header;
