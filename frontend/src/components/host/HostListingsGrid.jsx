import React from "react";
import { useNavigate } from "react-router-dom";
import { BedDouble, Bath, Users } from "lucide-react";
import * as S from "./HostListingsGrid.styled";

const HostListingsGrid = ({ listings, isLoading, onDelete, onCreateFirst }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return <S.LoadingState>Loading...</S.LoadingState>;
  }

  if (listings.length === 0) {
    return (
      <S.EmptyState>
        <p>You haven't created any listings yet.</p>
        <S.EmptyStateButton onClick={onCreateFirst}>
          Create Your First Listing
        </S.EmptyStateButton>
      </S.EmptyState>
    );
  }

  return (
    <S.Grid>
      {listings.map((listing) => (
        <S.Card key={listing._id}>
          <S.Image
            src={
              listing.images?.[0]?.url ||
              "https://via.placeholder.com/300x200?text=No+Image"
            }
            alt={listing.title}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x200?text=No+Image";
            }}
          />
          <S.Content>
            <S.Title>{listing.title}</S.Title>
            <S.Description>
              {listing.description && listing.description.length > 100
                ? `${listing.description.substring(0, 100)}...`
                : listing.description || "No description"}
            </S.Description>
            <S.Price>R{listing.price || "0"} / night</S.Price>
            <S.MetaRow>
              <S.MetaItem>
                <BedDouble size={16} />
                {listing.bedrooms || 0} bed
                {listing.bedrooms !== 1 ? "s" : ""}
              </S.MetaItem>
              <S.MetaItem>
                <Bath size={16} />
                {listing.bathrooms || 0} bath
                {listing.bathrooms !== 1 ? "s" : ""}
              </S.MetaItem>
              <S.MetaItem>
                <Users size={16} />
                {listing.maxGuests || 1} guest
                {listing.maxGuests !== 1 ? "s" : ""}
              </S.MetaItem>
            </S.MetaRow>
            <S.Actions>
              <S.ActionButton
                onClick={() => navigate(`/edit-listing/${listing._id}`)}
              >
                Edit
              </S.ActionButton>
              <S.DeleteButton onClick={() => onDelete(listing._id)}>
                Delete
              </S.DeleteButton>
            </S.Actions>
          </S.Content>
        </S.Card>
      ))}
    </S.Grid>
  );
};

export default HostListingsGrid;