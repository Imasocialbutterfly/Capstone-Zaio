import styled from "styled-components";

export const BookingCard = styled.div`
  position: sticky;
  top: 100px;
  width: 100%;
  max-width: 370px;
  border: 1px solid #dddddd;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  background: white;
`;

export const PricePerNight = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;

  span {
    font-weight: normal;
    font-size: 1rem;
    color: #717171;
  }
`;

export const BookingInputs = styled.div`
  border: 1px solid #b0b0b0;
  border-radius: 12px;
  overflow: hidden;
  margin: 24px 0;
`;

export const DateInputGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid #b0b0b0;
  border-radius: 12px;
  overflow: hidden;
  margin-top: 16px;
`;

export const DateInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px;

  &:first-child {
    border-right: 1px solid #b0b0b0;
  }

  label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: #222;
    margin-bottom: 4px;
    letter-spacing: 0.5px;
  }

  input {
    border: none;
    outline: none;
    background: transparent;
    font-size: 14px;
    font-weight: 500;
    color: #222;
    width: 100%;
    cursor: pointer;
    padding: 0;
  }

  input::-webkit-calendar-picker-indicator {
    cursor: pointer;
  }
`;

export const GuestSelector = styled.div`
  border: 1px solid #b0b0b0;
  border-top: none;
  border-radius: 0 0 12px 12px;
  padding: 12px;
`;

export const GuestLabel = styled.div`
  font-weight: 600;
  margin-bottom: 0.75rem;
`;

export const GuestControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const GuestRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;

  div {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
`;

export const GuestButton = styled.button`
  background: white;
  border: 1px solid #b0b0b0;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  font-size: 1.2rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;

  &:hover {
    border-color: #222222;
  }
`;

export const PriceBreakdown = styled.div`
  margin: 1.5rem 0;
  border-top: 1px solid #dddddd;
  padding-top: 1rem;
`;

export const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #dddddd;
  font-weight: 600;
`;

export const ReserveButton = styled.button`
  width: 100%;
  background: #ff5a5f;
  color: white;
  border: none;
  padding: 0.875rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #e00b41;
  }

  &:disabled {
    background: #ffb3b8;
    cursor: not-allowed;
  }
`;

export const PaymentDisclaimer = styled.div`
  text-align: center;
  font-size: 0.75rem;
  color: #717171;
  margin-top: 0.75rem;
`;