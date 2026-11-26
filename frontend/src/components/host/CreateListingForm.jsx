import React, { useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import * as S from "./CreateListingForm.styled";
import { API_ROOT } from "../../utils/apiConfig";

const EMPTY_LISTING = {
  title: "",
  description: "",
  address: {
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  },
  price: "",
  propertyType: "apartment",
  bedrooms: 1,
  bathrooms: 1,
  maxGuests: 1,
  amenities: [],
  images: [],
  rules: [],
};

const CreateListingForm = ({ currentUserId, onSuccess, onCancel }) => {
  const [newListing, setNewListing] = useState(EMPTY_LISTING);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    setIsUploading(true);
    try {
      const imagePromises = files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (evt) =>
              resolve({
                preview: evt.target.result,
                file,
                name: file.name,
                type: file.type,
                size: file.size,
              });
            reader.readAsDataURL(file);
          }),
      );
      const newImages = await Promise.all(imagePromises);
      setUploadedImages((prev) => [...prev, ...newImages]);
      setImageFiles((prev) => [...prev, ...files]);
    } catch (error) {
      console.error("Error processing images:", error);
      alert("Error processing images");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = (index) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !newListing.title ||
      !newListing.description ||
      !newListing.price ||
      !newListing.address.street ||
      !newListing.address.city ||
      !newListing.address.country
    ) {
      alert("Please fill in all required fields");
      return;
    }

    if (uploadedImages.length === 0) {
      alert("Please upload at least one image");
      return;
    }

    try {
      const imageUrls = uploadedImages.map((img) => ({
        url: img.preview,
        caption: img.name,
      }));

      const token = localStorage.getItem("token");

      const listingData = {
        ...newListing,
        images: imageUrls,
        price: parseFloat(newListing.price),
        bedrooms: parseInt(newListing.bedrooms),
        bathrooms: parseInt(newListing.bathrooms),
        maxGuests: parseInt(newListing.maxGuests),
        host: currentUserId,
      };

      const response = await fetch(
        `${API_ROOT}/listings/create`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(listingData),
        },
      );

      const responseText = await response.text();

      if (response.ok) {
        const createdListing = JSON.parse(responseText);
        setNewListing(EMPTY_LISTING);
        setUploadedImages([]);
        setImageFiles([]);
        onSuccess(createdListing);
      } else {
        try {
          const errorData = JSON.parse(responseText);
          alert(errorData.error || "Failed to create listing");
        } catch {
          alert("Server error: " + responseText.substring(0, 100));
        }
      }
    } catch (error) {
      console.error("Network error creating listing:", error);
      alert("Network error: " + error.message);
    }
  };

  return (
    <S.FormContainer onSubmit={handleSubmit}>
      <S.FormGroup>
        <S.FormLabel>Title *</S.FormLabel>
        <S.FormInput
          type="text"
          value={newListing.title}
          onChange={(e) =>
            setNewListing({ ...newListing, title: e.target.value })
          }
          required
          placeholder="Beautiful apartment in city center"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.FormLabel>Description *</S.FormLabel>
        <S.FormTextarea
          value={newListing.description}
          onChange={(e) =>
            setNewListing({ ...newListing, description: e.target.value })
          }
          required
          placeholder="Describe your property..."
          rows="4"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.FormLabel>Images * (At least 1 required)</S.FormLabel>
        <S.ImageDropZone $empty={uploadedImages.length === 0}>
          {uploadedImages.length === 0 ? (
            <S.ImageDropPlaceholder>
              <ImageIcon size={40} style={{ marginBottom: 10, opacity: 0.5 }} />
              <p>No images uploaded yet</p>
            </S.ImageDropPlaceholder>
          ) : (
            uploadedImages.map((image, index) => (
              <S.ImagePreview key={index}>
                <img src={image.preview} alt={`Preview ${index + 1}`} />
                <S.ImageRemoveButton
                  type="button"
                  onClick={() => removeImage(index)}
                >
                  <X size={14} />
                </S.ImageRemoveButton>
                <S.ImageName>{image.name}</S.ImageName>
              </S.ImagePreview>
            ))
          )}
        </S.ImageDropZone>

        <S.UploadButtonWrapper>
          <S.UploadButton>
            <ImageIcon size={20} />
            {isUploading ? "Uploading..." : "Choose Images"}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              style={{ display: "none" }}
              disabled={isUploading}
            />
          </S.UploadButton>
          <small style={{ color: "#666", fontSize: "0.875rem" }}>
            Upload high-quality photos (JPG, PNG, WebP). Max 10 images.
          </small>
        </S.UploadButtonWrapper>
      </S.FormGroup>

      <S.FormGroup>
        <S.FormLabel>Address *</S.FormLabel>
        <S.FormInput
          type="text"
          value={newListing.address.street}
          onChange={(e) =>
            setNewListing({
              ...newListing,
              address: { ...newListing.address, street: e.target.value },
            })
          }
          required
          placeholder="Street address"
        />
        <S.Row>
          <S.FormInput
            type="text"
            value={newListing.address.city}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                address: { ...newListing.address, city: e.target.value },
              })
            }
            required
            placeholder="City"
            style={{ flex: 1 }}
          />
          <S.FormInput
            type="text"
            value={newListing.address.state}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                address: { ...newListing.address, state: e.target.value },
              })
            }
            required
            placeholder="State/Province"
            style={{ flex: 1 }}
          />
        </S.Row>
        <S.Row>
          <S.FormInput
            type="text"
            value={newListing.address.zipCode}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                address: { ...newListing.address, zipCode: e.target.value },
              })
            }
            required
            placeholder="ZIP/Postal Code"
            style={{ flex: 1 }}
          />
          <S.FormInput
            type="text"
            value={newListing.address.country}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                address: { ...newListing.address, country: e.target.value },
              })
            }
            required
            placeholder="Country"
            style={{ flex: 1 }}
          />
        </S.Row>
      </S.FormGroup>

      <S.Row>
        <S.FormGroup style={{ flex: 1 }}>
          <S.FormLabel>Price per night (R) *</S.FormLabel>
          <S.FormInput
            type="number"
            value={newListing.price}
            onChange={(e) =>
              setNewListing({ ...newListing, price: e.target.value })
            }
            required
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </S.FormGroup>

        <S.FormGroup style={{ flex: 1 }}>
          <S.FormLabel>Property Type *</S.FormLabel>
          <S.FormSelect
            value={newListing.propertyType}
            onChange={(e) =>
              setNewListing({ ...newListing, propertyType: e.target.value })
            }
            required
          >
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="guesthouse">Guesthouse</option>
            <option value="condo">Condo</option>
            <option value="cabin">Cabin</option>
            <option value="other">Other</option>
          </S.FormSelect>
        </S.FormGroup>
      </S.Row>

      <S.Row>
        <S.FormGroup style={{ flex: 1 }}>
          <S.FormLabel>Bedrooms *</S.FormLabel>
          <S.FormInput
            type="number"
            value={newListing.bedrooms}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                bedrooms: parseInt(e.target.value) || 0,
              })
            }
            required
            min="0"
          />
        </S.FormGroup>
        <S.FormGroup style={{ flex: 1 }}>
          <S.FormLabel>Bathrooms *</S.FormLabel>
          <S.FormInput
            type="number"
            value={newListing.bathrooms}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                bathrooms: parseInt(e.target.value) || 0,
              })
            }
            required
            min="0"
          />
        </S.FormGroup>
        <S.FormGroup style={{ flex: 1 }}>
          <S.FormLabel>Max Guests *</S.FormLabel>
          <S.FormInput
            type="number"
            value={newListing.maxGuests}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                maxGuests: parseInt(e.target.value) || 1,
              })
            }
            required
            min="1"
          />
        </S.FormGroup>
      </S.Row>

      <S.FormGroup>
        <S.FormLabel>Amenities (comma separated)</S.FormLabel>
        <S.FormInput
          type="text"
          placeholder="WiFi, Kitchen, Pool, Parking, etc."
          onChange={(e) =>
            setNewListing({
              ...newListing,
              amenities: e.target.value
                .split(",")
                .map((item) => item.trim())
                .filter((item) => item),
            })
          }
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.FormLabel>House Rules (one per line)</S.FormLabel>
        <S.FormTextarea
          placeholder={"No smoking\nNo pets\nCheck-in after 3 PM"}
          rows="3"
          onChange={(e) =>
            setNewListing({
              ...newListing,
              rules: e.target.value
                .split("\n")
                .map((item) => item.trim())
                .filter((item) => item),
            })
          }
        />
      </S.FormGroup>

      <S.Actions>
        <S.CancelButton type="button" onClick={onCancel}>
          Cancel
        </S.CancelButton>
        <S.SubmitButton type="submit" disabled={isUploading}>
          {isUploading ? "Creating..." : "Create Listing"}
        </S.SubmitButton>
      </S.Actions>
    </S.FormContainer>
  );
};

export default CreateListingForm;