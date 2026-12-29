import styled from "styled-components";
import theme from "../../../styles/theme";

export const Container = styled.button`
  width: 100%;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  padding: 0;
  overflow: hidden;
  border: none;
  border-radius: ${theme.radius.xxl};
  background: ${theme.colors.pine};
  box-shadow: ${theme.shadows.raised};
  color: ${theme.colors.inkInverse};
  text-align: left;
  cursor: pointer;
  transition: transform 0.1s ease;

  &:active {
    transform: scale(0.98);
  }
`;

// A arte já traz o nome do retiro: aparece inteira, sem texto por cima.
export const Image = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
`;

export const Info = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md} ${theme.spacing.base};
`;

export const Text = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;

  > strong {
    font-size: 15px;
    font-weight: 700;
  }

  > span {
    font-size: 12px;
    color: ${theme.colors.inkInverseMuted};
  }
`;

export const Cta = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.pill};
  background: ${theme.colors.secondary};
  color: ${theme.colors.pine};
  font-size: 13px;
  font-weight: 700;
`;
