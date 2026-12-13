
import Link from 'next/link';
import styled from 'styled-components';

export const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.otelBlue};
`;

export const NavBar = styled.nav`
  min-height: 82px;
  background-color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.lightBorderGray};
  position: relative;
  z-index: 20;
`;

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  min-height: 82px;
  padding: 12px 20px;

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 15px 7%;
  }
`;

export const NavBarBrand = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.otelBlue};
  flex-shrink: 0;
`;

export const BrandImg = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '✦';
    color: ${({ theme }) => theme.colors.otelYellow};
    font-size: 34px;
  }
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const BrandName = styled.span`
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: ${({ theme }) => theme.colors.otelBlue};
`;

export const BrandSubtitle = styled.span`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: ${({ theme }) => theme.colors.otelBlue};
`;

export const Navigation = styled.div<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  flex-direction: column;
  position: absolute;
  top: 82px;
  left: 0;
  width: 100%;
  padding: 20px;
  gap: 22px;
  background: white;
  border-bottom: 1px solid #dce3ec;
  box-shadow: 0 12px 20px rgba(11, 31, 58, 0.08);

  ${({ theme }) => theme.breakpoints.desktop} {
    display: flex;
    flex-direction: row;
    position: static;
    width: auto;
    padding: 0;
    gap: 28px;
    background: transparent;
    border: none;
    box-shadow: none;
  }
`;

export const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.otelBlue};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.otelYellow};
  }
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  min-height: 60px;
`;

export const MenuButton = styled.button`
  display: block;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.otelBlue};
  font-size: 25px;
  cursor: pointer;
  padding: 5px;

  ${({ theme }) => theme.breakpoints.desktop} {
    display: none;
  }
`;
