
import styled from 'styled-components';
import Button from '../components/Button';

export const ProductDetail = styled.div`
  padding: 35px 0 60px;
  background: #f7f9fc;

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 65px 7% 80px;
  }
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  max-width: 1250px;
  margin: 0 auto;
  padding: 0 20px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 65px;
    align-items: start;
  }
`;

export const Image = styled.div<{ $src: string }>`
  width: 100%;
  min-height: 300px;
  background: #ffffff;
  background-image: ${({ $src }) => `url("${$src}")`};
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  border: 1px solid #e4eaf1;
  border-radius: 18px;

  ${({ theme }) => theme.breakpoints.desktop} {
    min-height: 520px;
  }
`;

export const Details = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  padding: 15px 5px;

  ${({ $fullWidth }) => $fullWidth && 'grid-column: 1 / -1;'}
`;

export const Name = styled.h1`
  margin: 0;
  color: #0b1f3a;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 800;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 38px;
  }
`;

export const Text = styled.p`
  margin: 0;
  color: #0b1f3a;
  font-size: 15px;
  font-weight: 600;
`;

export const Description = styled(Text)`
  color: #64748b;
  font-weight: 400;
  line-height: 1.9;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 16px;
  }
`;

export const ProductPrice = styled(Text)`
  color: #b48732;
  font-size: 25px;
  font-weight: 800;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 34px;
  }
`;

export const AddToCart = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 54px;
  border: none;
  border-radius: 9px;
  background: #0b1f3a;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #d6a84f;
    color: #0b1f3a;
  }

  ${({ theme }) => theme.breakpoints.desktop} {
    width: 260px;
  }
`;
