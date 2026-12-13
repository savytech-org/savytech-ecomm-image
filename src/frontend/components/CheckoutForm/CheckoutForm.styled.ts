
import styled from 'styled-components';
import Button from '../Button';

export const CheckoutForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px 18px;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 14px;
  box-shadow: 0 8px 25px rgba(11, 31, 58, 0.04);

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 30px 26px;
  }
`;

export const StateRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: 35% 55%;
    gap: 10%;
  }
`;

export const Title = styled.h1`
  margin: 0 0 8px;
  color: #0b1f3a;
  font-size: 23px;
  font-weight: 800;
`;

export const CardRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: 35% 35% 20%;
    gap: 5%;
  }
`;

export const SubmitContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  flex-direction: column-reverse;
  margin-top: 12px;

  ${({ theme }) => theme.breakpoints.desktop} {
    flex-direction: row;
    justify-content: flex-end;
    margin-top: 25px;
  }
`;

export const CartButton = styled(Button)`
  padding: 15px 28px;
  font-weight: 700;
  width: 100%;
  border: none;
  border-radius: 8px;
  background: #0b1f3a;
  color: #ffffff;
  cursor: pointer;

  &:hover {
    background: #d6a84f;
    color: #0b1f3a;
  }

  ${({ theme }) => theme.breakpoints.desktop} {
    width: inherit;
  }
`;

export const EmptyCartButton = styled(Button)`
  font-weight: 600;
  color: #dc6262;
  width: 100%;

  ${({ theme }) => theme.breakpoints.desktop} {
    width: inherit;
  }
`;
