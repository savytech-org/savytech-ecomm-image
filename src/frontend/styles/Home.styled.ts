
import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 0 7%;
  }
`;

export const Row = styled.div`
  display: flex;
  width: 100%;
`;

export const Content = styled.div`
  width: 100%;
`;

export const HotProducts = styled.div`
  margin: 0;
  padding: 65px 0 75px;
  background: #f4f6fa;

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 90px 0 110px;
  }
`;

export const HotProductsTitle = styled.h1`
  margin: 0 0 12px;
  color: #0b1f3a;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.8px;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 42px;
  }
`;

export const Home = styled.div`
  width: 100%;
  overflow: hidden;
`;
