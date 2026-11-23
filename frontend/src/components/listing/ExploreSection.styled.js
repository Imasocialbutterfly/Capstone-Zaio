import styled from "styled-components";

export const ExploreSection = styled.section`
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #ebebeb;
  padding: 48px 0;
`;

export const ExploreContent = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const ExploreTitle = styled.h2`
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 32px;
  color: #222;
`;

export const ExploreGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ExploreCard = styled.div`
  cursor: pointer;

  h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  p {
    color: #717171;
    font-size: 14px;
    line-height: 1.4;
    margin: 0;
  }

  &:hover {
    text-decoration: underline;
  }
`;