import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  background: #f7f7f7;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.img`
  height: 40px;
  cursor: pointer;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: white;
  border: 1px solid #ebebeb;
  border-radius: 999px;
  cursor: pointer;
  color: #222;
  font-weight: 500;
  transition: 0.2s;

  &:hover {
    background: #f7f7f7;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }
`;

export const Content = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem 2rem;
`;

export const PageTitle = styled.h1`
  font-size: 2rem;
  color: #222;
  margin: 0 0 0.5rem 0;
`;

export const PageSubtitle = styled.p`
  color: #717171;
  margin: 0 0 2rem 0;
  font-size: 1rem;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

export const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  border: 1px solid #ebebeb;
`;

export const StatLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #717171;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.5rem;
`;

export const StatValue = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: #222;
`;

export const Table = styled.table`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  border-collapse: collapse;
`;

export const Thead = styled.thead`
  background: #f7f7f7;
`;

export const Th = styled.th`
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.85rem;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid #e0e0e0;
`;

export const Td = styled.td`
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
  font-size: 0.95rem;
  vertical-align: middle;
`;

export const Tr = styled.tr`
  &:last-child td {
    border-bottom: none;
  }

  &:hover {
    background: #fafafa;
  }
`;

export const PropertyCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const PropertyThumb = styled.img`
  width: 52px;
  height: 52px;
  border-radius: 8px;
  object-fit: cover;
  background: #eee;
`;

export const PropertyInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const PropertyTitle = styled.span`
  font-weight: 600;
  color: #222;
`;

export const PropertyMeta = styled.span`
  font-size: 0.8rem;
  color: #717171;
`;

export const GuestCell = styled.div`
  display: flex;
  flex-direction: column;
`;

export const GuestName = styled.span`
  font-weight: 600;
  color: #222;
`;

export const GuestEmail = styled.span`
  font-size: 0.8rem;
  color: #717171;
`;

export const StatusBadge = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  background: ${(p) =>
    p.$status === "confirmed"
      ? "#DCFCE7"
      : p.$status === "pending"
      ? "#FEF3C7"
      : "#FEE2E2"};
  color: ${(p) =>
    p.$status === "confirmed"
      ? "#166534"
      : p.$status === "pending"
      ? "#92400E"
      : "#991B1B"};
`;

export const EmptyState = styled.div`
  background: white;
  padding: 4rem 2rem;
  text-align: center;
  border-radius: 12px;
  color: #717171;
  border: 1px solid #ebebeb;
`;

export const LoadingState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  color: #ff385c;
  font-weight: 600;
`;

export const ErrorState = styled.div`
  background: #fee;
  border: 1px solid #f99;
  color: #c00;
  padding: 1rem 1.25rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
`;