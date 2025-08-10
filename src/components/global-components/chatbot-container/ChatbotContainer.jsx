import React, { useContext, useMemo } from "react";
import LogoContent from "../LogoContent";
import { Context } from "../../../context/Context";
import { IoIosArrowForward } from "react-icons/io";
import { Box } from "@mui/system";
import { IoIosArrowBack } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import ActiveLink from "../active-link/ActiveLink";
import { FaArrowLeftLong } from "react-icons/fa6";


const popularArticles = [
    {
        id: 1,
        title: {
            en: "How to choose the best Dubai Land property?",
            fr: "Comment choisir le meilleur bien immobilier à Dubai Land?",
            de: "Wie wählt man die beste Immobilie in Dubai Land?",
            zh: "如何选择迪拜土地上最好的物业？",
            ar: "كيفية اختيار أفضل عقار في دبي لاند؟",
        },
        link: "/properties",
    },
    {
        id: 2,
        title: {
            en: "The best today's offers in Dubai Land",
            fr: "Les meilleures offres d'aujourd'hui à Dubai Land",
            de: "Die besten Angebote heute in Dubai Land",
            zh: "今天在迪拜土地上的最佳优惠",
            ar: "أفضل العروض اليوم في دبي لاند",
        },
        link: "/properties-offers",
    },
    {
        id: 3,
        title: {
            en: "Top upcoming projects in Dubai Land",
            fr: "Les meilleurs projets à venir à Dubai Land",
            de: "Die besten bevorstehenden Projekte in Dubai Land",
            zh: "迪拜土地上即将推出的顶级项目",
            ar: "أفضل المشاريع القادمة في دبي لاند",
        },
        link: "/projects",
    },
    {
        id: 4,
        title: {
            en: "Services offered by Pioneers Properties",
            fr: "Services offerts par Pioneers Properties",
            de: "Dienstleistungen von Pioneers Properties",
            zh: "先锋地产提供的服务",
            ar: "الخدمات التي تقدمها بيوينرز للعقارات",
        },
        link: "/services",
    },
    {
        id: 5,
        title: {
            en: "Contact us for more information",
            fr: "Contactez-nous pour plus d'informations",
            de: "Kontaktieren Sie uns für weitere Informationen",
            zh: "如需更多信息，请联系我们",
            ar: "اتصل بنا لمزيد من المعلومات",
        },
        link: "/contact",
    },
];

export default function ChatbotContainer() {
    const { t, i18n, colors, setStartChatBot, setShowChatBot, setActiveNav, activeNav, isLTR } = useContext(Context);

    const popularArticlesItems = useMemo(() => {
        return popularArticles.map((item) => {
            return {
                id: item.id,
                title: item.title[i18n.language] || item.title.en, // Fallback to English if language not found
                link: item.link,
            };
        });
    }, [i18n.language]);

    return (
        <div
            className="rounded-lg shadow-md p-2 font-sans"
            style={{
                backgroundColor: colors.grey[900],
                color: colors.grey[100],
            }}
        >
            {/* Logo area */}
            <div className="mb-4 flex flex-row justify-between items-center" style={{ direction: isLTR ? 'ltr' : 'ltr' }}>
                <LogoContent width="220px" />
                <FaArrowLeftLong 
                    onClick={() => {setShowChatBot(false)}}
                    style={{
                        transform: i18n.language === 'ar' ? "rotate(0deg)" : "rotate(180deg)", // Adjust rotation based on language
                        cursor: "pointer"
                    }} 
                    fontSize="18" 
                />
            </div>

            <div style={{ direction: isLTR ? 'ltr' : 'rtl' }}>
                {/* Heading and Subtitle */}
                <div className="flex flex-col items-center mb-3"
                    style={{ 
                        color: colors.grey[500],
                     }}
                >
                    <h2 className="font-semibold text-xl mb-1">
                        {t("chat.welcome")}
                    </h2>
                    <p className="item-font leading-relaxed">
                        {t("chat.welcomeMessage")}
                    </p>
                </div>
                {/* Start Conversation Button */}
                <div 
                    className="start-conversation flex flex-row justify-evenly rounded-lg p-4 mb-2 cursor-pointer transition-colors"
                    onClick={() => setStartChatBot(true)}>
                    <style>
                        {`
                            .start-conversation {
                                background: ${colors.grey[800]};
                                color: ${colors.grey[100]};
                            }
                            .start-conversation:hover {
                                background: ${colors.grey[600]};
                                transition-property: background-color;
                            }
                        `}
                    </style>
                    <strong className="block">{t("chat.startConversation")}</strong>
                    <div>
                        <Box className='flex flex-row'>
                            <span className='ArrowForward'>
                                <IoIosArrowBack 
                                    style={{
                                        transform: i18n.language === 'ar' ? "rotate(0deg)" : "rotate(180deg)" // Adjust rotation based on language
                                    }} 
                                    fontSize="18" 
                                />
                            </span>
                            <span className='ArrowRight hidden'>
                                <IoMdArrowBack 
                                    style={{
                                        transform: i18n.language === 'ar' ? "rotate(0deg)" : "rotate(180deg)" // Adjust rotation based on language
                                    }} 
                                    fontSize="18" 
                                />
                            </span>
                        </Box>
                    </div>
                </div>

                {/* Articles List */}
                <div>
                    <strong className="block mb-2"
                     style={{
                        direction: isLTR ? 'ltr' : 'rtl',
                    }}
                    >{t("chat.popularArticles")}</strong>
                    <ul className={`items-start rounded-lg flex flex-col p-4 cursor-default h-60 overflow-y-auto`}
                        style={{
                            backgroundColor: colors.grey[800],
                            color: colors.grey[100],
                            direction: isLTR ? 'ltr' : 'rtl',
                        }}
                        >
                        {popularArticlesItems.map(({ title, link }, i) => (
                            <li
                                key={i}
                                className="article-item flex flex-row items-center"
                                style={{
                                    direction: isLTR ? 'ltr' : 'rtl',
                                }}
                            >
                                <ActiveLink
                                    clickHandling={() => setActiveNav(link)}
                                    classN={activeNav === link ? 'w-full active py-2 global-Link hover:text-customColor' : 'w-full global-Link py-2 hover:text-customColor'}
                                    href={link}
                                    obj={`• ${title}`}
                                    linkArrow={
                                        <span>
                                            <IoIosArrowForward
                                            style={{
                                                    transform: i18n.language === 'ar' ? 'rotate(180deg)' : 'rotate(0deg)', 
                                                }}
                                            />
                                        </span>
                                    }
                                    />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
