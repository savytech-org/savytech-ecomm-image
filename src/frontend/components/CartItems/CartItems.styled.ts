
import styled from 'styled-components';

export const CartItems = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 14px;
`;

export const CardItemsHeader = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 75px 85px 85px;
  gap: 10px;
  padding: 17px 12px;
  background: #0b1f3a;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: minmax(0, 1fr) 100px 110px 110px;
    gap: 20px;
    padding: 20px 24px;
    font-size: 14px;
  }

  > label:nth-child(2) {
    text-align: center;
  }

  > label:nth-child(n+3) {
    text-align: right;
  }
`;

export const CartItemImage = styled.img`
  width: 65px;
  height: 65px;
  flex-shrink: 0;
  border-radius: 9px;
  background: #f4f6fa;
  object-fit: contain;

  ${({ theme }) => theme.breakpoints.desktop} {
    width: 100px;
    height: 100px;
  }
`;

export const CartItem = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 75px 85px 85px;
  gap: 10px;
  padding: 18px 12px;
  align-items: center;
  border-bottom: 1px solid #e4eaf1;
  color: #0b1f3a;
  font-size: 12px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: minmax(0, 1fr) 100px 110px 110px;
    gap: 20px;
    padding: 24px;
    font-size: 14px;
  }

  > :nth-child(2) {
    display: flex;
    justify-content: center;
  }

  > :nth-child(n+3) {
    align-items: flex-end;
    min-width: 0;
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const CartItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
`;

export const NameContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #0b1f3a;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  cursor: pointer;

  p {
    margin: 0;
  }

  ${({ theme }) => theme.breakpoints.desktop} {
    gap: 18px;
    font-size: 15px;
  }
`;

export const PriceContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: flex-end;
  text-align: right;

  p {
    margin: 0;
    overflow-wrap: anywhere;
  }
`;

export const DataRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 20px 16px;
  gap: 20px;
  color: #64748b;
  font-size: 14px;

  ${({ theme }) => theme.breakpoints.desktop} {
    padding: 24px;
  }
`;

export const TotalText = styled.h3`
  margin: 0;
  color: #0b1f3a;
  font-size: 17px;
  font-weight: 800;
`;
