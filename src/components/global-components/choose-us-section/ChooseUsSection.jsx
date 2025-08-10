import React, { useContext, useMemo } from 'react';
import { Context } from '../../../context/Context';
import FeatureCard from '../feature-card/FeatureCard';
import { FaBullhorn, FaUserFriends, FaLaptopHouse } from 'react-icons/fa'; // Importing icons

const ChooseUsSection = () => {
    const { t, i18n, isLTR } = useContext(Context);

    const features = [
        {
            id: 1,
            title: {
                en: "Fast & Effective Marketing",
                ar: "تسويق سريع وفعال",
                fr: "Marketing rapide et efficace",
                de: "Schnelles und effektives Marketing",
                zh: "快速有效的营销"
            },
            description: {
                en: "Reach a wide audience quickly with our optimized campaigns tailored for Dubai’s real estate market.",
                ar: "وصل إلى جمهور واسع بسرعة مع حملاتنا المحسّنة المصممة لسوق العقارات في دبي.",
                fr: "Atteignez rapidement un large public grâce à nos campagnes optimisées adaptées au marché immobilier de Dubaï.",
                de: "Erreichen Sie schnell ein breites Publikum mit unseren optimierten Kampagnen, die auf den Immobilienmarkt in Dubai zugeschnitten sind.",
                zh: "通过我们为迪拜房地产市场量身定制的优化活动，快速接触广泛的受众。"
            },
            icon: <FaBullhorn className="w-12 h-12 text-customColor" />, // Using React Icon
        },
        {
            id: 2,
            title: {
                en: "Expert Guidance",
                ar: "إرشادات الخبراء",
                fr: "Conseils d'experts",
                de: "Expertenrat",
                zh: "专家指导"
            },
            description: {
                en: "Benefit from our team’s deep knowledge of Dubai’s projects and properties to navigate the market with confidence.",
                ar: "استفد من المعرفة العميقة لفريقنا بمشاريع وخصائص دبي للتنقل في السوق بثقة.",
                fr: "Bénéficiez de la connaissance approfondie de notre équipe sur les projets et propriétés de Dubaï pour naviguer sur le marché en toute confiance.",
                de: "Profitieren Sie vom tiefen Wissen unseres Teams über die Projekte und Immobilien in Dubai, um den Markt mit Vertrauen zu navigieren.",
                zh: "利用我们团队对迪拜项目和物业的深刻了解，自信地在市场中导航。"
            },
            icon: <FaUserFriends className="w-12 h-12 text-customColor" />, // Using React Icon
        },
        {
            id: 3,
            title: {
                en: "User -Friendly Platform",
                ar: "منصة سهلة الاستخدام",
                fr: "Plateforme conviviale",
                de: "Benutzerfreundliche Plattform",
                zh: "用户友好的平台"
            },
            description: {
                en: "Easily manage your listings and connect with potential buyers or investors through our seamless online platform.",
                ar: "قم بإدارة قوائمك بسهولة وتواصل مع المشترين أو المستثمرين المحتملين من خلال منصتنا الإلكترونية السلسة.",
                fr: "Gérez facilement vos annonces et connectez-vous avec des acheteurs ou des investisseurs potentiels grâce à notre plateforme en ligne fluide.",
                de: "Verwalten Sie Ihre Angebote einfach und verbinden Sie sich über unsere nahtlose Online-Plattform mit potenziellen Käufern oder Investoren.",
                zh: "通过我们无缝的在线平台轻松管理您的列表，并与潜在买家或投资者联系。"
            },
            icon: <FaLaptopHouse className="w-12 h-12 text-customColor" />, // Using React Icon
        },
    ];

    const items = useMemo(() => {
        return features.map((item) => {
            return {
                id: item.id,
                title: item.title[i18n.language] || item.title.en, // Fallback to English
                description: item.description[i18n.language] || item.description.en, // Fallback to English
                icon: item.icon,
            };
        });
    }, [i18n.language]);

    return (
        <div
            className="max-w-7xl mx-auto px-3 py-8 space-y-10"
            style={{
                direction: !isLTR ? "rtl" : "ltr",
            }}
        >
            <h2 className="text-xl font-extrabold text-customColor text-center">{t("choice.title")}</h2>
            <div className="grid gap-8 md:grid-cols-3">
                {items.map((service) => (
                    <FeatureCard 
                        key={service.id} 
                        title={service.title} 
                        description={service.description} 
                        icon={service.icon} 
                    />
                ))}
            </div>
        </div>
    );
};

export default ChooseUsSection;
