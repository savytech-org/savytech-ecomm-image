
import styled from 'styled-components';
import Button from '../components/Button';

export const Cart = styled.div`
  min-height: 60vh;
  margin: 35px 18px 70px;

  ${({ theme }) => theme.breakpoints.desktop} {
    max-width: 1250px;
    margin: 65px auto 90px;
    padding: 0 30px;
  }
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 35px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: minmax(0, 1.5fr) minmax(300px, 0.8fr);
    gap: 45px;
    align-items: start;
  }
`;

export const CarTitle = styled.h1`
  margin: 0;
  color: #0b1f3a;
  font-size: 27px;
  font-weight: 800;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 36px;
  }
`;

export const Header = styled.div`
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;

  ${({ theme }) => theme.breakpoints.desktop} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: #0b1f3a;
  font-size: 25px;
  font-weight: 800;
  text-align: center;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 34px;
  }
`;

export const Subtitle = styled.h3`
  margin: 0;
  color: #64748b;
  font-size: 15px;
  font-weight: 400;
  text-align: center;
  line-height: 1.7;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 17px;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

export const EmptyCartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
  align-items: center;
  justify-content: center;
  min-height: 420px;
  margin: 25px 0 70px;
  padding: 35px 20px;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 18px;
  text-align: center;
`;

export const EmptyCartButton = styled(Button)`
  padding: 10px 18px;
  border: 1px solid #d6a84f;
  border-radius: 8px;
  background: #ffffff;
  color: #0b1f3a;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #0b1f3a;
    color: #ffffff;
  }
`;
