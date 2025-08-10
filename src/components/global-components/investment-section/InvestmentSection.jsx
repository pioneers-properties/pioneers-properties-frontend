import React, { useContext, useMemo } from 'react';
import ServiceCard from '../service-card/ServiceCard';
import { Context } from '../../../context/Context';
import { FaChartLine, FaClipboardList, FaBullhorn } from 'react-icons/fa';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';

const InvestmentSection = () => {
    const { t, i18n } = useContext(Context);

    const services = [
        {
            title: {
                en: "Market Analysis & Insight",
                fr: "Analyse et aperçu du marché",
                de: "Marktanalyse und Einblicke",
                zh: "市场分析与洞察",
                ar: "تحليل السوق والرؤية",
            },
            description: {
                en: "In-depth market research and trend analysis focusing on Dubai’s real estate sectors for wise investment decisions.",
                fr: "Recherche de marché approfondie et analyse des tendances axées sur les secteurs immobiliers de Dubaï pour des décisions d'investissement judicieuses.",
                de: "Umfassende Marktforschung und Trendanalyse mit Fokus auf die Immobiliensektoren in Dubai für kluge Investitionsentscheidungen.",
                zh: "深入的市场研究和趋势分析，专注于迪拜房地产领域，以做出明智的投资决策。",
                ar: "بحث سوقي متعمق وتحليل الاتجاهات يركز على قطاعات العقارات في دبي لاتخاذ قرارات استثمارية حكيمة.",
            },
            icon: <FaChartLine className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Portfolio Management",
                fr: "Gestion de portefeuille",
                de: "Portfoliomanagement",
                zh: "投资组合管理",
                ar: "إدارة المحفظة",
            },
            description: {
                en: "Tailored investment portfolios designed for growth, income, or diversification within Dubai’s thriving real estate market.",
                fr: "Portefeuilles d'investissement sur mesure conçus pour la croissance, le revenu ou la diversification dans le marché immobilier florissant de Dubaï.",
                de: "Maßgeschneiderte Anlageportfolios, die für Wachstum, Einkommen oder Diversifizierung im florierenden Immobilienmarkt von Dubai konzipiert sind.",
                zh: "量身定制的投资组合，旨在在迪拜蓬勃发展的房地产市场中实现增长、收入或多样化。",
                ar: "محافظ استثمارية مصممة خصيصًا للنمو أو الدخل أو التنويع ضمن سوق العقارات المزدهر في دبي.",
            },
            icon: <FaClipboardList className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Investment Property Marketing",
                fr: "Marketing des biens d'investissement",
                de: "Marketing von Investitionsimmobilien",
                zh: "投资物业营销",
                ar: "تسويق العقارات الاستثمارية",
            },
            description: {
                en: "Strategic marketing to maximize returns on your properties, targeting high-net-worth investors in and outside Dubai.",
                fr: "Marketing stratégique pour maximiser les retours sur vos propriétés, ciblant les investisseurs fortunés à Dubaï et à l'extérieur.",
                de: "Strategisches Marketing zur Maximierung der Renditen Ihrer Immobilien, das sich an wohlhabende Investoren in und außerhalb Dubais richtet.",
                zh: "战略性营销以最大化您物业的回报，针对在迪拜内外的高净值投资者。",
                ar: "تسويق استراتيجي لتعظيم العوائد على ممتلكاتك، مستهدفًا المستثمرين ذوي الثروات العالية داخل وخارج دبي.",
            },
            icon: <FaBullhorn className="w-12 h-12 text-customColor" />,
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
        <section id="investment" className="space-y-7"
        style={{
            direction: i18n.language === "ar" ? "rtl" : "ltr",
            width: "80%",
        }}
        >
            <h2 className="p-2 text-xl font-bold text-customColor border-b-4 border-customHoverColor max-w-max">{t("service.investmentServices")}</h2>
            <Row className="flex justify-center items-start p-2">
                {items.map((service, index) => (
                    <Col 
                        key={index}
                        xs={10}
                        sm={6}
                        md={6}
                        lg={4}>
                        <ServiceCard service={service} />
                    </Col>
                ))}
            </Row>
        </section>
    );
};

export default InvestmentSection;
