import React from "react";
import * as S from "./ExploreSection.styled";

const ExploreSection = ({ listing }) => {
  const area = listing.location || "this area";
  const nearby = listing.location || "Nearby";
  const yourArea = listing.location || "your area";

  return (
    <S.ExploreSection>
      <S.ExploreContent>
        <S.ExploreTitle>Explore other options in {area}</S.ExploreTitle>
        <S.ExploreGrid>
          <S.ExploreCard>
            <h3>{nearby} homes</h3>
            <p>Comfortable places to stay nearby</p>
          </S.ExploreCard>
          <S.ExploreCard>
            <h3>Apartments in {yourArea}</h3>
            <p>Modern apartments and rentals</p>
          </S.ExploreCard>
          <S.ExploreCard>
            <h3>Vacation rentals nearby</h3>
            <p>Find unique stays and experiences</p>
          </S.ExploreCard>
          <S.ExploreCard>
            <h3>Places to stay</h3>
            <p>Discover more Airbnb listings</p>
          </S.ExploreCard>
        </S.ExploreGrid>
      </S.ExploreContent>
    </S.ExploreSection>
  );
};

export default ExploreSection;
