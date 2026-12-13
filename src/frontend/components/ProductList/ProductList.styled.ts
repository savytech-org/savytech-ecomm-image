
import styled from 'styled-components';

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 30px 0 35px;
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  padding: 12px 22px;
  border: 1px solid ${({ $active }) => $active ? '#0B1F3A' : '#DCE3EC'};
  border-radius: 30px;
  background: ${({ $active }) => $active ? '#0B1F3A' : '#FFFFFF'};
  color: ${({ $active }) => $active ? '#FFFFFF' : '#0B1F3A'};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #D6A84F;
    background: ${({ $active }) => $active ? '#0B1F3A' : '#F4F6FA'};
  }
`;

export const ProductList = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  width: 100%;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
  }

  @media (min-width: 1000px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 30px;
  }
`;
