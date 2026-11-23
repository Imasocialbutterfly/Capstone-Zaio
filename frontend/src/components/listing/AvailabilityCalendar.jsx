import React from "react";
import {
  format,
  addDays,
  eachDayOfInterval,
  startOfMonth,
  endOfMonth,
  getDay,
  parseISO,
  isBefore,
  startOfDay,
  differenceInDays,
} from "date-fns";
import * as S from "./AvailabilityCalendar.styled";

const buildMonthDays = (monthDate) => {
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const firstWeekDay = getDay(monthStart);
  const days = [];
  for (let i = 0; i < firstWeekDay; i++) days.push(null);
  days.push(...eachDayOfInterval({ start: monthStart, end: monthEnd }));
  return days;
};

const WeekHeader = () => (
  <S.WeekRow>
    <span>Su</span>
    <span>Mo</span>
    <span>Tu</span>
    <span>We</span>
    <span>Th</span>
    <span>Fr</span>
    <span>Sa</span>
  </S.WeekRow>
);

const MonthGrid = ({ monthDate, bookedDates, checkIn, checkOut, onDateClick }) => {
  const days = buildMonthDays(monthDate);
  const today = startOfDay(new Date());

  const isBooked = (date) => {
    const d = startOfDay(date);
    return bookedDates.some((booking) => {
      const start = startOfDay(new Date(booking.startDate));
      const end = startOfDay(new Date(booking.endDate));
      return d >= start && d <= end;
    });
  };

  // checkIn / checkOut are "yyyy-MM-dd" strings, or "" while picking.
  const getStatus = (date) => {
    const current = format(date, "yyyy-MM-dd");
    const hasIn = !!checkIn;
    const hasOut = !!checkOut;
    return {
      startEnd: (hasIn && current === checkIn) || (hasOut && current === checkOut),
      range: hasIn && hasOut && current > checkIn && current < checkOut,
    };
  };

  return (
    <S.CalendarMonth>
      <S.MonthHeading>{format(monthDate, "MMMM yyyy")}</S.MonthHeading>
      <WeekHeader />
      <S.CalendarGrid>
        {days.map((date, index) => {
          if (!date) return <S.EmptyCell key={index} />;
          const booked = isBooked(date);
          const isPast = isBefore(startOfDay(date), today);
          const disabled = booked || isPast;
          const { startEnd, range } = getStatus(date);

          return (
            <S.CalendarDay
              key={index}
              $booked={booked}
              $startEnd={startEnd}
              $range={range}
              disabled={disabled}
              onClick={() => {
                if (disabled) return;
                // Send the yyyy-MM-dd string straight up.
                // The parent decides whether this click is check-in or check-out.
                onDateClick(format(date, "yyyy-MM-dd"));
              }}
            >
              {format(date, "d")}
            </S.CalendarDay>
          );
        })}
      </S.CalendarGrid>
    </S.CalendarMonth>
  );
};

const AvailabilityCalendar = ({
  listing,
  bookedDates,
  checkIn,
  checkOut,
  nights, // still used for display fallback, but we recompute safely
  onDateClick,
}) => {
  const currentMonth = new Date();
  const secondMonth = addDays(endOfMonth(currentMonth), 1);

  const hasRange = !!checkIn && !!checkOut;
  const safeNights = hasRange
    ? Math.max(0, differenceInDays(parseISO(checkOut), parseISO(checkIn)))
    : 0;

  const heading = hasRange
    ? `${safeNights} night${safeNights === 1 ? "" : "s"} in ${listing.title}`
    : checkIn
      ? `Select a checkout date in ${listing.title}`
      : "Select your dates";

  const subHeading = checkIn
    ? hasRange
      ? `${format(parseISO(checkIn), "dd MMM yyyy")} – ${format(
          parseISO(checkOut),
          "dd MMM yyyy",
        )}`
      : `${format(parseISO(checkIn), "dd MMM yyyy")} – Select checkout`
    : "Choose your check-in date";

  return (
    <S.CalendarSection>
      <S.CalendarHeader>
        <h2>{heading}</h2>
        <p>{subHeading}</p>
      </S.CalendarHeader>

      <S.CalendarMonths>
        <MonthGrid
          monthDate={currentMonth}
          bookedDates={bookedDates}
          checkIn={checkIn}
          checkOut={checkOut}
          onDateClick={onDateClick}
        />
        <MonthGrid
          monthDate={secondMonth}
          bookedDates={bookedDates}
          checkIn={checkIn}
          checkOut={checkOut}
          onDateClick={onDateClick}
        />
      </S.CalendarMonths>
    </S.CalendarSection>
  );
};

export default AvailabilityCalendar;