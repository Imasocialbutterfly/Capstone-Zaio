import React from "react";
import { Home, ShieldCheck, FileText } from "lucide-react";
import * as S from "./WhatToKnow.styled";

const WhatToKnow = ({ listing }) => (
  <S.WhatToKnowSection>
    <S.WhatToKnowContent>
      <S.WhatToKnowTitle>What to know</S.WhatToKnowTitle>
      <S.WhatToKnowGrid>
        <S.WhatToKnowColumn>
          <S.WhatToKnowHeading>
            <Home size={18} /> House rules
          </S.WhatToKnowHeading>
          <S.WhatToKnowItem>Check-in after 3:00 PM</S.WhatToKnowItem>
          <S.WhatToKnowItem>Checkout before 11:00 AM</S.WhatToKnowItem>
          <S.WhatToKnowItem>
            Maximum {listing.maxGuests} guests
          </S.WhatToKnowItem>
          {listing.rules?.slice(0, 3).map((rule, idx) => (
            <S.WhatToKnowItem key={idx}>{rule}</S.WhatToKnowItem>
          ))}
        </S.WhatToKnowColumn>

        <S.WhatToKnowColumn>
          <S.WhatToKnowHeading>
            <ShieldCheck size={18} /> Safety & property
          </S.WhatToKnowHeading>
          <S.WhatToKnowItem>
            Carbon monoxide alarm not reported
          </S.WhatToKnowItem>
          <S.WhatToKnowItem>Smoke alarm not reported</S.WhatToKnowItem>
          <S.WhatToKnowItem>
            Exterior security cameras may be present
          </S.WhatToKnowItem>
          <S.WhatToKnowItem>
            Property type: {listing.propertyType}
          </S.WhatToKnowItem>
        </S.WhatToKnowColumn>

        <S.WhatToKnowColumn>
          <S.WhatToKnowHeading>
            <FileText size={18} /> Cancellation policy
          </S.WhatToKnowHeading>
          <S.WhatToKnowItem>Free cancellation for 48 hours.</S.WhatToKnowItem>
          <S.WhatToKnowItem>
            Review the full cancellation policy before booking.
          </S.WhatToKnowItem>
          <S.WhatToKnowItem>
            Reservation dates can be changed subject to availability.
          </S.WhatToKnowItem>
        </S.WhatToKnowColumn>
      </S.WhatToKnowGrid>
    </S.WhatToKnowContent>
  </S.WhatToKnowSection>
);

export default WhatToKnow;
