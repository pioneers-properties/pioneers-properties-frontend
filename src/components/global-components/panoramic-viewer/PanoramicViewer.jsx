import React, { useContext, useEffect, useRef } from 'react';
import { Context } from '../../../context/Context';

const KRpanoScriptURL = '/krpano/viewer/krpano.js'; // or wherever your krpano embed script lives
const KRpanoSwfURL = '/krpano/viewer/krpano.swf';

const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      return resolve();
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
};

const PanoramicViewer = () => {
  // App Context 
  const { sceneXmlPath } = useContext(Context);
  const krpanoContainer = useRef(null);
  


  useEffect(() => {
    if (!sceneXmlPath) return;

    let krpanoInterface = null;

    // Load embed script
    loadScript(KRpanoScriptURL)
      .then(() => {
        console.log('krpano script loaded successfully');
        console.log('window.embedpano:', window.embedpano);

        if (typeof window.embedpano !== 'function') {
          throw new Error('embedpano is not defined globally');
        }

        // Clear any existing pano
        if (krpanoContainer.current) {
          krpanoContainer.current.innerHTML = '';
        }

        // Embed the panorama
        krpanoInterface = window.embedpano({
          swf: KRpanoSwfURL,
          xml: sceneXmlPath,
          target: krpanoContainer.current,
          html5: 'auto',
          consolelog: true,
          onready: (krpanointerface) => {
            console.log('krpano ready');
          },
          onerror: (err) => {
            console.error('krpano failed to load:', err);
          }
        });
      })
      .catch((err) => {
        console.error('Error loading krpano script:', err);
      });

    // Cleanup on unmount
    return () => {
      if (krpanoInterface && krpanoInterface.remove) {
        krpanoInterface.remove();
      }
    };
  }, [sceneXmlPath]);

  console.log('PanoramicViewer rendered with sceneXmlPath:', sceneXmlPath);

  return (
    <div
      ref={krpanoContainer}
      style={{ width: '100%', height: '500px', position: 'relative' }}
    />
  );
};

export default PanoramicViewer;
