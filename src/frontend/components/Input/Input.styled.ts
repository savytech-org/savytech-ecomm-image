
import styled from 'styled-components';

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 14px 15px;
  outline: none;
  font-weight: 500;
  font-size: 15px;
  color: #0b1f3a;
  border-radius: 8px;
  background: #f7f9fc;
  border: 1px solid #dce3ec;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    border-color: #d6a84f;
    box-shadow: 0 0 0 3px rgba(214, 168, 79, 0.12);
    background: #ffffff;
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

export const InputLabel = styled.p`
  font-size: 14px;
  font-weight: 700;
  color: #172b45;
  margin: 0 0 9px;
`;

export const Select = styled.select`
  width: 100%;
  box-sizing: border-box;
  padding: 14px 15px;
  font-weight: 500;
  font-size: 15px;
  color: #0b1f3a;
  border-radius: 8px;
  background: #f7f9fc;
  border: 1px solid #dce3ec;
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: #d6a84f;
    box-shadow: 0 0 0 3px rgba(214, 168, 79, 0.12);
    background: #ffffff;
  }
`;

export const InputRow = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 18px;
`;

export const Arrow = styled.img.attrs({
  src: '/icons/Chevron.svg',
  alt: 'arrow',
})`
  position: absolute;
  right: 20px;
  width: 10px;
  height: 5px;
  top: 64px;
  pointer-events: none;
`;

