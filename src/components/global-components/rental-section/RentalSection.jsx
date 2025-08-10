import React, { useContext, useMemo } from 'react';
import ServiceCard from '../service-card/ServiceCard';
import { Context } from '../../../context/Context';
import { FaHome, FaClipboardList, FaUserCheck } from 'react-icons/fa';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';

const RentalSection = () => {
    const { t, i18n } = useContext(Context);

    const services = [
        {
            title: {
                en: "Extensive Rental Listings",
                fr: "Annonces de location étendues",
                de: "Umfangreiche Mietangebote",
                zh: "广泛的租赁列表",
                ar: "قوائم الإيجارات الشاملة",
            },
            description: {
                en: "Browse a broad selection of rental apartments, villas, and commercial spaces in Dubai, tailored to your lifestyle needs.",
                fr: "Parcourez une large sélection d'appartements, de villas et d'espaces commerciaux à louer à Dubaï, adaptés à vos besoins de style de vie.",
                de: "Durchsuchen Sie eine breite Auswahl an Mietwohnungen, Villen und Gewerbeflächen in Dubai, die auf Ihre Lebensstilbedürfnisse zugeschnitten sind.",
                zh: "浏览迪拜的广泛租赁公寓、别墅和商业空间，满足您的生活方式需求。",
                ar: "تصفح مجموعة واسعة من الشقق الإيجارية، والفيلات، والمساحات التجارية في دبي، مصممة لتناسب احتياجات نمط حياتك.",
            },
            icon: <FaHome className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Lease Management Assistance",
                fr: "Assistance à la gestion des baux",
                de: "Unterstützung bei der Mietverwaltung",
                zh: "租赁管理协助",
                ar: "مساعدة إدارة الإيجارات",
            },
            description: {
                en: "Expert help to navigate lease agreements, renewal options, and legal safeguards to protect your rental interests.",
                fr: "Aide d'experts pour naviguer dans les contrats de location, les options de renouvellement et les garanties légales pour protéger vos intérêts locatifs.",
                de: "Expertenhilfe bei der Navigation durch Mietverträge, Verlängerungsoptionen und rechtliche Schutzmaßnahmen zum Schutz Ihrer Mietinteressen.",
                zh: "专家帮助您了解租赁协议、续租选项和法律保障，以保护您的租赁利益。",
                ar: "مساعدة خبراء في التنقل عبر عقود الإيجار، وخيارات التجديد، والضمانات القانونية لحماية مصالحك الإيجارية.",
            },
            icon: <FaClipboardList className="w-12 h-12 text-customColor" />,
        },
        {
            title: {
                en: "Tenant Screening & Placement",
                fr: "Sélection et placement des locataires",
                de: "Mieterprüfung und -platzierung",
                zh: "租户筛选与安置",
                ar: "فحص المستأجرين والتوظيف",
            },
            description: {
                en: "Comprehensive tenant background checks combined with effective placement strategies for hassle-free renting.",
                fr: "Vérifications approfondies des antécédents des locataires combinées à des stratégies de placement efficaces pour une location sans tracas.",
                de: "Umfassende Hintergrundprüfungen von Mietern kombiniert mit effektiven Platzierungsstrategien für stressfreies Mieten.",
                zh: "全面的租户背景检查与有效的安置策略相结合，实现无忧租赁。",
                ar: "فحوصات شاملة لخلفيات المستأجرين مع استراتيجيات توظيف فعالة لتأجير خالٍ من المتاعب.",
            },
            icon: <FaUserCheck className="w-12 h-12 text-customColor" />,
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
        <section id="rent" className="space-y-7"
        style={{
            direction: i18n.language === "ar" ? "rtl" : "ltr",
            width: "80%",
        }}
        >
            <h2 className="p-2 text-2xl font-bold text-customColor border-b-4 border-customHoverColor max-w-max">{t("service.rentalServices")}</h2>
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

export default RentalSection;
