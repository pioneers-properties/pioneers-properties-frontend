import React, { useContext, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Card from "../../../global-components/card/Card";
import "../../ItemForm.scss";
import { Box } from "@mui/material";
import { Context } from "../../../../context/Context";

const DeveloperForm = ({
  developer,
  imagePreview,
  handleImageChange,
  handleInputChange,
  saveDeveloper,
}) => {
  // App Context
  const { t, colors } = useContext(Context);

  // Ref for ReactQuill
  const quillRef = useRef(null);

  // New handler for ReactQuill
  const handleQuillChange = (value) => {
    handleInputChange({ target: { name: "description", value } });
  };

  const quillBgColor = colors.mode === "dark" ? colors.grey[500] : colors.grey[900];
  const quillTextColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];
  const quillToolbarColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];

  return (
    <div className="add-item w-full">
      <form onSubmit={saveDeveloper}>
        {/* developer Image */}
        <Card cardClass={"group text-center w-full mt-2"}>
          {imagePreview ? (
            <div className="image-preview">
              <img src={imagePreview} alt="developer" />
            </div>
          ) : (
            <p>{t("noImg")}</p>
          )}
          <label className="mr-2">{t("dashboard.itemImage")}</label>
          <code>{t("dashboard.supportedFormats")}</code>
          <input type="file" name="image" onChange={handleImageChange} />
        </Card>

        {/* developer developerName */}
        <input
          type="text"
          placeholder={t("dashboard.developerName")}
          name="developerName"
          value={developer?.developerName || ""}
          onChange={handleInputChange}
          style={{
            backgroundColor: colors.grey[900],
            color: colors.grey[500],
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
        {/* developer Description */}
        <Box className="w-full flex flex-col items-start mt-2">
          <label>{t("dashboard.itemDescription")}:</label>
          <ReactQuill
            ref={quillRef} // Attach the ref here
            theme="snow"
            value={developer.description || ""}
            onChange={handleQuillChange}
            modules={DeveloperForm.modules}
            formats={DeveloperForm.formats}
            className="w-full"
            style={{
              backgroundColor: quillBgColor,
              color: quillTextColor,
            }}
          />
        </Box>
        {/* Save Button */}
        <button type="submit" className="btn mt-3">
          {t("dashboard.saveItem")}
        </button>
      </form>
    </div>
  );
};

DeveloperForm.modules = {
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

DeveloperForm.formats = [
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

export default DeveloperForm;