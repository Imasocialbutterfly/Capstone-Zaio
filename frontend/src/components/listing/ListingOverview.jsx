import React from "react";
import { Home, KeyRound, MapPin } from "lucide-react";
import * as S from "./ListingOverview.styled";

const ListingOverview = ({ listing }) => (
  <>
    <S.HostSection>
      <div>
        <S.HostHeading>
          Entire rental unit hosted by {listing.host?.username}
        </S.HostHeading>
        <S.PropertyDetails>
          {listing.maxGuests} guests · {listing.bedrooms} bedrooms ·{" "}
          {listing.bathrooms} bathrooms
        </S.PropertyDetails>
      </div>
      <S.HostAvatar src="/default-avatar.jpg" alt={listing.host?.username} />
    </S.HostSection>

    <S.FeatureList>
      <S.FeatureItem>
        <Home size={24} />
        <S.FeatureContent>
          <S.FeatureTitle>Entire place</S.FeatureTitle>
          <S.FeatureDescription>
            You'll have the entire rental unit to yourself.
          </S.FeatureDescription>
        </S.FeatureContent>
      </S.FeatureItem>
      <S.FeatureItem>
        <KeyRound size={24} />
        <S.FeatureContent>
          <S.FeatureTitle>Self check-in</S.FeatureTitle>
          <S.FeatureDescription>
            Check yourself in with the lockbox.
          </S.FeatureDescription>
        </S.FeatureContent>
      </S.FeatureItem>
      <S.FeatureItem>
        <MapPin size={24} />
        <S.FeatureContent>
          <S.FeatureTitle>Great location</S.FeatureTitle>
          <S.FeatureDescription>
            Conveniently located near local attractions.
          </S.FeatureDescription>
        </S.FeatureContent>
      </S.FeatureItem>
    </S.FeatureList>

    <S.DescriptionSection>
      <S.DescriptionHeading>About this place</S.DescriptionHeading>
      <S.Description>{listing.description}</S.Description>
    </S.DescriptionSection>

    <S.AmenitiesSection>
      <S.SectionTitle>What this place offers</S.SectionTitle>
      <S.AmenitiesGrid>
        {listing.amenities?.slice(0, 6).map((item, idx) => (
          <S.AmenityItem key={idx}>✓ {item}</S.AmenityItem>
        ))}
      </S.AmenitiesGrid>
    </S.AmenitiesSection>
  </>
);

export default ListingOverview;
