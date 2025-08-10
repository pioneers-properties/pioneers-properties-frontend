import React, { useContext } from "react";
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import Card from "../../../global-components/card/Card";
import "../../ItemForm.scss";
import { Context } from "../../../../context/Context";
import { Box } from "@mui/material";

const BlogForm = ({
  blog,
  imagePreview,
  handleInputChange,
  handleImageChange,
  handleBlogItemImageChange,
  saveBlog,
  blogItems,
  handleBlogItemChange,
  addBlogItem,
  removeBlogItem,
}) => {
  // App Context
  const { colors, t } = useContext(Context);

  // New handler for ReactQuill
  const handleQuillChange = (value) => {
    handleInputChange({ target: { name: "description", value } });
  };

  const handleBlogItemQuillChange = (index, value) => {
    handleBlogItemChange(index, { target: { name: "description", value } });
  };

  const quillBgColor = colors.mode === "dark" ? colors.grey[500] : colors.grey[900];
  const quillTextColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];
  const quillToolbarColor = colors.mode === "dark" ? colors.grey[900] : colors.grey[500];

  return (
    <div className="add-item">
      <form className="flex flex-col justify-center items-center" onSubmit={saveBlog}>
        <Card cardClass={"group w-full text-center"}>
          {imagePreview != null ? (
            <div className="image-preview">
              <img 
                src={imagePreview || ''} 
                alt="Project"
              />
            </div>
          ) : (
            <p>{t("noImg")}</p>
          )}
          <label className="mr-2">{t("dashboard.itemImage")}</label>
          <code>{t("dashboard.supportedFormats")}</code>
          <input
            type="file"
            name="image"
            onChange={handleImageChange}
            style={{ 
              backgroundColor: colors.grey[900],
              color: colors.grey[500]
            }}
          />
        </Card>

        <input
          type="text"
          placeholder={t("dashboard.itemName")}
          name="name"
          value={blog?.name || ''}
          onChange={handleInputChange}
          style={{ 
            backgroundColor: colors.grey[900],
            color: colors.grey[500]
          }}
        />

        <input
          type="text"
          placeholder={t("dashboard.itemCategory")}
          name="category" 
          value={blog?.category || ''}
          onChange={handleInputChange}
          style={{ 
            backgroundColor: colors.grey[900],
            color: colors.grey[500]
          }}
        />

        {/* Quill Editor for Description */}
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
        <Box className="w-full flex flex-col items-start mt-2">
          <label>{t("dashboard.itemDescription")}:</label>
          <ReactQuill
            theme="snow"
            value={blog?.description || ''}
            onChange={handleQuillChange}
            modules={BlogForm.modules}
            formats={BlogForm.formats}
            className="w-full"
            style={{
              backgroundColor: quillBgColor,
              color: quillTextColor,
            }}
          />
        </Box>
         {/* Tags */}
            <input
              type="text"
              placeholder={t("dashboard.tags.tags")}
              value={blog?.tags || ""}
              onChange={handleInputChange}
              name="tags"
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />
        {/* Blog Items Section */}
        <div className="blog-items w-full flex flex-col justify-center items-center">
          <h3 className="my-2">{t("blog.blogItems")}</h3>
          {blogItems?.map((item, index) => (
            <div key={index} className="blog-item w-full flex flex-col justify-center items-center">
              <Card cardClass={"group w-full text-center"}>
                <label className="mr-2">{t("dashboard.itemImage")}</label>
                <code>{t("dashboard.supportedFormats")}</code>
                <input
                  type="file"
                  name={`blogItemImages`}
                  onChange={(e) => handleBlogItemImageChange(e, index)}
                  style={{ 
                    backgroundColor: colors.grey[900],
                    color: colors.grey[500]
                  }}
                />

                {item?.imagePreview != null ? (
                  <div className="image-preview">
                    <img src={item?.imagePreview || ''} alt="blog-image" />
                  </div>
                ) : (
                  <p>{t("noImg")}</p>
                )}
              </Card>
              <input
                type="text"
                placeholder={t("dashboard.itemName")}
                name="name"
                value={item?.name || ''}
                onChange={(e) => handleBlogItemChange(index, e)}
                style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500]
                }}
              />
              <label>{t("dashboard.itemDescription")}:</label>
              <ReactQuill
                theme="snow"
                value={item?.description || ''}
                onChange={(value) => handleBlogItemQuillChange(index, value)}
                modules={BlogForm.modules}
                formats={BlogForm.formats}
                className="w-full"
                style={{
                  backgroundColor: quillBgColor,
                  color: quillTextColor,
                }}
              />
              <button className="btn my-2" type="button" onClick={() => removeBlogItem(index)}>
                {t("dashboard.removeItem")}
              </button>
            </div>
          ))}
          <button className="btn" type="button" onClick={addBlogItem}>
            {t("dashboard.addItem")}
          </button>
        </div>

        <div className="flex justify-center w-full mt-3">
          <button type="submit" className="btn w-1/2">
            {t("dashboard.saveItem")}
          </button>
        </div>
      </form>
    </div>
  );
};

BlogForm.modules = {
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

BlogForm.formats = [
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

export default BlogForm;
