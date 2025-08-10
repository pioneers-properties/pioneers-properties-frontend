import React, { useContext } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Card from "../../../global-components/card/Card";
import "../../ItemForm.scss";
import Video from "../../../global-components/Video";
import { Box } from "@mui/material";
import { Context } from "../../../../context/Context";
import FloorPlanDetailsForm from "../floorPlans-details-form/FloorPlanDetailsForm";

const PropertyForm = ({
  property,
  imagePreview,
  imagePreviews,
  floorPlanPreviewsProperty,
  handleFloorPlanTypeChange,
  handleFloorPlanFileChange,
  handleFloorPlansChange,
  videoPreview,
  documentPreview,
  documentFile,
  handleInputChange,
  handleImageChange,
  threeDImagePreviews,
  handleThreeDImagesChange,
  handleVideoChange,
  handleImagesChange,
  handleDocumentChange,
  saveProperty,
}) => {
  // App Context
  const { t, colors, propertyTypes, floorPlanTypes } = useContext(Context);

  // New handler for ReactQuill
  const handleQuillChange = (value) => {
    handleInputChange({ target: { name: "description", value } });
  };

  // New handler for KeyFeatures
  const handleKeyFeaturesChange = (value) => {
    handleInputChange({ target: { name: "keyFeatures", value } });
  };

    // New handler for locationFeatures
  const handleLocationFeaturesChange = (value) => {
    handleInputChange({ target: { name: "locationFeatures", value } });
  };

  // New handler for paymentPlan
  const handlePaymentPlanChange = (value) => {
    handleInputChange({ target: { name: "paymentPlan", value } });
  };

  const quillBgColor = colors.mode === "dark" ? colors.grey[500] : colors.grey[900];
  const quillTextColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];
  const quillToolbarColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];


  return (
    <div className="add-item w-full">
        <form onSubmit={saveProperty}>
          {/* property Image */}
          <Card cardClass={"group text-center w-full mt-2"}>
            {imagePreview ? (
              <div className="image-preview">
                <img src={imagePreview} alt="property" />
              </div>
            ) : (
              <p>{t("noImg")}</p>
            )}
            <label className="mr-2">{t("dashboard.itemImage")}</label>
            <code>{t("dashboard.supportedFormats")}</code>
            <input type="file" name="image" onChange={handleImageChange} />
          </Card>

           {/* property Slide Images */}
          <Card cardClass={"group text-center w-full mt-2"}>
            {(Array.isArray(imagePreviews) && imagePreviews.length > 0) ? (
              <div className="image-preview">
                {imagePreviews.map((preview, index) => (
                  <img key={index} src={preview} alt={`itemSlideImages-${index}`} />
                ))}
                </div>
              ) : (
                <p>{t("noImg")}</p>
            )}
            <label className="mr-2">{t("dashboard.propertyImages")}</label>
            <code>{t("dashboard.supportedFormats")}</code>
            <input
              type="file"
              name="itemSlideImages"
              multiple
              onChange={handleImagesChange} // Ensure this is the correct handler
            />
          </Card>

          {/* property three d Images */}
          <Card cardClass={"group text-center w-full mt-2"}>
            {Array.isArray(threeDImagePreviews) && threeDImagePreviews.length > 0 ? (
              <div className="image-preview">
                {threeDImagePreviews.map((preview, index) => (
                  <img key={index} src={preview} alt={`itemThreeDImages-${index}`} />
                ))}
              </div>
            ) : (
              <p>{t("noImg")}</p>
            )}

            <label className="mr-2">{t("dashboard.threeDImages")}</label>
            <code>{t("dashboard.supportedFormats")}</code>
            <input
              type="file"
              name="itemThreeDImages"
              multiple
              onChange={handleThreeDImagesChange} // Ensure this is the correct handler
            />
          </Card>

          {/* property Video */}
          <Card cardClass={"group text-center w-full mt-2"}>
            {videoPreview ? (
              <div className="video-preview">
                <Video
                  src={videoPreview}
                  poster={videoPreview}
                  controls
                  loop
                  muted
                />
              </div>
            ) : (
              <p>{t("noVideo")}</p>
            )}
            <label className="mr-2">{t("dashboard.itemVideo")}</label>
            <code>{t("dashboard.VideoupportedFormats")}</code>
            <input type="file" name="video" onChange={handleVideoChange} />
          </Card>
          {/* property Video Url */}
          <Card cardClass={"group text-center w-full mt-2"}>
             {property && (
            <input
              type="text"
              name="videoUrl"
              value={property?.videoUrl || ''}
              onChange={handleInputChange}
              placeholder={t("dashboard.videoUrl")}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />
            || null
          )}
            {property.videoUrl ? (
                 <Box className="flex justify-center items-center">
                    <iframe
                      title="video"
                      src={property.videoUrl}
                      style={{ width: 'max-content', height: 'auto', border: 0, borderRadius: '5px' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                  ></iframe>
                </Box>
            )
            : null
          }
          </Card>
          {/* Property Document */}
          <Card cardClass={"group text-center w-full mt-2"}>
            <label className="mr-2">{t("dashboard.propertyDocument")}</label>
            <code>{t("dashboard.supportedDocumentFormats")}</code>
            <input
              type="file"
              name="document"
              accept="image/*,application/pdf"
              onChange={handleDocumentChange}
              aria-label={t("dashboard.uploadDocument")}
            />
            {/* Preview for image, file name for PDF */}
            {documentPreview ? (
              <div className="image-preview mt-2">
                <img src={documentPreview} alt="Document Preview" style={{ maxWidth: 200, maxHeight: 200 }} />
              </div>
            ) : property?.document && property.document.fileType === 'application/pdf' ? (
              <div className="mt-2">
                <a href={property.document.filePath} target="_blank" rel="noopener noreferrer" aria-label={t("dashboard.viewDocument")}>
                  {property.document.fileName || t("dashboard.viewDocument")}
                </a>
              </div>
            ) : documentFile ? (
              <div className="mt-2">
                <span>{documentFile.name}</span>
              </div>
            ) : (
              <p>{t("noDocument")}</p>
            )}
          </Card>

          {/* property Name */}
          <input
            type="text"
            placeholder={t("dashboard.itemName")}
            name="name"
            value={property?.name || ""}
            onChange={handleInputChange}
            style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
             }}
          />

          {/* developer Name */}
          <input
            type="text"
            placeholder={t("dashboard.developerName")}
            name="developerName"
            value={property?.developerName || ""}
            onChange={handleInputChange}
            style={{
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
            }}
          />

          {/* projectName */}
          <input
            type="text"
            placeholder={t("dashboard.projectName")}
            name="projectName"
            value={property?.projectName || ""}
            onChange={handleInputChange}
            style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
             }}
          />

          <style>
            {`
              .ql-toolbar.ql-snow {
                color: ${quillToolbarColor} !important;
                background-color: ${quillBgColor} !important;
              }
              .ql-toolbar.ql-snow .ql-picker,
              .ql-toolbar.ql-snow .ql-picker-label,
              .ql-toolbar.ql-snow .ql-picker-item::before,
              .ql-toolbar.ql-snow .ql-picker-item::after,
              .ql-toolbar.ql-snow .ql-picker-item.selected::before,
              .ql-toolbar.ql-snow .ql-picker-item.selected::after,
              .ql-toolbar.ql-snow .ql-picker-options,
              .ql-snow .ql-fill, .ql-snow .ql-stroke.ql-fill,
              .ql-toolbar.ql-snow .ql-stroke {
                color: ${quillToolbarColor} !important;
                stroke: ${quillToolbarColor} !important;
                fill: ${quillToolbarColor} !important;
                background-color: ${quillBgColor} !important;
              }
            `}
          </style>
          {/* property Description */}
          <Box className="w-full flex flex-col items-start  mt-2">
            <label>{t("dashboard.itemDescription")}:</label>
            <ReactQuill
              theme="snow"
              value={property.description || ""}
              onChange={handleQuillChange}
              modules={PropertyForm.modules}
              formats={PropertyForm.formats}
              className="w-full"
              style={{
                backgroundColor: quillBgColor,
                color: quillTextColor,
              }}
            />
          </Box>
          {/* --- SECTION: floorPlan Types & Details (Dynamic) --- */}
          <Card cardClass={"group w-full mt-4 p-4"}>
            <label className='font-semibold text-lg'>{t("floorPlansType")}</label>
            <Box className="flex flex-wrap gap-4 mt-2">
              {floorPlanTypes.map((type) => (
                <label key={type.value} className="flex items-center cursor-pointer text-lg">
                  <input
                    type="checkbox"
                    className="cursor-pointer w-4 h-4 mr-2"
                    // ✅ FIX: Use (property.itemType || []) to prevent a crash if the array is undefined.
                    // Standardized to 'itemType' (singular).
                    checked={(property.floorPlansTypes || []).includes(type.value)}
                    onChange={() => handleFloorPlanTypeChange(type.value, type.label)}
                  />
                  {type.label}
                </label>
              ))}
            </Box>
          </Card>

          {(property?.floorPlans || []).map((floorPlan, index) => (
          <FloorPlanDetailsForm
            key={floorPlan.type || index} // fallback key if type missing
            floorPlan={floorPlan}
            floorPlanTypeLabel={floorPlan?.type}
            index={index}
            handleFloorPlansChange={handleFloorPlansChange}
            handleFloorPlanFileChange={handleFloorPlanFileChange}
            floorPlanPreviewsProperty={floorPlanPreviewsProperty && floorPlanPreviewsProperty[index]}
            colors={colors}
          />
          ))}
          {/* Property Type Select */}
          <select
            className="form-select w-full mt-2"
            name="itemType"
            value={property?.itemType || ""}
            onChange={handleInputChange}
            style={{ 
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
            }}
          >
            <option value="">{t("selectPropertyType")}</option>
            {propertyTypes.map(type => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>

          {/* itemOption */}
          <select
            className="form-select w-full mt-2"
            name="propertyOption"
            value={property?.propertyOption || ""}
            onChange={handleInputChange}
            style={{ 
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
            }}
          >
            <option value="">{t("selectItemOption")}</option>
            <option value="residential">{t("itemOptions.residential")}</option>
            <option value="commercial">{t("itemOptions.commercial")}</option>
            <option value="industrial">{t("itemOptions.industrial")}</option>
            <option value="entertaining">{t("itemOptions.entertaining")}</option>
            <option value="educational">{t("itemOptions.educational")}</option>
          </select>

          {/* property Price */}
          <input
            className="w-full mt-2"
            type="text"
            placeholder={t("dashboard.itemPrice")}
            name="price"
            value={property?.price || ""}
            onChange={handleInputChange}
            style={{ 
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
             }}
          />

          {/* property location */}
          <input
            className="w-full mt-2"
            type="text"
            placeholder={t("dashboard.location")}
            name="liveDemo"
            value={property?.liveDemo || ""}
            onChange={handleInputChange}
            style={{ 
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
            }}
          />
          <Box className="w-full flex flex-row items-center justify-around mt-2">
            {/* property Has Show */}
            <div className="w-full flex flex-row items-center">
              <input
                id="hasShow"
                className="w-4 h-4"
                type="checkbox"
                name="hasShow"
                checked={property?.hasShow || false}
                onChange={(e) =>
                  handleInputChange({
                    target: { name: "hasShow", value: e.target.checked },
                  })
                }
              />
              <label htmlFor="hasShow" className="cursor-pionter mx-1">{t("dashboard.hasShowing")}</label>
            </div>

            {/* property Is Featured */}
            <div className="w-full flex flex-row items-center">
              <input
                id="isFeatured"
                className="w-4 h-4"
                type="checkbox"
                name="isFeatured"
                checked={property?.isFeatured || false}
                onChange={(e) =>
                  handleInputChange({
                    target: { name: "isFeatured", value: e.target.checked },
                  })
                }
              />
              <label htmlFor="isFeatured" className="cursor-pionter mx-1">{t("dashboard.isFeatured")}</label> 
            </div>

            {/* property Is Off Plan */} 
            <div className="w-full flex flex-row items-center">
              <input
                id="isOffPlan"
                className="w-4 h-4"
                type="checkbox"
                name="isOffPlan"
                checked={property?.isOffPlan || false}
                onChange={(e) =>
                  handleInputChange({
                    target: { name: "isOffPlan", value: e.target.checked },
                  })
                }
              />
              <label htmlFor="isOffPlan" className="cursor-pionter mx-1">{t("dashboard.isOffPlan")}</label>
            </div>
          </Box>
            {/* property Status */}
            <select
              className="w-full mt-2"
              name="status"
              value={property?.status || ""}
              onChange={handleInputChange}
              style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500]
              }}
            >
              <option value="">{t("selectStatus")}</option>
              <option value="Available">{t("statusTypes.available")}</option>
              <option value="Sold">{t("statusTypes.sold")}</option>
              <option value="Pending">{t("statusTypes.pending")}</option>
              <option value="Rented">{t("statusTypes.rented")}</option>
            </select>

            {/* property Beds */}
            <input
              className="w-full mt-2"
              type="number"
              placeholder={t("dashboard.beds")}
              name="beds"
              value={property?.beds || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />

            {/* property Baths */}
            <input
              className="w-full mt-2"
              type="number"
              placeholder={t("dashboard.baths")}
              name="baths"
              value={property?.baths || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
             }}
            />
            {/* property Cars */}
            <input
              className="w-full mt-2"
              type="number"
              placeholder={t("dashboard.cars")}
              name="cars"
              value={property?.cars || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />
            {/* property Area */}
            <input
              className="w-full mt-2"
              type="text"
              placeholder={t("dashboard.area")}
              name="area"
              value={property?.area || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />

            <style>
            {`
              input[type="date"]::-webkit-calendar-picker-indicator {
                filter: ${colors.mode === "dark" ? "invert(1)" : "invert(0)"};
                transition: filter 0.2s;
              }
            `}
            </style>
            {/* property Listing Date */}
            <input
              className="w-full mt-2"
              type="date"
              name="listingDate"
              placeholder={t("dashboard.listingDate")}
              value={property?.listingDate || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500],
             }}
            />
            {/* property Features (multi-checkbox) */}
            <Box className="w-full flex flex-col items-start mt-2">
              <label>{t("dashboard.features")}:</label>
              <Box className="flex flex-wrap gap-4 mt-2">
                {[
                  { value: "pool", label: t("dashboard.pool") },
                  { value: "gym", label: t("dashboard.gym") },
                  { value: "parking", label: t("dashboard.parking") },
                  { value: "garden", label: t("dashboard.garden") },
                  { value: "elevator", label: t("dashboard.elevator") },
                  { value: "wifi", label: t("dashboard.wifi") },
                  { value: "laundry", label: t("dashboard.laundry") },
                  { value: "petFriendly", label: t("dashboard.petFriendly") },
                  // Add more features as needed
                ].map((feature) => (
                  <label key={feature.value} className="flex items-center">
                    <input
                      type="checkbox"
                      name="features"
                      value={feature.value}
                      checked={Array.isArray(property.features) && property.features.includes(feature.value)}
                      onChange={e => {
                        let newFeatures = Array.isArray(property.features) ? [...property.features] : [];
                        if (e.target.checked) {
                          newFeatures.push(feature.value);
                        } else {
                          newFeatures = newFeatures.filter(f => f !== feature.value);
                        }
                        handleInputChange({ target: { name: "features", value: newFeatures } });
                      }}
                      className="mr-1"
                    />
                    {feature.label}
                  </label>
                ))}
              </Box>
            </Box>

          {/* property KeyFeatures */}
          <Box className="w-full flex flex-col items-start  mt-2">
            <label>{t("dashboard.keyFeatures")}:</label>
            <ReactQuill
              theme="snow"
              value={property.keyFeatures || ""}
              onChange={handleKeyFeaturesChange}
              modules={PropertyForm.modules}
              formats={PropertyForm.formats}
              className="w-full"
              style={{
                backgroundColor: quillBgColor,
                color: quillTextColor,
              }}
            />
          </Box>

          {/* property locationFeatures */}
          <Box className="w-full flex flex-col items-start  mt-2">
            <label>{t("dashboard.locationFeatures")}:</label>
            <ReactQuill
              theme="snow"
              value={property.locationFeatures || ""}
              onChange={handleLocationFeaturesChange}
              modules={PropertyForm.modules}
              formats={PropertyForm.formats}
              className="w-full"
              style={{
                backgroundColor: quillBgColor,
                color: quillTextColor,
              }}
            />
          </Box>
          {/* property paymentPlan */}
          <Box className="w-full flex flex-col items-start  mt-2">
            <label>{t("dashboard.paymentPlan")}:</label>
            <ReactQuill
              theme="snow"
              value={property.paymentPlan || ""}
              onChange={handlePaymentPlanChange}
              modules={PropertyForm.modules}
              formats={PropertyForm.formats}
              className="w-full"
              style={{
                backgroundColor: quillBgColor,
                color: quillTextColor,
              }}
            />
          </Box>
          {/* property downPayment */}
          <Box className="w-full flex flex-col items-start  mt-2">
            <input
              className="w-full mt-2"
              type="mumber"
              placeholder={t("dashboard.downPayment")}
              name="downPayment"
              value={property.downPayment || ""}
              onChange={handleInputChange}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500],
                border: "1px solid " + colors.grey[500],
              }}
            />
            </Box>
            {/* property duringConstruction */}
            <Box className="w-full flex flex-col items-start  mt-2">
              <input
                className="w-full mt-2"
                type="mumber"
                placeholder={t("dashboard.duringConstruction")}
                name="duringConstruction"
                value={property.duringConstruction || ""}
                onChange={handleInputChange}
                style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500],
                  border: "1px solid " + colors.grey[500],
                }}
              />
            </Box>
            {/* property onHandover */}
            <Box className="w-full flex flex-col items-start  mt-2">
              <input
                className="w-full mt-2"
                type="mumber"
                placeholder={t("dashboard.onHandover")}
                name="onHandover"
                value={property.onHandover || ""}
                onChange={handleInputChange}
                style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500],
                  border: "1px solid " + colors.grey[500],
                }}
                />
            </Box>
            {/* Tags */}
              <input
                className="w-full mt-2"
                type="text"
                placeholder={t("dashboard.tags.tags")}
                value={property.tags || ""}
                onChange={handleInputChange}
                style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500]
                }}
                name="tags"
              />
          {/* Save Button */}
          <button type="submit" className="btn mt-3">
            {t("dashboard.saveItem")}
          </button>
        </form>
    </div>
  );
};

PropertyForm.modules = {
  toolbar: [
    [{ header: "1" }, { header: "2" }, { font: [] }],
    [{ size: [] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["clean"],
  ],
};

PropertyForm.formats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "color",
  "background",
  "list",
  "bullet",
  "indent",
  "link",
  "video",
  "image",
  "code-block",
  "align",
];

export default PropertyForm;