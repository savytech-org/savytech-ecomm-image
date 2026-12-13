
import styled from 'styled-components';
import RouterLink from 'next/link';

export const Link = styled(RouterLink)`
  display: block;
  height: 100%;
  text-decoration: none;
  color: inherit;
`;

export const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 18px;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 18px 38px rgba(11, 31, 58, 0.12);
    border-color: #d6a84f;
  }

  &:hover > div:first-child {
    transform: scale(1.04);
  }
`;

export const Image = styled.div<{ $src: string }>`
  width: 100%;
  height: 230px;
  background-color: #f4f6fa;
  background-image: ${({ $src }) =>
    $src ? `url("${$src}")` : 'none'};
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  border-radius: 12px;
  transition: transform 0.4s ease;

  ${({ theme }) => theme.breakpoints.desktop} {
    height: 260px;
  }
`;

export const ProductName = styled.p`
  min-height: 48px;
  margin: 20px 0 12px;
  color: #0b1f3a;
  font-size: 17px;
  font-weight: 750;
  line-height: 1.5;
`;

export const ProductPrice = styled.p`
  margin: 0;
  padding-top: 14px;
  border-top: 1px solid #edf0f4;
  color: #b48732;
  font-size: 22px;
  font-weight: 800;
`;

export const ViewProduct = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 46px;
  margin-top: 18px;
  border-radius: 8px;
  background: #0b1f3a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  transition: background 0.2s ease;

  ${Link}:hover & {
    background: #d6a84f;
    color: #0b1f3a;
  }
`;
