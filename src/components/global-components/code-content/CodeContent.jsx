import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { tokens } from "../../../theme";
import { useTheme } from "@mui/material";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism'; 
import { useTranslation } from 'react-i18next'; 
import "./CodeContent.css";
import { FaRegCopy, FaCopy } from "react-icons/fa"; // Combined imports for FaRegCopy and FaCopy

const CodeContent = ({ children, item }) => {
  // Initialize translation
  const { t, i18n } = useTranslation(); 
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [copied, setCopied] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
      if (copied) {
          const timer = setTimeout(() => {
              setCopied(false);
              setCopiedId(null);
          }, 1500); // Reset the copied state after 1.5 seconds
          return () => clearTimeout(timer);
      }
  }, [copied]);

  // Handle code copying
  const handleCopyCode = (code, id) => {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setCopiedId(id);
  };

  return (
    <Box className="code-content relative w-full h-full">
      <Box
        style={{
          margin: "10px",
          boxShadow: "var(--shadow-color)",
          overflow: "auto",
          borderRadius: "10px",
        }}
        dir={i18n.language === 'en' ? 'ltr' : 'ltr'} // Corrected direction for non-English languages
        className="code"
      >
        <span
            style={{ 
                color: colors.grey[500],
                right: "5px",
                top: "15px",
                margin: 10,
            }}
            className="absolute copy-code cursor-pointer"
            onClick={() => handleCopyCode(item.code, item._id)}
        >
            {copied && copiedId === item._id ? <FaCopy /> : <FaRegCopy />}
        </span>
        <SyntaxHighlighter 
          language={item?.language} 
          style={solarizedlight} 
          customStyle={{ 
            backgroundColor: colors.grey[900],
          }}
          showLineNumbers={true} // Added line numbers
        >
          {children}
        </SyntaxHighlighter>
        {item.language ? (
          <div 
          className="language-box flex justify-between items-center absolute top-0 right-2 p-1"
          style={{ flexDirection: "row-reverse",}}
          > 
            <p>{t("dashboard.codeLanguage")}</p>
            <p>{item?.language}</p>
          </div>
          ) : (
            t("dashboard.noCodeLanguage")
          )
        }
      </Box>
    </Box>
  );
};

export default CodeContent;