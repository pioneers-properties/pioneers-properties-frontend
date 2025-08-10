import contactOptionMan from "../assets/contact-option-man.jpg";
import contactOptionWeman from "../assets/contact-option-weman.jpg";

const contactItems = [
    {
        id: 1,
        title: {
            en: "Our Dubai Office",
            ar: "مكتبنا في دبي",
            fr: "Notre bureau à Dubaï", // French translation
            de: "Unser Büro in Dubai", // German translation
            zh: "我们在迪拜的办公室", // Chinese translation
        },
        sub_title: {
            en: "Dubai",
            ar: "دبي",
            fr: "Dubaï", // French translation
            de: "Dubai", // German translation
            zh: "迪拜", // Chinese translation
        },
        email: "info@pioneers.properties.com",
        emailTo: "https://mail.google.com/mail/?view=cm&to=info@pioneers.properties.com&su=Property%20Inquiry&body=Hello,%20I%20am%20interested%20in%20your%20property.",
        mobile: "+971585520503",
        mobileTo: "tel:+971585520503",
        address: {
            en: "Office No. 118, M Floor Al Garhoud Views Towers, Dubai",
            ar: "مكتب رقم 118، الطابق M، أبراج الغرهود فيوز، دبي",
            fr: "Bureau n° 118, M étage Al Garhoud Views Towers, Dubaï", // French translation
            de: "Büro Nr. 118, M Etage Al Garhoud Views Towers, Dubai", // German translation
            zh: "迪拜阿尔加胡德观景塔M层118号办公室", // Chinese translation
        },
        locationTo: "https://www.google.com/maps/search/118,+M+Floor+Al+Garhoud+Views+Towers,+Dubai/@25.243067,55.3320117,14z/data=!3m1!4b1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MDUyMS4wIKXMDSoASAFQAw%3D%3D",
        optionImage: contactOptionMan,
        flexOption: "row-reverse",
    },
    {
        id: 2,
        title: {
            en: "Our Mansoura Office",
            ar: "مكتبنا في المنصورة",
            fr: "Notre bureau à Mansoura", // French translation
            de: "Unser Büro in Mansoura", // German translation
            zh: "我们在曼苏拉的办公室", // Chinese translation
        },
        sub_title: {
            en: "El-Mansoura",
            ar: "المنصورة",
            fr: "El-Mansoura", // French translation
            de: "El-Mansoura", // German translation
            zh: "曼苏拉", // Chinese translation
        },
        email: "info@pioneers.properties.com",
        emailTo: "https://mail.google.com/mail/?view=cm&to=info@pioneers.properties.com&su=Property%20Inquiry&body=Hello,%20I%20am%20interested%20in%20your%20property.",
        mobile: "+20502290039",
        mobileTo: "tel:+20502290039",
        address: {
            en: "Office No. 13, 7 Floor B 15 Bank Misr ST – Mansoura-Egypt",
            ar: "مكتب رقم 13، الطابق 7، شارع بنك مصر 15 – المنصورة-مصر",
            fr: "Bureau n° 13, 7ème étage B 15, Rue Bank Misr – Mansoura-Égypte", // French translation
            de: "Büro Nr. 13, 7. Etage B 15, Bank Misr Straße – Mansoura-Ägypten", // German translation
            zh: "埃及曼苏拉银行15号办公室，7楼B座", // Chinese translation
        },
        locationTo: "https://www.google.com/maps/search/B+15+Bank+Misr+ST+-+Mansoura-Egypt/@31.045754,31.380069,13z?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MDUyMS4wIKXMDSoASAFQAw%3D%3D",
        optionImage: contactOptionWeman,
        flexOption: "row",
    },
];

export default contactItems;
