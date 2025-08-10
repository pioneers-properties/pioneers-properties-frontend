import React, { useMemo, useRef, useContext } from 'react';
import DOMPurify from 'dompurify';
import { Box } from '@mui/material';
import contactOptionMan from '../../../assets/contact-option-weman.jpg';
import { Context } from '../../../context/Context';
import { VscAccount } from "react-icons/vsc";

// Helper: sanitize and resolve placeholder links
const buildSafeMessageHTML = (text = '', links = []) => {
  if (!text) return '';

  let t = text;

  // Replace __MD_LINK_n__ placeholders with real anchors from links array
  t = t.replace(/__MD_LINK_(\d+)__/g, (match, idx) => {
    const i = parseInt(idx, 10);
    if (Array.isArray(links) && links[i]) {
      const label = DOMPurify.sanitize(links[i].label || links[i].url || '');
      const url = DOMPurify.sanitize(links[i].url || '#');
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    return '';
  });

  // Markdown links [text](url)
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, label, url) => {
    const safeLabel = DOMPurify.sanitize(label);
    const safeUrl = DOMPurify.sanitize(url);
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`;
  });

  // Raw URLs
  t = t.replace(/(https?:\/\/[^\s]+)/g, (url) => {
    const safeUrl = DOMPurify.sanitize(url);
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeUrl}</a>`;
  });

  return DOMPurify.sanitize(t, {
    ALLOWED_TAGS: ['a', 'b', 'i', 'strong', 'em', 'p', 'br', 'span', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });
};

const CardList = ({ title, items }) => {
  // App Context
  const { t } = useContext(Context);
  if (!items || !items.length) return null;
  return (
    <div className="mt-4">
      <div className="font-semibold mb-2">{title}</div>
      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => {
          return (
            <div
              key={index}
              className="flex items-center gap-4 border rounded-lg p-3 hover:shadow transition bg-white"
              style={{ minWidth: 260, textDecoration: 'none', color: 'inherit' }}
            >
              <img
                src={item.image}
                alt={item.name || 'Developer'}
                className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                onError={e => { e.currentTarget.src = 'https://i.ibb.co/4pDNDk1/avatar.png'; }}
              />
              <div className="flex flex-col">
                <div className="font-semibold text-base">{item.name}</div>
                {item.name && (
                  <div className="text-sm text-gray-700">
                    {item.name}
                  </div>
                )}
                <div className="text-sm text-customColor underline mt-1">
                  <a
                    key={item.id || item.url}
                    href={item.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("homeContainer.viewDetails")}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ChatBotMessage = ({
  message = '',
  links = [],
  isAi,
  audio,
  developerList = [],
  properties = [],
  projects = [],
  options = {},
}) => {
  const { t, isLTR } = useContext(Context);
  const safeMessageHTML = useMemo(() => buildSafeMessageHTML(message, links), [message, links]);
  const audioRef = useRef(null);

  return (
    <div
      className={`max-w-7xl mx-auto overflow-y-hidden flex flex-col items-start space-x-4 p-6 rounded-2xl transition-colors duration-200 ${
        isAi ? 'bg-orange-50' : 'bg-green-50'
      }`}
      style={{ direction: !isLTR ? 'rtl' : 'ltr' }}
    >
      <div className="flex flex-row items-center w-full"
        style={{ direction: !isLTR ? 'rtl' : 'ltr' }}
      >
        {isAi ? (
          <Box className="flex justify-center items-center" sx={{ width: 40, height: 40 }}>
            <img
              style={{ borderRadius: '50%' }}
              src={contactOptionMan}
              alt="agent"
            />
          </Box>
        ) : (
          <Box className="rounded-full p-2 bg-green-500">
            {
              options.userPhoto ? (
                <img
                  src={options.userPhoto}
                  alt="user"
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <VscAccount size={24} />
              )
            }
          </Box>
        )}
        <span className={`font-medium m-2 ${isAi ? 'text-customColor' : 'text-green-900'}`}>
          {isAi ? t('chat.pioneersPropertiesAgent') : t('chat.you')}
        </span>
      </div>



      {/* Show a single card for a specific property, project, or developer if only one is present and no generic message */}
      {(!message || !message.trim()) && properties && properties.length === 1 && (
        <CardList
          title={options.userLanguage === 'ar' ? 'تفاصيل العقار' : 'Property Details'}
          items={properties.map((property) => ({
            id: property.id,
            name: property.name || 'Unnamed property',
            image: property.image || 'https://via.placeholder.com/100',
            url: property.url || (property.id ? `https://pioneers-properties.com/property/${property.id}` : '#'),
            description: property.description,
          }))}
          type="property"
        />
      )}
      {(!message || !message.trim()) && projects && projects.length === 1 && (
        <CardList
          title={options.userLanguage === 'ar' ? 'تفاصيل المشروع' : 'Project Details'}
          items={projects.map((project) => ({
            id: project.id,
            name: project.name || 'Unnamed project',
            image: project.image || 'https://via.placeholder.com/100',
            url: project.url || (project.id ? `https://pioneers-properties.com/project/${project.id}` : '#'),
            description: project.description,
          }))}
          type="project"
        />
      )}
      {(!message || !message.trim()) && developerList && developerList.length === 1 && (
        <CardList
          title={options.userLanguage === 'ar' ? 'تفاصيل المطور' : 'Developer Details'}
          items={developerList.map((dev) => ({
            id: dev.id,
            name: dev.name || 'Unnamed developer',
            image: dev.image || 'https://i.ibb.co/4pDNDk1/avatar.png',
            url: dev.url || (dev.id ? `https://pioneers-properties.com/developer/${dev.id}` : '#'),
            description: dev.description,
          }))}
          type="developer"
        />
      )}

      {/* Otherwise, show generic message and/or lists as before */}
      {((message && message.trim()) || (properties && properties.length > 1) || (projects && projects.length > 1) || (developerList && developerList.length > 1)) && (
        <>
          {/* Message body: only show if no developerList, properties, or projects */}
          {message && message.trim() && !(developerList && developerList.length > 0) && !(properties && properties.length > 0) && !(projects && projects.length > 0) && (
            <div
              className="text-gray-700 mt-2 text-base leading-relaxed whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: safeMessageHTML }}
            />
          )}
          {/* Developer cards */}
          {developerList && developerList.length > 0 && (
            <CardList
              title={options.userLanguage === 'ar' ? 'شركاؤنا المطورون' : 'Partner Developers'}
              items={developerList.map((dev) => ({
                ...dev,
                description: options.userLanguage === 'ar' ? dev.description : dev.description,
              }))}
              type="developer"
            />
          )}
          {/* Properties */}
          {properties && properties.length > 0 && (
            <CardList
              title={options.userLanguage === 'ar' ? 'العقارات المتاحة' : 'Available Properties'}
              items={properties.map((property) => ({
                id: property.id,
                name: property.name || 'Unnamed property',
                image: property.image || 'https://via.placeholder.com/100',
                url: property.url || (property.id ? `https://pioneers-properties.com/property/${property.id}` : '#'),
                description: property.description,
              }))}
              type="property"
            />
          )}
          {/* Projects */}
          {projects && projects.length > 0 && (
            <CardList
              title={options.userLanguage === 'ar' ? 'المشاريع المتاحة' : 'Available Projects'}
              items={projects.map((project) => ({
                name: project.name,
                image: project.image,
                description: project.description,
              }))}
              type="project"
            />
          )}
        </>
      )}

      {/* Generic structured links (fallback) */}
      {links && links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {links.map((link, idx) => (
            <div
              key={`${link.type || 'link'}-${idx}`}
              className="flex items-center gap-2 border rounded p-2 bg-white"
              style={{ minWidth: 140 }}
            >
              {link.image && (
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={link.image}
                    alt={link.label}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://i.ibb.co/4pDNDk1/avatar.png';
                    }}
                  />
                </a>
              )}
              <div className="flex flex-col">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline text-sm font-medium"
                >
                  {link.label || link.url}
                </a>
                {link.type && (
                  <div className="text-xs text-gray-500 capitalize">{link.type}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatBotMessage;
