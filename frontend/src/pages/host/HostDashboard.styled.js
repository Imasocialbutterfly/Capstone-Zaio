import styled from "styled-components";

export const HostDashboardContainer = styled.div`
  min-height: 100vh;
  background-color: #f7f7f7;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.img`
  height: 40px;
  cursor: pointer;
`;

export const WelcomeSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const WelcomeText = styled.h2`
  font-size: 1.2rem;
  font-weight: 500;
  margin: 0;
`;

export const MainContent = styled.div`
  display: flex;
  min-height: calc(100vh - 80px);
`;

export const ContentArea = styled.main`
  flex: 1;
  padding: 2rem;
`;

export const SectionTitle = styled.h1`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #333;
`;