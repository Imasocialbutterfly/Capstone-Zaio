import React from "react";
import { format } from "date-fns";
import { CheckCircle2, CalendarCheck } from "lucide-react";
import * as S from "./BookingSuccessModal.styled";

const BookingSuccessModal = ({ listing, checkIn, checkOut }) => (
  <S.SuccessOverlay>
    <S.SuccessModal>
      <S.SuccessIcon>
        <CheckCircle2 size={48} />
      </S.SuccessIcon>
      <S.SuccessTitle>Reservation confirmed</S.SuccessTitle>
      <S.SuccessText>
        Your stay at {listing.title} has been booked.
      </S.SuccessText>
      <S.SuccessDetails>
        <CalendarCheck size={18} />
        <span>
          {format(new Date(checkIn), "dd MMM yyyy")}
          {" - "}
          {format(new Date(checkOut), "dd MMM yyyy")}
        </span>
      </S.SuccessDetails>
      <S.RedirectText>Taking you to My Reservations...</S.RedirectText>
    </S.SuccessModal>
  </S.SuccessOverlay>
);

export default BookingSuccessModal;
