import React from "react";
import * as S from "./HostProfileSection.styled";

const HostProfileSection = ({ listing }) => {
  const hostName = listing.host?.profile?.firstName || listing.host?.username;
  const hostSince = listing.host?.createdAt
    ? new Date(listing.host.createdAt).getFullYear()
    : "—";

  return (
    <S.HostProfileSection>
      <S.HostProfileHeader>
        <S.HostProfileAvatar
          src={listing.host?.profile?.avatar || "/default-avatar.jpg"}
          alt={listing.host?.username}
        />
        <div>
          <S.HostProfileTitle>Hosted by {hostName}</S.HostProfileTitle>
          <S.HostProfileSubtitle>Host since {hostSince}</S.HostProfileSubtitle>
        </div>
      </S.HostProfileHeader>

      <S.HostStats>
        <S.HostStat>
          <strong>★ 4.95</strong>
          <span>Rating</span>
        </S.HostStat>
        <S.HostStat>
          <strong>98%</strong>
          <span>Response rate</span>
        </S.HostStat>
        <S.HostStat>
          <strong>1 hr</strong>
          <span>Response time</span>
        </S.HostStat>
      </S.HostStats>

      <S.HostBio>
        {listing.host?.profile?.bio ||
          `Hi, I'm ${hostName}. I enjoy welcoming guests and making sure they have a comfortable stay. Feel free to reach out if you have any questions about the property or surrounding area.`}
      </S.HostBio>

      <S.HostHighlights>
        <div>✓ Superhost</div>
        <div>✓ Experienced host</div>
        <div>✓ Helps guests feel at home</div>
      </S.HostHighlights>

      <S.ContactHostButton>Contact Host</S.ContactHostButton>

      <S.PaymentDisclaimerSection>
        <S.DisclaimerIcon />
        <span>
          To protect your payment, never transfer money or communicate outside
          of the Airbnb website or app.
        </span>
      </S.PaymentDisclaimerSection>
    </S.HostProfileSection>
  );
};

export default HostProfileSection;
