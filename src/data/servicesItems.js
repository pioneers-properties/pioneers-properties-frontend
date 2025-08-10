import { MdContactSupport } from "react-icons/md";
import { PiSelectionForegroundFill } from "react-icons/pi";
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { GrServices } from "react-icons/gr";
import { RiDiscountPercentFill } from "react-icons/ri";
import { IoGiftSharp } from "react-icons/io5";
import { RiCreativeCommonsNcFill } from "react-icons/ri";
import { GiCommercialAirplane } from "react-icons/gi";
import { PiSecurityCameraFill } from "react-icons/pi";
import { SiSmartthings } from "react-icons/si";
import { BiSolidReport } from "react-icons/bi";
import { SiGoogletagmanager } from "react-icons/si";

const servicesItems = [
    {
        id: 1,
        icon: <MdContactSupport />,
        name: {
            en: "Free Expert Consultation",
            ar: "استشارة مجانية من خبراء",
            fr: "Consultation gratuite d'expert",
            de: "Kostenlose Expertenberatung",
            zh: "免费专家咨询"
        },
        desc: {
            en: "Free expert real estate consultation backed by 23 years of experience.",
            ar: "استشارة مجانية من خبراء العقارات مدعومة بخبرة 23 عامًا.",
            fr: "Consultation gratuite en immobilier soutenue par 23 ans d'expérience.",
            de: "Kostenlose Immobilienberatung mit 23 Jahren Erfahrung.",
            zh: "免费房地产咨询，拥有23年的经验。"
        },
    },
    {
        id: 2,
        icon: <PiSelectionForegroundFill />,
        name: {
            en: "Top Project Selection",
            ar: "اختيار أفضل المشاريع",
            fr: "Sélection des meilleurs projets",
            de: "Top-Projektwahl",
            zh: "顶级项目选择"
        },
        desc: {
            en: "Top project selection in Dubai - we choose the best for you.",
            ar: "اختيار أفضل المشاريع في دبي - نحن نختار الأفضل لك.",
            fr: "Sélection des meilleurs projets à Dubaï - nous choisissons le meilleur pour vous.",
            de: "Top-Projektwahl in Dubai - wir wählen das Beste für Sie aus.",
            zh: "在迪拜选择顶级项目 - 我们为您选择最佳。"
        },
    },
    {
        id: 3,
        icon: <RocketLaunchIcon />,
        name: {
            en: "Fast Contract Processing",
            ar: "معالجة العقود السريعة",
            fr: "Traitement rapide des contrats",
            de: "Schnelle Vertragsbearbeitung",
            zh: "快速合同处理"
        },
        desc: {
            en: "Fastest contract and paperwork processing in the market.",
            ar: "أسرع معالجة للعقود والأوراق في السوق.",
            fr: "Traitement des contrats et des documents le plus rapide du marché.",
            de: "Schnellste Vertrags- und Papierbearbeitung auf dem Markt.",
            zh: "市场上最快的合同和文书处理。"
        },
    },
    {
        id: 4,
        icon: <GrServices />,
        name: {
            en: "After-Sales Services",
            ar: "خدمات ما بعد البيع",
            fr: "Services après-vente",
            de: "Nachverkaufsdienste",
            zh: "售后服务"
        },
        desc: {
            en: "After-sales services: full property management.",
            ar: "خدمات ما بعد البيع: إدارة كاملة للعقارات.",
            fr: "Services après-vente : gestion complète des biens.",
            de: "Nachverkaufsdienste: vollständige Immobilienverwaltung.",
            zh: "售后服务：全面的物业管理。"
        },
    },
    {
        id: 5,
        icon: <RiDiscountPercentFill />,
        name: {
            en: "Exclusive Discounts",
            ar: "خصومات حصرية",
            fr: "Remises exclusives",
            de: "Exklusive Rabatte",
            zh: "独家折扣"
        },
        desc: {
            en: "Exclusive discounts and ROI up to 20% yearly.",
            ar: "خصومات حصرية وعائد استثمار يصل إلى 20% سنويًا.",
            fr: "Remises exclusives et retour sur investissement jusqu'à 20 % par an.",
            de: "Exklusive Rabatte und eine Rendite von bis zu 20 % jährlich.",
            zh: "独家折扣和每年高达20%的投资回报率。"
        },
    },
    {
        id: 6,
        icon: <IoGiftSharp />,
        name: {
            en: "Free Gifts",
            ar: "هدايا مجانية",
            fr: "Cadeaux gratuits",
            de: "Kostenlose Geschenke",
            zh: "免费礼物"
        },
        desc: {
            en: "Free gifts like international flight tickets and gold cast items.",
            ar: "هدايا مجانية مثل تذاكر الطيران الدولية وعناصر مصنوعة من الذهب.",
            fr: "Cadeaux gratuits comme des billets d'avion internationaux et des objets en or.",
            de: "Kostenlose Geschenke wie internationale Flugtickets und Goldgegenstände.",
            zh: "免费礼物，如国际机票和金制物品。"
        },
    },
    {
        id: 7,
        icon: <RiCreativeCommonsNcFill />,
        name: {
            en: "No Commissions",
            ar: "بدون عمولات",
            fr: "Pas de commissions",
            de: "Keine Provisionen",
            zh: "没有佣金"
        },
        desc: {
            en: "No commissions or service fees - 100% transparent process.",
            ar: "بدون عمولات أو رسوم خدمة - عملية شفافة 100%.",
            fr: "Pas de commissions ni de frais de service - processus 100 % transparent.",
            de: "Keine Provisionen oder Servicegebühren - 100 % transparenter Prozess.",
            zh: "没有佣金或服务费 - 100% 透明的过程。"
        },
    },
    {
        id: 8,
        icon: <GiCommercialAirplane />,
        name: {
            en: "Visa Assistance",
            ar: "مساعدة في الفيزا",
            fr: "Assistance visa",
            de: "Visumhilfe",
            zh: "签证协助"
        },
        desc: {
            en: "Visa assistance - Golden, Green, or Investor Visas.",
            ar: "مساعدة في الفيزا - فيزا ذهبية، خضراء، أو مستثمر.",
            fr: "Assistance visa - visas dorés, verts ou d'investisseur.",
            de: "Visumhilfe - Gold-, Grün- oder Investorenvisa.",
            zh: "签证协助 - 黄金、绿色或投资者签证。"
        },
    },
    {
        id: 9,
        icon: <PiSecurityCameraFill />,
        name: {
            en: "Smart Property Monitoring",
            ar: "مراقبة ذكية للعقارات",
            fr: "Surveillance intelligente des propriétés",
            de: "Intelligente Immobilienüberwachung",
            zh: "智能物业监控"
        },
        desc: {
            en: "Smart property monitoring - remote camera surveillance.",
            ar: "مراقبة ذكية للعقارات - مراقبة بالكاميرات عن بُعد.",
            fr: "Surveillance intelligente des propriétés - surveillance par caméra à distance.",
            de: "Intelligente Immobilienüberwachung - Fernüberwachung mit Kameras.",
            zh: "智能物业监控 - 远程摄像头监控。"
        },
    },
    {
        id: 10,
        icon: <SiSmartthings />,
        name: {
            en: "Smart Wallet System",
            ar: "نظام المحفظة الذكية",
            fr: "Système de portefeuille intelligent",
            de: "Intelligentes Wallet-System",
            zh: "智能钱包系统"
        },
        desc: {
            en: "Smart Wallet system designed to maximize your ROI.",
            ar: "نظام المحفظة الذكية مصمم لتعظيم عائد الاستثمار.",
            fr: "Système de portefeuille intelligent conçu pour maximiser votre retour sur investissement.",
            de: "Intelligentes Wallet-System, das darauf ausgelegt ist, Ihre Rendite zu maximieren.",
            zh: "智能钱包系统旨在最大化您的投资回报。"
        },
    },
    {
        id: 11,
        icon: <BiSolidReport />,
        name: {
            en: "Construction Progress Reports",
            ar: "تقارير تقدم البناء",
            fr: "Rapports d'avancement de la construction",
            de: "Baufortschrittsberichte",
            zh: "施工进度报告"
        },
        desc: {
            en: "Construction progress reports delivered monthly.",
            ar: "تقارير تقدم البناء تُسلم شهريًا.",
            fr: "Rapports d'avancement de la construction livrés mensuellement.",
            de: "Monatlich gelieferte Baufortschrittsberichte.",
            zh: "每月交付的施工进度报告。"
        },
    },
    {
        id: 12,
        icon: <SiGoogletagmanager />,
        name: {
            en: "End-to-End Management",
            ar: "إدارة شاملة",
            fr: "Gestion de bout en bout",
            de: "End-to-End-Management",
            zh: "端到端管理"
        },
        desc: {
            en: "Complete end-to-end unit management.",
            ar: "إدارة شاملة للوحدات.",
            fr: "Gestion complète de bout en bout des unités.",
            de: "Vollständige End-to-End-Verwaltung von Einheiten.",
            zh: "完整的端到端单元管理。"
        },
    },
];

export default servicesItems;
