import React from "react";
import { reviewSummary, mockReviews } from "../../utils/mockReviews";
import * as S from "./ReviewsSection.styled";

const ReviewsSection = () => (
  <S.ReviewsSection>
    <S.ReviewSummary>
      {reviewSummary.map(({ Icon, label, value, percent }) => (
        <S.ReviewMetric key={label}>
          <Icon size={18} />
          <span>{label}</span>
          <S.ProgressBar>
            <S.ProgressFill width={`${percent}%`} />
          </S.ProgressBar>
          <strong>{value.toFixed(1)}</strong>
        </S.ReviewMetric>
      ))}
    </S.ReviewSummary>

    <S.ReviewsGrid>
      {mockReviews.map((review) => (
        <S.ReviewCard key={review.id}>
          <S.ReviewerHeader>
            <S.ReviewerAvatar src={review.avatar} alt={review.name} />
            <div>
              <S.ReviewerName>{review.name}</S.ReviewerName>
              <S.ReviewDate>{review.date}</S.ReviewDate>
            </div>
          </S.ReviewerHeader>
          <S.ReviewRating>{"★".repeat(review.rating)}</S.ReviewRating>
          <S.ReviewText>{review.text}</S.ReviewText>
        </S.ReviewCard>
      ))}
    </S.ReviewsGrid>
    <S.ShowAllReviewsButton>Show all reviews</S.ShowAllReviewsButton>
  </S.ReviewsSection>
);

export default ReviewsSection;