import React, { useContext, useMemo } from 'react';
import ServiceCard from '../service-card/ServiceCard';
import { Context } from '../../../context/Context';
import { FaHome, FaUserFriends, FaEye } from 'react-icons/fa';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';


const BuyingSection = () => {
    const { t, i18n } = useContext(Context);
    
    const services = [
        {
            title: {
                en: "Curated Property Listings",
                fr: "Annonces immobilières sélectionnées",
                de: "Kuratierten Immobilienangebote",
                zh: "精心挑选的房产列表",
                ar: "قوائم العقارات المختارة",
            },
            description: {
                en: "Access high-quality verified properties in prime Dubai locations, handpicked to match your buying preferences.",
                fr: "Accédez à des propriétés vérifiées de haute qualité dans des emplacements de premier choix à Dubaï, soigneusement sélectionnées pour correspondre à vos préférences d'achat.",
                de: "Zugang zu hochwertigen, geprüften Immobilien in erstklassigen Lagen in Dubai, die handverlesen sind, um Ihren Kaufvorlieben zu entsprechen.",
                zh: "访问位于迪拜优质地点的高质量经过验证的房产，精心挑选以匹配您的购买偏好。",
                ar: "الوصول إلى عقارات عالية الجودة ومُعتمدة في مواقع رئيسية بدبي، مختارة لتناسب تفضيلات الشراء الخاصة بك.",
            },
            icon: <FaHome className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Personalized Buyer Support",
                fr: "Soutien personnalisé aux acheteurs",
                de: "Personalisierte Käuferunterstützung",
                zh: "个性化买家支持",
                ar: "دعم المشتري المخصص",
            },
            description: {
                en: "Dedicated real estate experts guiding you step-by-step through Dubai's market, contracts, and legal procedures.",
                fr: "Des experts immobiliers dédiés vous guident étape par étape à travers le marché de Dubaï, les contrats et les procédures légales.",
                de: "Engagierte Immobilienexperten, die Sie Schritt für Schritt durch den Markt von Dubai, Verträge und rechtliche Verfahren führen.",
                zh: "专门的房地产专家逐步指导您了解迪拜的市场、合同和法律程序。",
                ar: "خبراء العقارات المخصصون يوجهونك خطوة بخطوة عبر سوق دبي، والعقود، والإجراءات القانونية.",
            },
            icon: <FaUserFriends className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Virtual Property Showcases",
                fr: "Vitrines immobilières virtuelles",
                de: "Virtuelle Immobilienpräsentationen",
                zh: "虚拟房产展示",
                ar: "عروض العقارات الافتراضية",
            },
            description: {
                en: "Interactive virtual tours and 3D walkthroughs for evaluating properties from anywhere across the globe.",
                fr: "Visites virtuelles interactives et visites en 3D pour évaluer des propriétés depuis n'importe où dans le monde.",
                de: "Interaktive virtuelle Touren und 3D-Rundgänge zur Bewertung von Immobilien von überall auf der Welt.",
                zh: "互动虚拟游览和3D漫游，方便您从全球任何地方评估房产。",
                ar: "جولات افتراضية تفاعلية وجولات ثلاثية الأبعاد لتقييم العقارات من أي مكان في العالم.",
            },
            icon: <FaEye className="w-12 h-12 text-customColor" />,
        },
    ];

    const items = useMemo(() => {
        return services.map((item) => {
            return {
                id: item.id,
                title: item.title[i18n.language] || item.title.en, // Fallback to English
                description: item.description[i18n.language] || item.description.en, // Fallback to English
                icon: item.icon,
            };
        });
    }, [i18n.language]);

    return (
        <section id="buy" className="space-y-7"
        style={{
            direction: i18n.language === "ar" ? "rtl" : "ltr",
            width: "80%",
        }}
        >
            <h2 className="text-2xl font-bold text-customColor border-b-4 border-customHoverColor max-w-max p-2">{t("service.buyingServices")}</h2>
            <Row className="flex justify-center items-start p-2">
                {items.map((service, index) => (
                    <Col 
                        key={index}
                        xs={10}
                        sm={6}
                        md={6}
                        lg={4}>
                        <ServiceCard key={index} service={service} />
                    </Col>
                ))}
            </Row>
        </section>
    );
};

export default BuyingSection;
