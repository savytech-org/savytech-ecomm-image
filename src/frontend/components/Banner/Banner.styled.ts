
import styled from 'styled-components';
import Button from '../Button';

export const Banner = styled.section`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.otelGray};
  color: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  ${({ theme }) => theme.breakpoints.desktop} {
    flex-direction: row-reverse;
    min-height: 540px;
  }
`;

export const ImageContainer = styled.div`
  position: relative;
  min-height: 260px;
  overflow: hidden;
  background: #071629;

  ${({ theme }) => theme.breakpoints.desktop} {
    width: 50%;
    min-height: 540px;
  }
`;

export const BannerImg = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transform: ${({ $active }) =>
    $active ? 'scale(1)' : 'scale(1.05)'};
  transition:
    opacity 1s ease-in-out,
    transform 5s ease-in-out;
`;

export const SliderArrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  background: rgba(7, 22, 41, 0.65);
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:first-of-type {
    left: 15px;
  }

  &:nth-of-type(2) {
    right: 15px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.otelYellow};
    color: #071629;
  }
`;

export const SliderDots = styled.div`
  position: absolute;
  z-index: 2;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const SliderDot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '24px' : '9px')};
  height: 9px;
  padding: 0;
  border: none;
  border-radius: 20px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.otelYellow : '#ffffff'};
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
  cursor: pointer;
  transition: all 0.3s ease;
`;

export const TextContainer = styled.div`
  padding: 45px 25px;

  ${({ theme }) => theme.breakpoints.desktop} {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 50%;
    padding: 70px 7%;
  }
`;

export const Eyebrow = styled.p`
  color: ${({ theme }) => theme.colors.otelYellow};
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 3px;
`;

export const Title = styled.h1`
  margin: 10px 0 20px;
  font-size: 36px;
  line-height: 1.15;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};

  ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 54px;
  }
`;

export const Subtitle = styled.p`
  margin: 0 0 28px;
  max-width: 480px;
  font-size: 16px;
  line-height: 1.8;
  color: #D5DFEA;
`;

export const GoShoppingButton = styled(Button)`
  width: 100%;
  min-height: 50px;
  background: ${({ theme }) => theme.colors.otelYellow};
  color: ${({ theme }) => theme.colors.otelGray};
  border: none;
  font-weight: 800;

  ${({ theme }) => theme.breakpoints.desktop} {
    width: auto;
    padding: 0 30px;
  }
`;

export const TrustText = styled.p`
  margin-top: 28px;
  color: #91A5BB;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
`;
