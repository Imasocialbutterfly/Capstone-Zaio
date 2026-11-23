import styled from "styled-components";

export const WhatToKnowSection = styled.section`
  border-top: 1px solid #ebebeb;
  padding: 48px 0 24px;
`;

export const WhatToKnowContent = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const WhatToKnowTitle = styled.h2`
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 40px;
`;

export const WhatToKnowGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const WhatToKnowColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

export const WhatToKnowHeading = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
`;

export const WhatToKnowItem = styled.div`
  font-size: 14px;
  line-height: 1.6;
  color: #484848;
  margin-bottom: 12px;
`;