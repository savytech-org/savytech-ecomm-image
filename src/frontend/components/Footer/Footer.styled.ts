
import Link from 'next/link';
import styled from 'styled-components';

export const Footer = styled.footer`
  padding: 65px 8% 25px;
  background: ${({ theme }) => theme.colors.otelGray};
  color: ${({ theme }) => theme.colors.white};
`;

export const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 45px;

  ${({ theme }) => theme.breakpoints.desktop} {
    grid-template-columns: 2fr 1fr 1.5fr;
    gap: 70px;
  }
`;

export const BrandSection = styled.div`
  max-width: 360px;
`;

export const BrandName = styled.h3`
  margin: 0 0 18px;
  color: ${({ theme }) => theme.colors.otelYellow};
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 1.5px;
`;

export const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
`;

export const SectionTitle = styled.h4`
  margin: 0 0 8px;
  color: ${({ theme }) => theme.colors.otelYellow};
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 2px;
`;

export const Description = styled.p`
  margin: 0;
  color: #B9C6D5;
  font-size: 14px;
  line-height: 1.9;
`;

export const FooterLink = styled(Link)`
  color: #B9C6D5;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.otelYellow};
  }
`;

export const BottomSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 25px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);

  ${({ theme }) => theme.breakpoints.desktop} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const Copyright = styled.p`
  margin: 0;
  color: #91A5BB;
  font-size: 12px;
`;

export const SessionInfo = styled.p`
  margin: 0;
  color: #91A5BB;
  font-size: 11px;
`;
