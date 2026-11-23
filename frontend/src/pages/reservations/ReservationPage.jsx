import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format, differenceInDays, addDays, eachDayOfInterval } from "date-fns";
import { Search } from "lucide-react";
import api from "../../utils/axiosInstance";
import Header from "../../components/layout/Header";
import { useAuth } from "../../hooks/useAuth";
import ListingHeaderBar from "../../components/listing/ListingHeaderBar";
import ListingImageGallery from "../../components/listing/ListingImageGallery";
import ListingOverview from "../../components/listing/ListingOverview";
import AvailabilityCalendar from "../../components/listing/AvailabilityCalendar";
import BookingCard from "../../components/listing/BookingCard";
import ReviewsSection from "../../components/listing/ReviewsSection";
import HostProfileSection from "../../components/listing/HostProfileSection";
import WhatToKnow from "../../components/listing/WhatToKnow";
import ExploreSection from "../../components/listing/ExploreSection";
import ListingFooter from "../../components/listing/ListingFooter";
import BookingSuccessModal from "../../components/listing/BookingSuccessModal";
import * as S from "./ReservationPage.styled";

const CLEANING_FEE = 45;
const SERVICE_FEE_RATE = 0.12;

// Normalise whatever the calendar/inputs give us to a "yyyy-MM-dd" string
// without shifting the date across timezones.
const toDateString = (value) =>
  typeof value === "string" ? value.slice(0, 10) : format(value, "yyyy-MM-dd");

const ReservationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, logout } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookedDates, setBookedDates] = useState([]);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [checkIn, setCheckIn] = useState(
    format(addDays(new Date(), 1), "yyyy-MM-dd"),
  );
  const [checkOut, setCheckOut] = useState(
    format(addDays(new Date(), 3), "yyyy-MM-dd"),
  );

  const [guests, setGuests] = useState({ adults: 1, children: 0, infants: 0 });

  const availableDates = useMemo(() => {
    if (!listing?.availability) return [];
    const dates = [];
    listing.availability.forEach((range) => {
      if (!range.available) return;
      eachDayOfInterval({
        start: new Date(range.start),
        end: new Date(range.end),
      }).forEach((day) => dates.push(format(day, "yyyy-MM-dd")));
    });
    return dates;
  }, [listing]);

  useEffect(() => {
    const fetchBookedDates = async () => {
      try {
        const { data } = await api.get(`/listings/${id}/booked-dates`);
        setBookedDates(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBookedDates();
  }, [id]);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const { data } = await api.get(`/listings/${id}`);
        setListing(data);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load listing");
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  // Seed a sensible default only once, when availability first loads.
  useEffect(() => {
    if (!availableDates.length) return;
    const firstDate = availableDates[0];
    setCheckIn(firstDate);
    setCheckOut(format(addDays(new Date(firstDate), 3), "yyyy-MM-dd"));
  }, [availableDates]);

  // ---------- DATE SELECTION ----------

  // Click 1 → set check-in (and clear check-out)
  // Click 2 → set check-out (only if it's after check-in)
  // Any click while a full range is already picked → start a new selection.
  const handleCalendarDateClick = (value) => {
    const date = toDateString(value);

    const startNewRange = !checkIn || (checkIn && checkOut) || date <= checkIn;

    if (startNewRange) {
      setCheckIn(date);
      setCheckOut("");
    } else {
      setCheckOut(date);
    }
  };

  // Keep the native date inputs in sync with the same rules.
  const handleCheckInInput = (value) => {
    setCheckIn(value);
    if (checkOut && value >= checkOut) setCheckOut("");
  };

  const handleCheckOutInput = (value) => {
    if (checkIn && value <= checkIn) return; // ignore invalid checkout
    setCheckOut(value);
  };

  const handleGuestChange = (type, operation) => {
    setGuests((prev) => {
      let next = prev[type] + (operation === "inc" ? 1 : -1);
      if (type === "adults" && next < 1) next = 1;
      if ((type === "children" || type === "infants") && next < 0) next = 0;
      return { ...prev, [type]: next };
    });
  };

  const nights =
    checkIn && checkOut
      ? Math.max(0, differenceInDays(new Date(checkOut), new Date(checkIn)))
      : 0;

  const totalPrice = listing ? listing.price * nights : 0;
  const serviceFee = totalPrice * SERVICE_FEE_RATE;
  const grandTotal = totalPrice + serviceFee + CLEANING_FEE;

  const handleReserve = async () => {
    if (!listing) return;
    if (!checkIn || !checkOut || nights <= 0) {
      alert("Please select valid dates");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/reservations", {
        listingId: listing._id,
        startDate: checkIn,
        endDate: checkOut,
        guests,
        totalPrice: grandTotal,
      });
      setReservationSuccess(true);
      setTimeout(() => navigate("/my-reservations"), 2500);
    } catch (err) {
      alert(err.response?.data?.error || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <S.Container>
        <S.LoadingSpinner />
      </S.Container>
    );
  }

  if (error) {
    return (
      <S.Container>
        <S.ErrorMessage>{error}</S.ErrorMessage>
      </S.Container>
    );
  }

  return (
    <>
      <Header
        user={currentUser}
        center={
          <S.SearchBar>
            <S.SearchText>Anywhere</S.SearchText>
            <S.Divider />
            <S.SearchText>Any week</S.SearchText>
            <S.Divider />
            <S.SearchText>Add guests</S.SearchText>
            <S.SearchButton>
              <Search size={16} />
            </S.SearchButton>
          </S.SearchBar>
        }
        onLogout={() => {
          logout();
          navigate("/");
        }}
      />

      <ListingHeaderBar listing={listing} />

      <S.Container>
        <S.Content>
          <ListingImageGallery images={listing.images} />

          <S.LeftColumn>
            <ListingOverview listing={listing} />
            <AvailabilityCalendar
              listing={listing}
              bookedDates={bookedDates}
              checkIn={checkIn}
              checkOut={checkOut}
              nights={nights}
              onDateClick={handleCalendarDateClick}
            />
          </S.LeftColumn>

          <S.RightColumn>
            <BookingCard
              listing={listing}
              checkIn={checkIn}
              checkOut={checkOut}
              setCheckIn={handleCheckInInput}
              setCheckOut={handleCheckOutInput}
              guests={guests}
              onGuestChange={handleGuestChange}
              nights={nights}
              totalPrice={totalPrice}
              serviceFee={serviceFee}
              cleaningFee={CLEANING_FEE}
              grandTotal={grandTotal}
              submitting={submitting}
              onReserve={handleReserve}
            />
          </S.RightColumn>
        </S.Content>

        <ReviewsSection />
        <HostProfileSection listing={listing} />
        <WhatToKnow listing={listing} />
      </S.Container>

      <ExploreSection listing={listing} />
      <ListingFooter />

      {reservationSuccess && (
        <BookingSuccessModal
          listing={listing}
          checkIn={checkIn}
          checkOut={checkOut}
        />
      )}
    </>
  );
};

export default ReservationPage;