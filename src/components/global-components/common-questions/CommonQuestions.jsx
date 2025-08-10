import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const CommonQuestions = () => {
  const { t, i18n } = useTranslation();
  
  // Sample questions and answers
  const questions = [
    {
      id: 1,
      question: {
        en: "What is the process for selling my property?",
        ar: "ما هي عملية بيع ممتلكاتي؟",
        fr: "Quel est le processus de vente de ma propriété?",
        de: "Wie ist der Prozess für den Verkauf meiner Immobilie?",
        zh: "出售我的房产的过程是什么？"
      },
      answer: {
        en: "The process typically involves an initial consultation, property valuation, marketing, showings, and negotiations until the sale is finalized.",
        ar: "تشمل العملية عادةً استشارة أولية، وتقييم الممتلكات، والتسويق، والعروض، والتفاوض حتى يتم الانتهاء من البيع.",
        fr: "Le processus implique généralement une consultation initiale, une évaluation de la propriété, du marketing, des visites et des négociations jusqu'à ce que la vente soit finalisée.",
        de: "Der Prozess umfasst typischerweise eine erste Beratung, eine Immobilienbewertung, Marketing, Besichtigungen und Verhandlungen, bis der Verkauf abgeschlossen ist.",
        zh: "该过程通常包括初步咨询、房产评估、市场营销、展示和谈判，直到销售完成。"
      },
      tags: {
        en: ["Selling", "Process"],
        ar: ["بيع", "عملية"],
        fr: ["Vente", "Processus"],
        de: ["Verkauf", "Prozess"],
        zh: ["出售", "过程"]
      }
    },
    {
      id: 2,
      question: {
        en: "How do I determine the right price for my home?",
        ar: "كيف يمكنني تحديد السعر المناسب لمنزلي؟",
        fr: "Comment puis-je déterminer le bon prix pour ma maison?",
        de: "Wie bestimme ich den richtigen Preis für mein Haus?",
        zh: "我如何确定我家合适的价格？"
      },
      answer: {
        en: "We conduct a comparative market analysis to evaluate similar properties in your area and suggest a competitive price.",
        ar: "نجري تحليل السوق المقارن لتقييم الممتلكات المماثلة في منطقتك ونقترح سعرًا تنافسيًا.",
        fr: "Nous effectuons une analyse comparative du marché pour évaluer des propriétés similaires dans votre région et suggérer un prix compétitif.",
        de: "Wir führen eine vergleichende Marktanalyse durch, um ähnliche Immobilien in Ihrer Gegend zu bewerten und einen wettbewerbsfähigen Preis vorzuschlagen.",
        zh: "我们进行比较市场分析，以评估您所在地区的类似房产，并建议一个有竞争力的价格。"
      },
      tags: {
        en: ["Pricing", "Valuation"],
        ar: ["تسعير", "تقييم"],
        fr: ["Tarification", "Évaluation"],
        de: ["Preisgestaltung", "Bewertung"],
        zh: ["定价", "评估"]
      }
    },
    {
      id: 3,
      question: {
        en: "What should I look for when buying a home?",
        ar: "ماذا يجب أن أبحث عنه عند شراء منزل؟",
        fr: "Que dois-je rechercher lors de l'achat d'une maison?",
        de: "Worauf sollte ich beim Kauf eines Hauses achten?",
        zh: "购买房屋时我应该注意什么？"
      },
      answer: {
        en: "Consider factors such as location, property condition, amenities, and your budget to ensure you make a well-informed decision.",
        ar: "اعتبر عوامل مثل الموقع، وحالة الممتلكات، والمرافق، وميزانيتك لضمان اتخاذ قرار مستنير.",
        fr: "Considérez des facteurs tels que l'emplacement, l'état de la propriété, les commodités et votre budget pour vous assurer de prendre une décision éclairée.",
        de: "Berücksichtigen Sie Faktoren wie Lage, Zustand der Immobilie, Annehmlichkeiten und Ihr Budget, um sicherzustellen, dass Sie eine fundierte Entscheidung treffen.",
        zh: "考虑位置、房产状况、设施和预算等因素，以确保做出明智的决定。"
      },
      tags: {
        en: ["Buying", "Home"],
        ar: ["شراء", "منزل"],
        fr: ["Achat", "Maison"],
        de: ["Kauf", "Haus"],
        zh: ["购买", "房屋"]
      }
    },
    {
      id: 4,
      question: {
        en: "What financing options are available for home buyers?",
        ar: "ما هي خيارات التمويل المتاحة لمشتري المنازل؟",
        fr: "Quelles options de financement sont disponibles pour les acheteurs de maisons?",
        de: "Welche Finanzierungsoptionen stehen Käufern von Immobilien zur Verfügung?",
        zh: "购房者有哪些融资选择？"
      },
      answer: {
        en: "Home buyers can explore various financing options, including conventional loans, FHA loans, VA loans, and more, depending on their eligibility.",
        ar: "يمكن لمشتري المنازل استكشاف خيارات التمويل المختلفة، بما في ذلك القروض التقليدية، وقروض FHA، وقروض VA، والمزيد، اعتمادًا على أهليتهم.",
        fr: "Les acheteurs de maisons peuvent explorer diverses options de financement, y compris les prêts conventionnels, les prêts FHA, les prêts VA, et plus encore, en fonction de leur éligibilité.",
        de: "Hauskäufer können verschiedene Finanzierungsoptionen erkunden, einschließlich konventioneller Darlehen, FHA-Darlehen, VA-Darlehen und mehr, je nach ihrer Berechtigung.",
        zh: "购房者可以根据资格探索各种融资选择，包括常规贷款、FHA贷款、VA贷款等。"
      },
      tags: {
        en: ["Financing", "Loans"],
        ar: ["تمويل", "قروض"],
        fr: ["Financement", "Prêts"],
        de: ["Finanzierung", "Darlehen"],
        zh: ["融资", "贷款"]
      }
    },
    {
      id: 5,
      question: {
        en: "How can I improve my home's value before selling?",
        ar: "كيف يمكنني تحسين قيمة منزلي قبل البيع؟",
        fr: "Comment puis-je améliorer la valeur de ma maison avant de la vendre?",
        de: "Wie kann ich den Wert meines Hauses vor dem Verkauf steigern?",
        zh: "在出售之前，我如何提高我房子的价值？"
      },
      answer: {
        en: "Consider making minor repairs, enhancing curb appeal, and staging your home to attract potential buyers and increase its value.",
        ar: "فكر في إجراء إصلاحات بسيطة، وتعزيز جاذبية الواجهة، وترتيب منزلك لجذب المشترين المحتملين وزيادة قيمته.",
        fr: "Envisagez d'effectuer de petites réparations, d'améliorer l'attrait extérieur et de mettre en scène votre maison pour attirer des acheteurs potentiels et augmenter sa valeur.",
        de: "Erwägen Sie kleinere Reparaturen, verbessern Sie die Außenansicht und richten Sie Ihr Zuhause ein, um potenzielle Käufer anzuziehen und den Wert zu steigern.",
        zh: "考虑进行小修小补，提升外观吸引力，并对房屋进行布置，以吸引潜在买家并提高其价值。"
      },
      tags: {
        en: ["Home Improvement", "Selling"],
        ar: ["تحسين المنزل", "بيع"],
        fr: ["Amélioration de la maison", "Vente"],
        de: ["Hausverbesserung", "Verkauf"],
        zh: ["房屋改善", "出售"]
      }
    },
    {
      id: 6,
      question: {
        en: "What are the current market trends in my area?",
        ar: "ما هي اتجاهات السوق الحالية في منطقتي؟",
        fr: "Quelles sont les tendances actuelles du marché dans ma région?",
        de: "Was sind die aktuellen Markttrends in meiner Gegend?",
        zh: "我所在地区的当前市场趋势是什么？"
      },
      answer: {
        en: "We provide insights into local market trends, including average home prices, inventory levels, and buyer demand to help you make informed decisions.",
        ar: "نقدم رؤى حول اتجاهات السوق المحلية، بما في ذلك متوسط أسعار المنازل، ومستويات المخزون، وطلب المشترين لمساعدتك في اتخاذ قرارات مستنيرة.",
        fr: "Nous fournissons des informations sur les tendances du marché local, y compris les prix moyens des maisons, les niveaux de stock et la demande des acheteurs pour vous aider à prendre des décisions éclairées.",
        de: "Wir bieten Einblicke in die lokalen Markttrends, einschließlich durchschnittlicher Immobilienpreise, Lagerbestände und Käufernachfrage, um Ihnen zu helfen, informierte Entscheidungen zu treffen.",
        zh: "我们提供有关当地市场趋势的见解，包括平均房价、库存水平和买家需求，以帮助您做出明智的决定。"
      },
      tags: {
        en: ["Market Trends", "Real Estate"],
        ar: ["اتجاهات السوق", "العقارات"],
        fr: ["Tendances du marché", "Immobilier"],
        de: ["Markttrends", "Immobilien"],
        zh: ["市场趋势", "房地产"]
      }
    }
  ];

  // Map questions based on the current language
  const questionsItems = questions.map(item => ({
    id: item.id,
    question: item.question[i18n.language] || item.question.en, // Fallback to English
    answer: item.answer[i18n.language] || item.answer.en, // Fallback to English
    tags: item.tags[i18n.language] || item.tags.en // Fallback to English
  }));

  // State to track which question is open
  const [openIndex, setOpenIndex] = useState(null);

  // Toggle function to show/hide answers
  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{
      width: "100%",
      margin: "0 auto",
      padding: "20px",
    }}>
      <div className='heading-container mb-3 flex flex-col justify-center items-center'>
        <h2 className="text-center text-xl font-extrabold mb-1">
          {t("homeContainer.commonQuestion.title")}
        </h2>
        <p className="text-center text-gray-400 text-sm mb-8">
          {t("homeContainer.commonQuestion.desc")}
        </p>
      </div>
      <div style={styles.faqList}>
        {questionsItems.map((item, index) => (
          <div key={index} style={styles.faqItem}>
            <div
              style={styles.question}
              onClick={() => toggleAnswer(index)}
            >
              {item.question}
              <span style={styles.toggleIcon}>
                {openIndex === index ? "-" : "+"}
              </span>
            </div>
            {openIndex === index && (
              <div style={styles.answer}>
                <div>{item.answer}</div>
                <div className="tags">
                  {item.tags.map((tag, tagIndex) => (
                    <Link 
                      key={tagIndex} 
                      to={`/tags/${tag}`} 
                      className="tag"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Inline styles for simplicity
const styles = {
  faqList: {
    borderTop: "1px solid",
  },
  faqItem: {
    borderBottom: "1px solid",
    padding: "10px 0",
  },
  question: {
    display: "flex",
    justifyContent: "space-between",
    cursor: "pointer",
    fontSize: "13px",
    color: "var(--color-primary)",
  },
  toggleIcon: {
    fontSize: "15px",
    fontWeight: "bold",
  },
  answer: {
    marginTop: "10px",
    marginLeft: "10px",
    fontSize: "10px",
  },
};

export default CommonQuestions;
// 