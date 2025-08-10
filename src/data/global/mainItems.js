    export const getItems = () => {
    const items = [
      {
            id: 1,
            title: "HOME",
            title_ar: "الرائيسية",
            title_fr: "ACCUEIL",
            title_de: "STARTSEITE",
            title_zh: "首页",
            href: "/",  
      },
      {
            id: 2,
            title: "SERVICES",
            title_ar: "الخدمات",
            title_fr: "SERVICES",
            title_de: "DIENSTLEISTUNGEN",
            title_zh: "服务",
            href: "/services",
      },
      {
            id: 3,
            title: "ABOUT US",
            title_ar: "معلومات عنا",
            title_fr: "À PROPOS DE NOUS",
            title_de: "ÜBER UNS",
            title_zh: "关于我们",
            href: "/about-us",
      },
      {
            id: 4,
            title: "CONTACT US",
            title_ar: "تواصل معنا",
            title_fr: "CONTACTEZ-NOUS",
            title_de: "KONTAKTIEREN SIE UNS",
            title_zh: "联系我们",
            href: "/contact",
      },
      {
            id: 5,
            title: "BLOGS",
            title_ar: "المدونات",
            title_fr: "BLOGS",
            title_de: "BLOGS",
            title_zh: "博客",
            href: "/blogs",
      },
      {
            id: 6,
            title: "VIDEOS",
            title_ar: "الفديوهات",
            title_fr: "VIDÉOS",
            title_de: "VIDEOS",
            title_zh: "视频",
            href: "/videos",
      },
    ];
    return items.filter(item => item !== null);
};

