import React from "react";
import Video from "../Video";

export const DetailsVideoSection = ({
  item
}) => {
    
  return (
          <div className="p-2 video-content" id="video">
            {item?.video &&
              <Video
                  src={item?.video.filePath}
                  poster={item?.video.fileName}
                  controls
                  loop
                  muted
              />}
            {item?.videoUrl ? (
              <span className='item-video'>
                  <iframe
                    title='video'
                    src={item?.videoUrl}
                    style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
              </span>
              ) 
              :
              null
            }
          </div>
  )
}
