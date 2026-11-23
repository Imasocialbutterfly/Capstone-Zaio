import styled from "styled-components";
import { ShieldCheck } from "lucide-react";

export const HostProfileSection = styled.section`
  width: 100%;
  margin-top: 64px;
  padding-top: 48px;
  border-top: 1px solid #ebebeb;
`;

export const HostProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

export const HostProfileAvatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
`;

export const HostProfileTitle = styled.h2`
  margin: 0;
  font-size: 32px;
  font-weight: 600;
`;

export const HostProfileSubtitle = styled.p`
  margin-top: 6px;
  color: #717171;
`;

export const HostStats = styled.div`
  display: flex;
  gap: 48px;
  margin: 32px 0;
  flex-wrap: wrap;
`;

export const HostStat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 20px;
  }

  span {
    color: #717171;
    font-size: 14px;
  }
`;

export const HostBio = styled.p`
  max-width: 700px;
  line-height: 1.6;
  font-size: 16px;
`;

export const HostHighlights = styled.div`
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  div {
    font-weight: 500;
  }
`;

export const ContactHostButton = styled.button`
  margin-top: 32px;
  padding: 14px 24px;
  border: 1px solid #222;
  border-radius: 8px;
  background: white;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #f7f7f7;
  }
`;

export const PaymentDisclaimerSection = styled.div`
  margin-top: 32px;
  padding-top: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;

  span {
    font-size: 14px;
    line-height: 1.5;
    color: #717171;
  }
`;

export const DisclaimerIcon = styled(ShieldCheck)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
`;