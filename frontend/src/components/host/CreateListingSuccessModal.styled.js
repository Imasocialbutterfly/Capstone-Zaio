import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const popIn = keyframes`
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1); }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: ${fadeIn} 0.25s ease-out;
`;

export const Modal = styled.div`
  position: relative;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  max-width: 480px;
  width: 90%;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: ${popIn} 0.3s ease-out;
  max-height: 85vh;
  overflow-y: auto;
`;

export const Popper = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 0.5rem;
`;

export const CheckWrap = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.3);
`;

export const Heading = styled.h2`
  margin: 0 0 0.75rem;
  color: #333;
  font-size: 1.5rem;
  font-weight: 700;
`;

export const Subline = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 0.75rem;
  color: #666;
`;

export const ListingPreview = styled.div`
  background: #f8fafc;
  border-radius: 12px;
  padding: 1rem;
  margin: 1rem 0;
  text-align: left;
  border: 1px solid #e2e8f0;
`;

export const PreviewTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 0.75rem;

  h3 {
    margin: 0;
    color: #333;
    font-size: 1.1rem;
  }
`;

export const PreviewLocationRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 0.5rem;

  span {
    color: #666;
    font-size: 0.85rem;
  }
`;

export const PreviewFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e2e8f0;
`;

export const PreviewPrice = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: #ff385c;

  span {
    font-size: 0.85rem;
    color: #666;
    font-weight: 400;
    margin-left: 2px;
  }
`;

export const PreviewMeta = styled.div`
  font-size: 0.75rem;
  color: #666;
`;

export const LiveBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  background: #f0fdf4;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid #bbf7d0;
  color: #10b981;
  font-size: 0.75rem;
  font-weight: 600;
`;

export const Helper = styled.p`
  color: #666;
  line-height: 1.5;
  margin: 0 0 1.5rem;
  font-size: 0.9rem;
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
`;

export const PrimaryButton = styled.button`
  padding: 10px 20px;
  background: #ff385c;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s ease;

  &:hover {
    background: #e31c5f;
  }
`;

export const SecondaryButton = styled.button`
  padding: 10px 20px;
  background: white;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background 0.2s ease;

  &:hover {
    background: #f7f7f7;
  }
`;

export const Footnote = styled.div`
  margin-top: 1rem;
  font-size: 0.75rem;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`;