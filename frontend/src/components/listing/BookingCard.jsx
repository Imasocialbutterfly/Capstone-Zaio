import React from "react";
import { format } from "date-fns";
import * as S from "./BookingCard.styled";

const BookingCard = ({
  listing,
  checkIn,
  checkOut,
  setCheckIn,
  setCheckOut,
  guests,
  onGuestChange,
  nights,
  totalPrice,
  serviceFee,
  cleaningFee,
  grandTotal,
  submitting,
  onReserve,
}) => (
  <S.BookingCard>
    <S.PricePerNight>
      R{listing.price} <span>/ night</span>
    </S.PricePerNight>

    <S.BookingInputs>
      <S.DateInputGroup>
        <S.DateInputWrapper>
          <label>CHECK-IN</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={format(new Date(), "yyyy-MM-dd")}
          />
        </S.DateInputWrapper>
        <S.DateInputWrapper>
          <label>CHECKOUT</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || format(new Date(), "yyyy-MM-dd")}
          />
        </S.DateInputWrapper>
      </S.DateInputGroup>

      <S.GuestSelector>
        <S.GuestLabel>Guests</S.GuestLabel>
        <S.GuestControls>
          <S.GuestRow>
            <span>Adults (13+)</span>
            <div>
              <S.GuestButton onClick={() => onGuestChange("adults", "dec")}>
                -
              </S.GuestButton>
              <span>{guests.adults}</span>
              <S.GuestButton onClick={() => onGuestChange("adults", "inc")}>
                +
              </S.GuestButton>
            </div>
          </S.GuestRow>
          <S.GuestRow>
            <span>Children (2-12)</span>
            <div>
              <S.GuestButton onClick={() => onGuestChange("children", "dec")}>
                -
              </S.GuestButton>
              <span>{guests.children}</span>
              <S.GuestButton onClick={() => onGuestChange("children", "inc")}>
                +
              </S.GuestButton>
            </div>
          </S.GuestRow>
          <S.GuestRow>
            <span>Infants (under 2)</span>
            <div>
              <S.GuestButton onClick={() => onGuestChange("infants", "dec")}>
                -
              </S.GuestButton>
              <span>{guests.infants}</span>
              <S.GuestButton onClick={() => onGuestChange("infants", "inc")}>
                +
              </S.GuestButton>
            </div>
          </S.GuestRow>
        </S.GuestControls>
      </S.GuestSelector>
    </S.BookingInputs>

    <S.PriceBreakdown>
      {nights > 0 ? (
        <>
          <S.PriceRow>
            <span>
              R{listing.price} x {nights} nights
            </span>
            <span>R{totalPrice}</span>
          </S.PriceRow>
          <S.PriceRow>
            <span>Cleaning fee</span>
            <span>R{cleaningFee}</span>
          </S.PriceRow>
          <S.PriceRow>
            <span>Service fee</span>
            <span>R{serviceFee.toFixed(2)}</span>
          </S.PriceRow>
          <S.TotalRow>
            <strong>Total</strong>
            <strong>R{grandTotal.toFixed(2)}</strong>
          </S.TotalRow>
        </>
      ) : (
        <S.PriceRow>
          <span>Select your dates to see the total</span>
        </S.PriceRow>
      )}
    </S.PriceBreakdown>

    <S.ReserveButton
      onClick={onReserve}
      disabled={submitting || nights <= 0}
      style={nights <= 0 ? { opacity: 0.5, cursor: "not-allowed" } : undefined}
    >
      {submitting
        ? "Confirming..."
        : nights > 0
          ? `Reserve · R${grandTotal.toFixed(2)}`
          : "Select dates"}
    </S.ReserveButton>
    <S.PaymentDisclaimer>You won't be charged yet</S.PaymentDisclaimer>
  </S.BookingCard>
);

export default BookingCard;