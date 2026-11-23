import styled from "styled-components";

export const SuccessOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

export const SuccessModal = styled.div`
  background: white;
  width: 380px;
  padding: 32px;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
  animation: popup 0.25s ease;

  @keyframes popup {
    from {
      transform: scale(0.9);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

export const SuccessIcon = styled.div`
  display: flex;
  justify-content: center;
  color: #00a699;
  margin-bottom: 20px;
`;

export const SuccessTitle = styled.h2`
  margin: 0;
  font-size: 24px;
`;

export const SuccessText = styled.p`
  color: #717171;
  margin: 12px 0 20px;
`;

export const SuccessDetails = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-weight: 600;
`;

export const RedirectText = styled.p`
  margin-top: 24px;
  font-size: 14px;
  color: #717171;
`;