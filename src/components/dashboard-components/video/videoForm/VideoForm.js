import React from "react";
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import "../../ItemForm.scss";
import { useContext } from "react";
import { Context } from "../../../../context/Context";



const VideoForm = ({
  videoItem,
  handleInputChange,
  saveVideo,
}) => {
  // Translation
  const { t, colors } = useContext(Context);

  // New handler for ReactQuill
  const handleQuillChange = (value) => {
    handleInputChange({ target: { name: "description", value } });
  };

  return (
    <div className="add-item w-full">
        <form onSubmit={saveVideo}>
            {videoItem && (
            <input
              type="text"
              name="videoUrl"
              value={videoItem?.videoUrl || ''}
              onChange={handleInputChange}
              placeholder={t("dashboard.videoUrl")}
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />
            || null
          )}
            {videoItem.videoUrl ? (
                 <iframe
                    title="video"
                    src={videoItem.videoUrl}
                    style={{ width: '50%', height: 'auto', border: 0, borderRadius: '5px' }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            )
            : null
          }
          <input
            type="text"
            placeholder={t("dashboard.itemName")}
            name="name"
            value={videoItem?.name || ''}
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
            value={videoItem?.category || ''}
            onChange={handleInputChange}
            style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
          />
          <label>{t("dashboard.itemDescription")}:</label>
          <ReactQuill
            theme="snow"
            value={videoItem?.description || ''}
            onChange={handleQuillChange}
            modules={VideoForm.modules}
            formats={VideoForm.formats}
            className="text-gray-500 w-full"
          />
         {/* Tags */}
            <input
              type="text"
              placeholder={t("dashboard.tags.tags")}
              value={videoItem?.tags || ""}
              onChange={handleInputChange}
              name="tags"
              style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500]
              }}
            />
          <div>
            <button type="submit" className="btn mt-3">
              {t("dashboard.saveItem")}
            </button>
          </div>
        </form>
    </div>
  );
};

VideoForm.modules = {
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

VideoForm.formats = [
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

export default VideoForm;