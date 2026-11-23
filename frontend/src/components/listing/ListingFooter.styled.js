import styled from "styled-components";

export const FooterSection = styled.footer`
  margin-top: 0;
  background: #ffffff;
  border-top: 1px solid #ebebeb;
  width: 100%;
`;

export const FooterContent = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 24px 24px;
`;

export const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 48px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  h4 {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
  }

  a {
    color: #222;
    text-decoration: none;
    font-size: 14px;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const FooterBottom = styled.div`
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid #dddddd;
  font-size: 14px;
  color: #717171;
`;