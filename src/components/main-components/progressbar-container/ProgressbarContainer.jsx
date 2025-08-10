import React, { useEffect, useRef, useState, useContext } from 'react';
import './ProgressbarContainer.css';
import { Box } from '@mui/material';
import { Context } from '../../../context/Context';

const progressData = [
  {
    label: {
      en: "Free real estate consulting services",
      fr: "Services de consultation immobilière gratuits",
      de: "Kostenlose Immobilienberatungsdienste",
      zh: "免费房地产咨询服务",
      ar: "خدمات استشارات عقارية مجانية",
    },
    percent: 100,
  },
  {
    label: {
      en: "No commissions",
      fr: "Pas de commissions",
      de: "Keine Provisionen",
      zh: "没有佣金",
      ar: "بدون عمولات",
    },
    percent: 100,
  },
  {
    label: {
      en: "In all currencies",
      fr: "Dans toutes les devises",
      de: "In allen Währungen",
      zh: "以所有货币",
      ar: "بجميع العملات",
    },
    percent: 100,
  },
];

export const ProgressbarContainer = () => {
  const { i18n } = useContext(Context);
  const [visible, setVisible] = useState(false);
  const [animatedPercents, setAnimatedPercents] = useState(progressData.map(() => 0));
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (visible) {
      progressData.forEach((item, idx) => {
        let start = 0;
        const step = () => {
          setAnimatedPercents(prev => {
            const next = [...prev];
            if (next[idx] < item.percent) {
              next[idx] = Math.min(next[idx] + 2, item.percent);
            }
            return next;
          });
          if (start < item.percent) {
            start += 2;
            setTimeout(step, 15);
          }
        };
        step();
      });
    }
  }, [visible]);

  return (
    <div className='progressbar_content w-full flex flex-col items-center justify-center' ref={containerRef}>
      {progressData.map((item, idx) => (
        <Box className="progressbar-item flex flex-row items-center justify-evenly w-full" key={idx}>
          <Box className="progressbar-label flex justify-start w-1/2">
            <span className="progressbar-label">
              {item.label[i18n.language] || item.label.en} {/* Fallback to English */}
            </span>
          </Box>
          <Box className="progressbar-line">
            <Box
              className="progressbar-fill"
              style={{ width: `${animatedPercents[idx]}%` }}
            />
          </Box>
          <span className="progressbar-count p-2">{animatedPercents[idx]}%</span>
        </Box>
      ))}
    </div>
  );
};
