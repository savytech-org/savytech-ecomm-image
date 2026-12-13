
import styled from 'styled-components';

export const Checkout = styled.div`
  max-width: 1250px;
  margin: 35px auto 70px;
  padding: 0 18px;

  ${({ theme }) => theme.breakpoints.desktop} {
    margin: 65px auto 90px;
    padding: 0 30px;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-bottom: 80px;

  ${({ theme }) => theme.breakpoints.desktop} {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "left right"
      "items items"
      "button button";
    gap: 40px;
  }
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 25px 20px;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 14px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-area: left;
    padding: 32px;
  }
`;

export const SectionTitle = styled.h4`
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 800;
  color: #0b1f3a;
  text-align: left;
`;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 25px 20px;
  background: #f4f6fa;
  border: 1px solid #e4eaf1;
  border-radius: 14px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-area: right;
    padding: 32px;
  }

  ${SectionTitle} {
    text-align: left;
  }
`;

export const ItemsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-area: items;
  }
`;

export const Title = styled.h1`
  text-align: left;
  margin: 0;
  font-size: 27px;
  line-height: 1.3;
  font-weight: 800;
  color: #0b1f3a;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 36px;
  }
`;

export const Subtitle = styled.h3`
  text-align: left;
  margin: 0;
  font-size: 15px;
  font-weight: 400;
  color: #64748b;
  line-height: 1.7;

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 17px;
  }
`;

export const OrderInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

export const InfoLabel = styled.span`
  font-weight: 800;
  color: #0b1f3a;
`;

export const InfoValue = styled.span`
  color: #64748b;
  overflow-wrap: anywhere;
`;

export const AddressText = styled.p`
  margin: 4px 0;
  font-size: 14px;
  color: #475569;
  text-align: left;
`;

export const ItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const OrderItem = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #e4eaf1;
  border-radius: 12px;

  ${({ theme }) => theme.breakpoints.desktop} {
    flex-wrap: nowrap;
    gap: 20px;
    padding: 20px;
  }
`;

export const ItemImage = styled.img`
  width: 75px;
  height: 75px;
  object-fit: contain;
  border-radius: 8px;
  background: #f4f6fa;
  flex-shrink: 0;

  ${({ theme }) => theme.breakpoints.desktop} {
    width: 100px;
    height: 100px;
  }
`;

export const ItemDetails = styled.div`
  flex: 1;
  min-width: 120px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ItemName = styled.h5`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0b1f3a;
`;

export const ItemQuantity = styled.p`
  margin: 0;
  font-size: 13px;
  color: #64748b;
`;

export const ItemPrice = styled.div`
  font-size: 16px;
  font-weight: 800;
  color: #b48732;
  text-align: right;
  white-space: nowrap;
`;

export const OrderSummary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px;
  background: #f4f6fa;
  border: 1px solid #e4eaf1;
  border-radius: 12px;
  margin-top: 12px;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  font-size: 14px;
  color: #64748b;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding-top: 16px;
  border-top: 1px solid #cbd5e1;
  margin-top: 5px;
`;

export const TotalLabel = styled.span`
  font-size: 18px;
  font-weight: 800;
  color: #0b1f3a;
`;

export const TotalAmount = styled.span`
  font-size: 20px;
  font-weight: 800;
  color: #b48732;
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-area: button;
  }
`;

export const DataRow = styled.div`
  display: grid;
  width: 100%;
  justify-content: space-between;
  grid-template-columns: 1fr 1fr;
  padding: 10px 0;
  border-top: solid 1px #e4eaf1;

  span:last-of-type {
    text-align: right;
  }
`;
