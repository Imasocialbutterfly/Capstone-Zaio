import styled from "styled-components";

export const CalendarSection = styled.div`
  margin-top: 48px;
  padding-top: 48px;
  border-top: 1px solid #ebebeb;
  width: 100%;
  overflow: hidden;
`;

export const CalendarHeader = styled.div`
  margin-bottom: 32px;

  h2 {
    font-size: 24px;
    font-weight: 600;
  }

  p {
    color: #717171;
  }
`;

export const CalendarMonths = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export const CalendarMonth = styled.div`
  width: 100%;
  min-width: 0;
  overflow: hidden;
`;

export const MonthHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
`;

export const WeekRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(30px, 1fr));
  margin-bottom: 10px;

  span {
    text-align: center;
    font-size: 12px;
    color: #717171;
    font-weight: 600;
  }
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(30px, 1fr));
  gap: 4px;
  width: 100%;
`;

export const CalendarDay = styled.button`
  height: 38px;
  width: 38px;
  justify-self: center;
  border: none;
  border-radius: 50%;
  position: relative;

  background: ${({ $startEnd, $range }) =>
    $startEnd ? "#222" : $range ? "#ebebeb" : "transparent"};

  color: ${({ $startEnd, $booked }) =>
    $startEnd ? "#fff" : $booked ? "#b0b0b0" : "#222"};

  text-decoration: ${({ $booked }) => ($booked ? "line-through" : "none")};
  cursor: ${({ $booked }) => ($booked ? "not-allowed" : "pointer")};
  transition: 0.2s ease;
  font-size: 14px;

  &:hover {
    background: ${({ $booked }) => (!$booked ? "#f7f7f7" : undefined)};
  }
`;

export const EmptyCell = styled.div`
  height: 52px;
`;