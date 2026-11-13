import styled from "styled-components";

export const FormContainer = styled.form`
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  max-width: 800px;
`;

export const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

export const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #ff385c;
  }
`;

export const FormTextarea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #ff385c;
  }
`;

export const FormSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  background-color: white;

  &:focus {
    outline: none;
    border-color: #ff385c;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
`;

export const ImageDropZone = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 1rem;
  min-height: 120px;
  border: ${(p) => (p.$empty ? "2px dashed #ddd" : "none")};
  border-radius: 8px;
  padding: ${(p) => (p.$empty ? "20px" : "0")};
  justify-content: ${(p) => (p.$empty ? "center" : "flex-start")};
  align-items: center;
  background-color: ${(p) => (p.$empty ? "#fafafa" : "transparent")};
`;

export const ImageDropPlaceholder = styled.div`
  text-align: center;
  color: #666;
`;

export const ImagePreview = styled.div`
  position: relative;
  width: 120px;
  height: 120px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid #ddd;
  }
`;

export const ImageRemoveButton = styled.button`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff385c;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const ImageName = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  font-size: 10px;
  padding: 2px 4px;
  border-radius: 0 0 8px 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const UploadButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const UploadButton = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  background-color: #f7f7f7;
  border: 2px dashed #ddd;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #f0f0f0;
    border-color: #ccc;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  justify-content: flex-end;
`;

export const CancelButton = styled.button`
  padding: 12px 24px;
  background-color: transparent;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: #f7f7f7;
  }
`;

export const SubmitButton = styled.button`
  background-color: #ff385c;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;

  &:hover:not(:disabled) {
    background-color: #e31c5f;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;