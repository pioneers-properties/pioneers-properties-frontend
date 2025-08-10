import React, { useContext, useEffect, useState, useRef } from "react";
import { Context } from "../../context/Context";
import countryOptions from "../../data/countryOptions";

const CountryCodeInput = ({ phone, setPhone, handleInputChange }) => {
  const { t, i18n, isLTR, colors } = useContext(Context);
  
  const [selectedCountry, setSelectedCountry] = useState("EG"); // Default country code
  const [dialCode, setDialCode] = useState("+20");
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCountries, setFilteredCountries] = useState(countryOptions);
  const dropdownRef = useRef(null);

  // Safe country getter
  const getCountry = (code) => countryOptions.find(c => c.code === code) || countryOptions[0];

  // Set initial dial code and close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    
    const country = getCountry(selectedCountry);
    if (country) setDialCode(country.dialCode);
    
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedCountry]);

  // Filter countries based on search term (name, code, or dial code)
  useEffect(() => {
    const filtered = countryOptions.filter(country => {
      const countryName = country.name[i18n.language] || "";
      return (
        countryName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.dialCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    setFilteredCountries(filtered);
  }, [searchTerm, i18n.language]);

  const handleCountrySelect = (countryCode) => {
    const country = getCountry(countryCode);
    if (country) {
      setSelectedCountry(country.code);
      setDialCode(country.dialCode);
      setPhone(country.dialCode);
      handleInputChange({ target: { name: "phone", value: country.dialCode } });
    }
    setIsOpen(false);
    setSearchTerm("");
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (value.startsWith(dialCode) || value === dialCode) {
      setPhone(value);
      handleInputChange(e);
    } else if (value === "") {
      setPhone(dialCode);
      handleInputChange({ target: { name: "phone", value: dialCode } });
    }
  };

  const currentCountry = getCountry(selectedCountry);
  const currentCountryName = currentCountry.name ? 
    (currentCountry.name[i18n.language] || "") : "";

  return (
    <div className="phone-input-container flex flex-row"
      style={{
        direction: isLTR ? 'ltr' : 'rtl',
      }}
    >
      <div className="relative country-code-select" ref={dropdownRef}>
        <div 
          className="numCode-content text-gray-400 numCode-font flex items-center justify-between p-2 cursor-pointer"
          style={{
            backgroundColor: colors.grey[900],
            border: `1px solid` + colors.grey[500],
            minHeight: '40px'
          }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>
            {currentCountryName}
            {' '}
            {dialCode}
          </span>
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        
        {isOpen && (
          <div className="select-code absolute z-10 mt-1 shadow-lg"
            style={{
              backgroundColor: colors.grey[900],
              border: `1px solid ${colors.grey[800]}`,
              maxHeight: '200px',
              overflowY: 'auto',
            }}
          >
            <div className="p-1 sticky top-0 bg-gray-900 w-full">
              <input
                type="text"
                placeholder={t("search")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 rounded"
                style={{
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500],
                }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            
            {filteredCountries.map((country, index) => (
              <div
                key={index}
                className="p-2 numCode-font cursor-pointer text-greyColor hover:bg-blue-600 hover:text-white"
                onClick={() => handleCountrySelect(country.code)}
              >
                {country.name[i18n.language] || ""} {country.dialCode} ({country.code})
              </div>
            ))}
          </div>
        )}
      </div>

      <input
        className="phone-input text-gray-400"
        type="tel"
        placeholder={t("registerForm.phone")}
        required
        name="phone"
        value={phone || dialCode}
        onChange={handlePhoneChange}
        style={{
          backgroundColor: colors.grey[900],
          border: `1px solid` + colors.grey[500],
          padding: '0.5rem',
        }}
      />
    </div>
  );
};

export default CountryCodeInput;
