import React, { useState, useEffect, useContext } from "react";
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import styles from "./PasswordInput.module.scss";
import i18n from '../../../../translation/i18n';
import { Context } from "../../../../context/Context";


const PasswordInput = ({ 
  name, 
  value, 
  placeholder, 
  handleInputChange, 
  onPaste, 
 }) => {
  // App Context
  const { colors, isLTR } = useContext(Context)
  // Password Show and Unshow State
  const [passwordShow, setPasswordShow] = useState(false);
  // Show password icon state
  const [showPasswordIcon, setShowPasswordIcon] = useState(false);

  // Effect to show/hide password icon based on input value
  useEffect(() => {
    setShowPasswordIcon(value.length > 0); // Show icon if there's input
  }, [value]);

  return (
    <div className="relative mt-2 flex justify-center items-center w-full"
      style={{
        direction: isLTR ? 'ltr' : 'rtl',
      }}
    >
      <input
        type={passwordShow ? "text" : "password"}
        placeholder={placeholder}
        required
        name={name}
        value={value}
        onChange={(e) => {
          handleInputChange(e);
        }}
        onPaste={onPaste}
        style = {{
          backgroundColor: colors.grey[900],
          color: colors.grey[500],
          border: `1px solid`,
        }}
      />
      {showPasswordIcon && (
        <div 
          className={styles.showPass} 
          style={{
            left: isLTR ? '' : '10px',
            right: i18n.language == 'ar' ? '' : '10px',
          }}
          onClick={() => setPasswordShow(!passwordShow)}
          role="button" 
          tabIndex={0} 
          onKeyPress={(e) => e.key === 'Enter' && setPasswordShow(!passwordShow)} // Accessibility for keyboard users
          aria-label={passwordShow ? "Hide password" : "Show password"} // Accessibility label
        >
          {passwordShow ? 
          <VisibilityOffIcon
           style = {{
            color: colors.grey[500],
          }} /> 
          : <RemoveRedEyeIcon 
            style = {{
              color: colors.grey[500],
            }}
          />}
        </div>
      )}
    </div>
  );
}

export default PasswordInput;