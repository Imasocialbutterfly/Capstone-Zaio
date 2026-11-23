import React from "react";
import { Share, Heart, Star } from "lucide-react";
import * as S from "./ListingHeaderBar.styled";

const ListingHeaderBar = ({ listing }) => (
  <S.ListingHeader>
    <S.ListingHeaderContent>
      <S.ListingInfo>
        <S.ListingTitle>{listing.title}</S.ListingTitle>
        <S.ListingMeta>
          <Star size={14} fill="currentColor" />
          <span>{listing.rating || 4.8}</span>
          <span>·</span>
          <span>{listing.reviewCount || 44} reviews</span>
        </S.ListingMeta>
      </S.ListingInfo>

      <S.ListingActions>
        <S.ActionButton>
          <Share size={16} />
          <span>Share</span>
        </S.ActionButton>
        <S.ActionButton>
          <Heart size={16} />
          <span>Save</span>
        </S.ActionButton>
      </S.ListingActions>
    </S.ListingHeaderContent>
  </S.ListingHeader>
);

export default ListingHeaderBar;