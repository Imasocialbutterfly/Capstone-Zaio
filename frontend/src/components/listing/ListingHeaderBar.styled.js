import styled from "styled-components";

export const ListingHeader = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 32px 24px 24px;
`;

export const ListingHeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const ListingInfo = styled.div`
  flex: 1;
`;

export const ListingTitle = styled.h1`
  font-size: 32px;
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 12px;
  color: #222;
`;

export const ListingMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: #222;

  svg {
    color: #ff385c;
  }
`;

export const ListingActions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  color: #222;
  text-decoration: underline;

  &:hover {
    opacity: 0.7;
  }
`;