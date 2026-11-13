import {
  Home as HomeIcon,
  MapPin,
  Star,
  PartyPopper,
  CheckCircle,
  Sparkles,
  Home,
} from "lucide-react";
import * as S from "./CreateListingSuccessModal.styled";

const CreateListingSuccessModal = ({ listing, onViewListings, onClose }) => {
  if (!listing) return null;

  return (
    <S.Overlay>
      <S.Modal>
        <S.Popper>
          <PartyPopper size={50} color="#FF385C" fill="#FF385C" />
        </S.Popper>

        <S.CheckWrap>
          <CheckCircle size={36} color="white" />
        </S.CheckWrap>

        <S.Heading>Listing Created Successfully!</S.Heading>

        <S.Subline>
          <Sparkles size={16} color="#FFD700" fill="#FFD700" />
          <span>Your property is now live!</span>
          <Sparkles size={16} color="#FFD700" fill="#FFD700" />
        </S.Subline>

        <S.ListingPreview>
          <S.PreviewTitleRow>
            <HomeIcon size={20} color="#FF385C" />
            <h3>{listing.title}</h3>
          </S.PreviewTitleRow>

          <S.PreviewLocationRow>
            <MapPin size={14} color="#666" />
            <span>
              {listing.address?.city}, {listing.address?.country}
            </span>
          </S.PreviewLocationRow>

          <S.PreviewFooter>
            <div>
              <S.PreviewPrice>
                R{listing.price}
                <span>/night</span>
              </S.PreviewPrice>
              <S.PreviewMeta>
                {listing.bedrooms} bed • {listing.bathrooms} bath
              </S.PreviewMeta>
            </div>
            <S.LiveBadge>
              <Star size={12} color="#10B981" fill="#10B981" />
              LIVE
            </S.LiveBadge>
          </S.PreviewFooter>
        </S.ListingPreview>

        <S.Helper>
          Your listing is now visible to guests. You can manage it from the
          "View Listings" section.
        </S.Helper>

        <S.Actions>
          <S.PrimaryButton onClick={onViewListings}>
            <Home size={16} />
            View All Listings
          </S.PrimaryButton>
          <S.SecondaryButton onClick={onClose}>Close</S.SecondaryButton>
        </S.Actions>

        <S.Footnote>You're one step closer to earning!</S.Footnote>
      </S.Modal>
    </S.Overlay>
  );
};

export default CreateListingSuccessModal;
