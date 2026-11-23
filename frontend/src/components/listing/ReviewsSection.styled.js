import styled from "styled-components";

export const ReviewsSection = styled.div`
  width: 100%;
  margin-top: 64px;
  border-top: 1px solid #ebebeb;
  padding-top: 48px;
`;

export const ReviewSummary = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 64px;
  margin-bottom: 64px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ReviewMetric = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  span {
    min-width: 120px;
    font-weight: 500;
  }

  strong {
    min-width: 35px;
  }
`;

export const ProgressBar = styled.div`
  flex: 1;
  height: 4px;
  background: #e5e5e5;
  border-radius: 999px;
`;

export const ProgressFill = styled.div`
  width: ${({ width }) => width};
  height: 100%;
  background: #222;
  border-radius: 999px;
`;

export const ReviewsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px 60px;
  margin-top: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ReviewCard = styled.div`
  width: 100%;
  box-sizing: border-box;
`;

export const ReviewerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

export const ReviewerAvatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
`;

export const ReviewerName = styled.div`
  font-weight: 600;
`;

export const ReviewDate = styled.div`
  color: #717171;
  font-size: 14px;
`;

export const ReviewRating = styled.div`
  color: #ffb400;
  margin: 0.25rem 0;
`;

export const ReviewText = styled.p`
  font-size: 0.9rem;
  line-height: 1.4;
`;

export const ShowAllReviewsButton = styled.button`
  margin-top: 40px;
  padding: 14px 24px;
  border: 1px solid #222;
  border-radius: 8px;
  background: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f7f7f7;
  }
`;