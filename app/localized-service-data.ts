import type { Locale } from "./i18n";
import { serviceConfigs, type ServiceConfig, type ServiceSlug } from "./service-data";

type NonEnglishLocale = Exclude<Locale, "en">;
type NavItem = { slug: ServiceSlug; label: string; summary: string };

export const localizedServiceNav: Record<Locale, NavItem[]> = {
  en: [
    { slug: "buy", label: "Buy", summary: "Curated property acquisition" },
    { slug: "sell", label: "Sell", summary: "Confidential sales strategy" },
    { slug: "rent", label: "Rent", summary: "Tenant and landlord advisory" },
    { slug: "mortgage", label: "Mortgage", summary: "Finance-process coordination" },
    { slug: "property-management", label: "Property management", summary: "Owner care and oversight" },
    { slug: "snagging", label: "Snagging", summary: "Independent inspection coordination" },
  ],
  ar: [
    { slug: "buy", label: "شراء", summary: "اختيار وشراء العقار" },
    { slug: "sell", label: "بيع", summary: "استراتيجية بيع بسرية" },
    { slug: "rent", label: "إيجار", summary: "استشارات للمستأجر والمالك" },
    { slug: "mortgage", label: "تمويل عقاري", summary: "تنسيق إجراءات التمويل" },
    { slug: "property-management", label: "إدارة العقارات", summary: "رعاية ومتابعة أصول المالك" },
    { slug: "snagging", label: "فحص الاستلام", summary: "تنسيق فحص فني مستقل" },
  ],
  fr: [
    { slug: "buy", label: "Acheter", summary: "Acquisition immobilière ciblée" },
    { slug: "sell", label: "Vendre", summary: "Stratégie de vente confidentielle" },
    { slug: "rent", label: "Louer", summary: "Conseil locataire et propriétaire" },
    { slug: "mortgage", label: "Financement", summary: "Coordination du financement" },
    { slug: "property-management", label: "Gestion immobilière", summary: "Suivi et représentation du propriétaire" },
    { slug: "snagging", label: "Inspection", summary: "Coordination d’une inspection indépendante" },
  ],
  ru: [
    { slug: "buy", label: "Купить", summary: "Точный подбор недвижимости" },
    { slug: "sell", label: "Продать", summary: "Конфиденциальная стратегия продажи" },
    { slug: "rent", label: "Аренда", summary: "Сопровождение арендатора и владельца" },
    { slug: "mortgage", label: "Ипотека", summary: "Координация финансирования" },
    { slug: "property-management", label: "Управление", summary: "Контроль и забота об объекте" },
    { slug: "snagging", label: "Приёмка", summary: "Независимая техническая инспекция" },
  ],
  zh: [
    { slug: "buy", label: "购买", summary: "精选房产购买服务" },
    { slug: "sell", label: "出售", summary: "私密销售策略" },
    { slug: "rent", label: "租赁", summary: "租客与业主顾问服务" },
    { slug: "mortgage", label: "按揭贷款", summary: "融资流程协调" },
    { slug: "property-management", label: "物业管理", summary: "业主资产照管与监督" },
    { slug: "snagging", label: "验房", summary: "独立技术检查协调" },
  ],
  tr: [
    { slug: "buy", label: "Satın Al", summary: "Seçkin gayrimenkul alımı" },
    { slug: "sell", label: "Sat", summary: "Gizli satış stratejisi" },
    { slug: "rent", label: "Kirala", summary: "Kiracı ve ev sahibi danışmanlığı" },
    { slug: "mortgage", label: "Mortgage", summary: "Finansman süreci koordinasyonu" },
    { slug: "property-management", label: "Mülk Yönetimi", summary: "Mülk sahibi temsili ve takip" },
    { slug: "snagging", label: "Teslim Kontrolü", summary: "Bağımsız teknik inceleme koordinasyonu" },
  ],
};

export const serviceUi: Record<Locale, {
  how: string; service: string; approach: string; discuss: string; benefits: string;
  process: string; processTitle: string; processCopy: string; relatedEyebrow: string;
  relatedTitle: string; relatedCopy: string; consultation: string; tellUs: string;
  ctaCopy: string;
}> = {
  en: { how: "How it works", service: "Service", approach: "A considered approach", discuss: "Discuss your brief", benefits: "Benefits", process: "The process", processTitle: "Clear from first brief to the next step.", processCopy: "One point of contact, a documented route forward and no unnecessary noise.", relatedEyebrow: "Continue your journey", relatedTitle: "Related services.", relatedCopy: "Explore the next part of your Dubai property decision.", consultation: "Private consultation", tellUs: "Tell us what you need.", ctaCopy: "Share the property, objective, budget and timing. Mark and Alice will review the brief personally and respond with a clear next step." },
  ar: { how: "كيف نعمل", service: "الخدمة", approach: "نهج مدروس", discuss: "ناقش متطلباتك", benefits: "المزايا", process: "الخطوات", processTitle: "وضوح من أول طلب حتى الخطوة التالية.", processCopy: "نقطة اتصال واحدة، مسار موثق، ومن دون تعقيد غير ضروري.", relatedEyebrow: "أكمل رحلتك", relatedTitle: "خدمات ذات صلة", relatedCopy: "اكتشف المرحلة التالية من قرارك العقاري في دبي.", consultation: "استشارة خاصة", tellUs: "أخبرنا بما تحتاج إليه.", ctaCopy: "شاركنا تفاصيل العقار والهدف والميزانية والتوقيت. يراجع مارك وأليس الطلب شخصياً ويقدمان لك خطوة تالية واضحة." },
  fr: { how: "Notre méthode", service: "Service", approach: "Une approche réfléchie", discuss: "Parler de votre projet", benefits: "Avantages", process: "Le processus", processTitle: "Une démarche claire, du premier échange à l’étape suivante.", processCopy: "Un seul interlocuteur, un parcours documenté et aucune complication inutile.", relatedEyebrow: "Poursuivez votre parcours", relatedTitle: "Services associés", relatedCopy: "Explorez la prochaine étape de votre projet immobilier à Dubaï.", consultation: "Consultation privée", tellUs: "Dites-nous ce dont vous avez besoin.", ctaCopy: "Partagez le bien, votre objectif, votre budget et votre calendrier. Mark et Alice étudieront personnellement votre demande et proposeront une prochaine étape claire." },
  ru: { how: "Как это работает", service: "Услуга", approach: "Продуманный подход", discuss: "Обсудить запрос", benefits: "Преимущества", process: "Процесс", processTitle: "Ясность от первого запроса до следующего шага.", processCopy: "Один контакт, понятный план действий и никаких лишних сложностей.", relatedEyebrow: "Продолжите путь", relatedTitle: "Связанные услуги", relatedCopy: "Выберите следующий этап вашего решения по недвижимости в Дубае.", consultation: "Частная консультация", tellUs: "Расскажите, что вам нужно.", ctaCopy: "Сообщите объект, цель, бюджет и сроки. Марк и Элис лично рассмотрят запрос и предложат понятный следующий шаг." },
  zh: { how: "服务流程", service: "服务", approach: "审慎周全的方法", discuss: "沟通您的需求", benefits: "服务优势", process: "流程", processTitle: "从首次沟通到下一步，全程清晰。", processCopy: "单一联系人、清晰记录的路径，没有不必要的复杂环节。", relatedEyebrow: "继续您的置业旅程", relatedTitle: "相关服务", relatedCopy: "了解您在迪拜房产决策中的下一步。", consultation: "私人咨询", tellUs: "告诉我们您的需求。", ctaCopy: "请分享房产、目标、预算和时间安排。Mark 与 Alice 将亲自审阅，并给出清晰的下一步建议。" },
  tr: { how: "Nasıl çalışır", service: "Hizmet", approach: "Özenli bir yaklaşım", discuss: "Talebinizi görüşün", benefits: "Avantajlar", process: "Süreç", processTitle: "İlk görüşmeden bir sonraki adıma kadar netlik.", processCopy: "Tek iletişim noktası, belgeli bir yol haritası ve gereksiz karmaşa olmadan.", relatedEyebrow: "Yolculuğunuza devam edin", relatedTitle: "İlgili hizmetler", relatedCopy: "Dubai gayrimenkul kararınızın bir sonraki aşamasını keşfedin.", consultation: "Özel danışmanlık", tellUs: "İhtiyacınızı bize anlatın.", ctaCopy: "Mülkü, hedefinizi, bütçenizi ve zamanlamanızı paylaşın. Mark ve Alice talebinizi bizzat inceleyerek net bir sonraki adım sunacaktır." },
};

type ServiceCore = Pick<ServiceConfig, "eyebrow" | "title" | "emphasis" | "lede" | "cta" | "whatsapp" | "introTitle" | "introCopy"> & { notice?: string };

const genericServiceDetails: Record<Exclude<NonEnglishLocale, "ar">, {
  benefits: ServiceConfig["benefits"];
  focusLabel: string;
  focusTitle: string;
  focusIntro: string;
  focusItems: string[];
  process: ServiceConfig["process"];
}> = {
  fr: {
    benefits: [["01","Conseil privé","Une recommandation ciblée autour de votre objectif, de votre calendrier et de vos priorités."],["02","Décision fondée sur les faits","Les options, les coûts, les risques et les modalités sont comparés clairement."],["03","Coordination complète","Les spécialistes, documents et étapes de transaction restent organisés jusqu’à l’achèvement."]],
    focusLabel:"Ce que nous coordonnons", focusTitle:"Les détails qui protègent votre décision.", focusIntro:"Chaque recommandation est replacée dans son contexte afin que vous sachiez quoi faire, quoi négocier et quoi vérifier.",
    focusItems:["Prix et comparables récents","Documents et conditions applicables","Coûts, frais et calendrier","Qualité, état et préparation du bien","Négociation et responsabilités","Étapes suivantes et coordination"],
    process:[["01","Définir le besoin","Objectif, bien, budget et calendrier."],["02","Comparer les options","Une sélection courte et clairement expliquée."],["03","Décider et négocier","Conditions, valeur et responsabilités sont vérifiées."],["04","Coordonner la finalisation","Documents et intervenants réunis jusqu’à l’étape finale."]],
  },
  ru: {
    benefits: [["01","Частная консультация","Точная рекомендация с учётом цели, сроков и приоритетов клиента."],["02","Решение на основе данных","Варианты, расходы, риски и условия сравниваются понятным образом."],["03","Полная координация","Специалисты, документы и этапы остаются организованными до завершения."]],
    focusLabel:"Что мы координируем", focusTitle:"Детали, которые защищают ваше решение.", focusIntro:"Каждая рекомендация рассматривается в контексте, чтобы было ясно, что делать, о чём договариваться и что проверять.",
    focusItems:["Цена и свежие аналоги","Документы и применимые условия","Расходы, сборы и сроки","Качество и состояние объекта","Переговоры и ответственность сторон","Следующие шаги и координация"],
    process:[["01","Определить задачу","Цель, объект, бюджет и сроки."],["02","Сравнить варианты","Короткий список с понятными различиями."],["03","Принять решение","Проверка цены, условий и обязанностей."],["04","Завершить процесс","Координация документов и участников до финала."]],
  },
  zh: {
    benefits: [["01","私人顾问服务","围绕您的目标、时间和重点给出精准建议。"],["02","以数据为依据","清晰比较选择、成本、风险和条款。"],["03","全流程协调","协调专业人士、文件和交易步骤，直至完成。"]],
    focusLabel:"我们的协调范围", focusTitle:"保护您决策的关键细节。", focusIntro:"每项建议都会结合实际情况进行说明，让您清楚该做什么、该谈什么以及该核实什么。",
    focusItems:["价格与近期成交对比","文件与适用条款","成本、费用与时间安排","房产品质、状况与准备程度","谈判与双方责任","下一步与整体协调"],
    process:[["01","明确需求","目标、房产、预算和时间。"],["02","比较方案","提供精简且解释清晰的选择。"],["03","决策与谈判","核实价值、条款和责任。"],["04","协调完成","统筹文件与相关各方直至完成。"]],
  },
  tr: {
    benefits: [["01","Özel danışmanlık","Hedefinize, zamanlamanıza ve önceliklerinize göre odaklı tavsiye."],["02","Veriye dayalı karar","Seçenekler, maliyetler, riskler ve koşullar açık biçimde karşılaştırılır."],["03","Uçtan uca koordinasyon","Uzmanlar, belgeler ve işlem adımları tamamlanana kadar düzenli tutulur."]],
    focusLabel:"Koordine ettiklerimiz", focusTitle:"Kararınızı koruyan ayrıntılar.", focusIntro:"Her öneri bağlamıyla açıklanır; ne yapacağınızı, neyi müzakere edeceğinizi ve neyi doğrulayacağınızı bilirsiniz.",
    focusItems:["Fiyat ve güncel emsaller","Belgeler ve geçerli koşullar","Maliyetler, ücretler ve zamanlama","Mülkün kalite ve durumu","Müzakere ve sorumluluklar","Sonraki adımlar ve koordinasyon"],
    process:[["01","Talebi tanımlayın","Hedef, mülk, bütçe ve zamanlama."],["02","Seçenekleri karşılaştırın","Kısa ve net açıklanmış bir seçki."],["03","Karar verin ve müzakere edin","Değer, koşullar ve sorumluluklar incelenir."],["04","Süreci tamamlayın","Belgeler ve taraflar son adıma kadar koordine edilir."]],
  },
};

const serviceCores: Record<Exclude<NonEnglishLocale, "ar">, Record<ServiceSlug, ServiceCore>> = {
  fr: {
    buy:{eyebrow:"Acheter un bien à Dubaï",title:"Achetez avec clarté.",emphasis:"Devenez propriétaire avec confiance.",lede:"Un accompagnement privé pour obtenir moins d’options, de meilleures données et un parcours clair jusqu’au transfert.",cta:"Créer ma sélection",whatsapp:"Bonjour Mark et Alice, je souhaite acheter un bien à Dubaï et recevoir une sélection ciblée.",introTitle:"Le bon bien commence par les bonnes questions.",introCopy:"Nous commençons par votre mode de vie, l’objectif du bien et votre horizon de détention, puis comparons biens livrés, programmes neufs et reventes confidentielles."},
    sell:{eyebrow:"Vendre un bien à Dubaï",title:"Vendez avec stratégie.",emphasis:"Avancez avec confiance.",lede:"Évaluation confidentielle, positionnement discipliné et gestion des acheteurs qualifiés.",cta:"Demander une évaluation",whatsapp:"Bonjour Mark et Alice, j’envisage de vendre mon bien à Dubaï et souhaite une évaluation confidentielle.",introTitle:"Un prix n’est pas une stratégie de vente.",introCopy:"Une vente solide repose sur des données, une raison claire pour l’acheteur d’agir et un plan précis pour chaque étape de la campagne."},
    rent:{eyebrow:"Louer un bien à Dubaï",title:"Louez le bon logement.",emphasis:"Pas seulement celui qui est disponible.",lede:"Représentation ciblée pour locataires et propriétaires, de la recherche à l’entrée dans les lieux.",cta:"Parler de ma location",whatsapp:"Bonjour Mark et Alice, je souhaite un accompagnement pour louer ou mettre en location un bien à Dubaï.",introTitle:"Une bonne location commence par la bonne correspondance.",introCopy:"Nous filtrons le marché selon le mode de vie, l’emplacement, l’état et la valeur, puis organisons visites, négociation et contrat."},
    mortgage:{eyebrow:"Coordination du financement à Dubaï",title:"Financez avec clarté.",emphasis:"Avancez avec confiance.",lede:"Un parcours coordonné de l’étude de capacité jusqu’à l’introduction auprès d’un spécialiste, la pré-approbation et l’évaluation.",cta:"Commencer mon dossier",whatsapp:"Bonjour Mark et Alice, je souhaite coordonner des solutions de financement pour un achat immobilier à Dubaï.",introTitle:"Comprenez le financement avant de choisir le bien.",introCopy:"Nous organisons le volet immobilier et vous mettons en relation avec des spécialistes indépendants ou des banques pour le conseil réglementé.",notice:"Mark et Alice ne sont ni banque ni prêteur et ne fournissent pas de conseil hypothécaire réglementé. Toute décision de financement relève exclusivement du prestataire agréé."},
    "property-management":{eyebrow:"Gestion immobilière à Dubaï",title:"Protégez l’actif.",emphasis:"Simplifiez la propriété.",lede:"Représentation pratique du propriétaire pour la location, l’administration, la préparation du bien et le suivi quotidien.",cta:"Parler de mon bien",whatsapp:"Bonjour Mark et Alice, je souhaite discuter de la gestion de mon bien à Dubaï.",introTitle:"La propriété doit rester claire, même à distance.",introCopy:"Nous sommes le point de contact organisé entre le propriétaire, le locataire, l’immeuble et les prestataires nécessaires.",notice:"Le périmètre et les frais sont convenus pour chaque bien. Les inspections, travaux et réparations sont réalisés par des prestataires indépendants lorsque nécessaire."},
    snagging:{eyebrow:"Coordination de l’inspection à Dubaï",title:"Identifiez les défauts.",emphasis:"Avant qu’ils ne deviennent votre problème.",lede:"Coordination d’une inspection technique indépendante, rapport clair et suivi structuré avec le promoteur.",cta:"Organiser une inspection",whatsapp:"Bonjour Mark et Alice, je souhaite organiser une inspection de réception pour mon bien à Dubaï.",introTitle:"La remise des clés n’est pas la fin du contrôle.",introCopy:"Nous coordonnons l’accès, l’inspecteur indépendant, le rapport, sa remise au promoteur et la contre-visite.",notice:"Mark et Alice coordonnent le processus mais n’effectuent pas l’inspection technique. Les constats et la responsabilité relèvent du prestataire indépendant désigné."},
  },
  ru: {
    buy:{eyebrow:"Покупка недвижимости в Дубае",title:"Покупайте осознанно.",emphasis:"Владейте уверенно.",lede:"Частное сопровождение для тех, кому нужны точный выбор, убедительные данные и ясный путь до передачи права собственности.",cta:"Составить подборку",whatsapp:"Здравствуйте, Марк и Элис. Я хочу купить недвижимость в Дубае и получить точную подборку.",introTitle:"Правильный объект начинается с правильных вопросов.",introCopy:"Сначала мы определяем образ жизни, цель актива и срок владения, затем сравниваем готовые объекты, новостройки и закрытые предложения."},
    sell:{eyebrow:"Продажа недвижимости в Дубае",title:"Продавайте стратегически.",emphasis:"Двигайтесь уверенно.",lede:"Конфиденциальная оценка, точное позиционирование и работа с квалифицированными покупателями.",cta:"Запросить оценку",whatsapp:"Здравствуйте, Марк и Элис. Я рассматриваю продажу недвижимости в Дубае и хочу получить конфиденциальную оценку.",introTitle:"Цена сама по себе — не стратегия продажи.",introCopy:"Сильная продажа строится на данных, понятной причине для покупателя действовать и чётком плане каждого этапа."},
    rent:{eyebrow:"Аренда недвижимости в Дубае",title:"Арендуйте подходящий дом.",emphasis:"А не просто доступный.",lede:"Точное сопровождение арендаторов и владельцев — от поиска и показов до договора и заселения.",cta:"Обсудить аренду",whatsapp:"Здравствуйте, Марк и Элис. Мне нужна помощь с арендой или сдачей недвижимости в Дубае.",introTitle:"Хорошая аренда начинается с правильного совпадения.",introCopy:"Мы фильтруем рынок по образу жизни, расположению, состоянию и реальной цене, затем организуем показы, условия и документы."},
    mortgage:{eyebrow:"Координация ипотеки в Дубае",title:"Финансируйте осознанно.",emphasis:"Двигайтесь уверенно.",lede:"Согласованный путь от оценки бюджета до знакомства со специалистом, предварительного одобрения и банковской оценки.",cta:"Начать финансовый запрос",whatsapp:"Здравствуйте, Марк и Элис. Мне нужна помощь в координации ипотеки для покупки недвижимости в Дубае.",introTitle:"Разберитесь в финансировании до выбора объекта.",introCopy:"Мы координируем объект и сделку, а за регулируемой консультацией знакомим с независимыми ипотечными специалистами или банками.",notice:"Марк и Элис не являются банком или кредитором и не дают регулируемых ипотечных консультаций. Решение принимает исключительно лицензированный провайдер."},
    "property-management":{eyebrow:"Управление недвижимостью в Дубае",title:"Защитите актив.",emphasis:"Упростите владение.",lede:"Представление интересов владельца: аренда, документы, готовность объекта и ежедневная координация.",cta:"Обсудить мой объект",whatsapp:"Здравствуйте, Марк и Элис. Я хочу обсудить управление моей недвижимостью в Дубае.",introTitle:"Владение должно оставаться понятным даже на расстоянии.",introCopy:"Мы становимся единым контактом между владельцем, арендатором, зданием и необходимыми подрядчиками.",notice:"Объём услуг и стоимость согласуются отдельно. Технические проверки, обслуживание и ремонт выполняют независимые профильные подрядчики."},
    snagging:{eyebrow:"Приёмка недвижимости в Дубае",title:"Найдите дефекты.",emphasis:"До того, как они станут вашей проблемой.",lede:"Координация независимой технической инспекции, понятного отчёта и работы с застройщиком.",cta:"Организовать инспекцию",whatsapp:"Здравствуйте, Марк и Элис. Я хочу организовать приёмку и техническую инспекцию недвижимости в Дубае.",introTitle:"Передача ключей — важный этап, но не конец проверки.",introCopy:"Мы координируем доступ, независимого инспектора, отчёт, подачу застройщику и повторную проверку.",notice:"Марк и Элис координируют процесс, но не выполняют техническую инспекцию. Выводы и ответственность остаются у назначенного независимого инспектора."},
  },
  zh: {
    buy:{eyebrow:"购买迪拜房产",title:"清晰购买。",emphasis:"安心持有。",lede:"为希望获得精准选择、可靠数据和清晰过户路径的买家提供私人购买顾问服务。",cta:"创建我的精选清单",whatsapp:"您好 Mark 和 Alice，我想在迪拜购买房产，并获得一份精准的精选清单。",introTitle:"选对房产，始于问对问题。",introCopy:"我们先了解您的生活方式、资产目标和持有周期，再比较现房、期房和非公开转售机会。"},
    sell:{eyebrow:"出售迪拜房产",title:"有策略地出售。",emphasis:"有信心地推进。",lede:"私密估值、严谨定位和合格买家管理，兼顾价格与成交确定性。",cta:"申请估值",whatsapp:"您好 Mark 和 Alice，我正在考虑出售迪拜房产，希望获得私密估值。",introTitle:"一个价格不等于销售策略。",introCopy:"成功出售需要有数据支持的价格、让买家行动的理由，以及覆盖每个阶段的清晰计划。"},
    rent:{eyebrow:"迪拜房产租赁",title:"租到合适的家。",emphasis:"而不只是现有房源。",lede:"为租客与业主提供精准租赁服务，从筛选、看房到合同和入住。",cta:"沟通我的租赁需求",whatsapp:"您好 Mark 和 Alice，我需要迪拜房产租赁或出租方面的协助。",introTitle:"良好的租赁始于正确匹配。",introCopy:"我们根据生活方式、位置、状况和真实价值筛选市场，并协调看房、条款和租赁文件。"},
    mortgage:{eyebrow:"迪拜按揭协调",title:"清晰融资。",emphasis:"从容推进。",lede:"从评估负担能力，到对接专业人士、预审批和银行估值的协调服务。",cta:"开始融资咨询",whatsapp:"您好 Mark 和 Alice，我希望协调迪拜房产购买的按揭融资方案。",introTitle:"选房前先了解融资。",introCopy:"我们协调房产和交易环节，并为受监管的建议对接独立按揭专家或银行。",notice:"Mark 与 Alice 并非银行、贷款机构或按揭顾问，也不提供受监管的按揭建议。融资决定由相关持牌机构独立作出。"},
    "property-management":{eyebrow:"迪拜物业管理",title:"保护资产。",emphasis:"简化持有。",lede:"涵盖出租、租约管理、房产准备和日常协调的业主代表服务。",cta:"沟通我的房产",whatsapp:"您好 Mark 和 Alice，我想讨论迪拜房产的物业管理服务。",introTitle:"即使身处远方，持有也应清晰可控。",introCopy:"我们作为业主、租客、大厦和所需服务商之间的统一协调联系人。",notice:"服务范围、费用和责任按每套房产单独约定。技术检查、维护和维修由适当的独立专业服务商执行。"},
    snagging:{eyebrow:"迪拜验房协调",title:"发现缺陷。",emphasis:"别让它成为您的问题。",lede:"协调独立技术检查、清晰缺陷报告以及与开发商的结构化跟进。",cta:"安排验房",whatsapp:"您好 Mark 和 Alice，我想为迪拜房产安排交付验房服务。",introTitle:"交付是里程碑，并不是检查的终点。",introCopy:"我们协调进场、独立检查员、报告、提交开发商以及复验。",notice:"Mark 与 Alice 负责协调验房流程，但不执行技术检查。检查结论、范围和责任由受委任的独立检查机构承担。"},
  },
  tr: {
    buy:{eyebrow:"Dubai’de gayrimenkul satın alın",title:"Netlikle satın alın.",emphasis:"Güvenle sahip olun.",lede:"Daha az seçenek, daha güçlü veri ve devir sürecine kadar açık bir yol isteyen alıcılara özel hizmet.",cta:"Seçkimi oluştur",whatsapp:"Merhaba Mark ve Alice, Dubai’de gayrimenkul satın almak ve odaklı bir seçki almak istiyorum.",introTitle:"Doğru mülk, doğru sorularla başlar.",introCopy:"Önce yaşam tarzınızı, varlığın hedefini ve elde tutma sürenizi belirler; ardından hazır, proje ve özel satış seçeneklerini karşılaştırırız."},
    sell:{eyebrow:"Dubai’de gayrimenkul satışı",title:"Stratejiyle satın.",emphasis:"Güvenle ilerleyin.",lede:"Gizli değerleme, disiplinli konumlandırma ve nitelikli alıcı yönetimi.",cta:"Değerleme iste",whatsapp:"Merhaba Mark ve Alice, Dubai’deki mülkümü satmayı düşünüyorum ve gizli bir değerleme istiyorum.",introTitle:"Fiyat tek başına satış stratejisi değildir.",introCopy:"Güçlü satış; rakamı destekleyen kanıtlara, alıcı için harekete geçme nedenine ve her aşama için net bir plana dayanır."},
    rent:{eyebrow:"Dubai’de gayrimenkul kiralama",title:"Doğru evi kiralayın.",emphasis:"Yalnızca müsait olanı değil.",lede:"Kiracılar ve mülk sahipleri için aramadan sözleşme ve taşınmaya kadar odaklı temsil.",cta:"Kiralama talebimi görüş",whatsapp:"Merhaba Mark ve Alice, Dubai’de bir mülk kiralamak veya kiraya vermek için destek istiyorum.",introTitle:"İyi bir kiralama doğru eşleşmeyle başlar.",introCopy:"Piyasayı yaşam tarzı, konum, durum ve gerçek değere göre filtreler; gösterimleri, koşulları ve belgeleri koordine ederiz."},
    mortgage:{eyebrow:"Dubai mortgage koordinasyonu",title:"Netlikle finanse edin.",emphasis:"Güvenle ilerleyin.",lede:"Bütçe sorularından uzman tanıştırmasına, ön onay ve banka değerlemesine kadar koordineli bir yol.",cta:"Finansman talebini başlat",whatsapp:"Merhaba Mark ve Alice, Dubai’deki mülk alımım için mortgage seçeneklerini koordine etmek istiyorum.",introTitle:"Mülkü seçmeden önce finansmanı anlayın.",introCopy:"Mülk ve işlem tarafını düzenler, regüle tavsiye için bağımsız mortgage uzmanları veya bankalarla tanıştırırız.",notice:"Mark ve Alice banka, kredi veren veya mortgage sağlayıcısı değildir ve regüle mortgage tavsiyesi sunmaz. Finansman kararı yalnızca lisanslı sağlayıcıya aittir."},
    "property-management":{eyebrow:"Dubai mülk yönetimi",title:"Varlığı koruyun.",emphasis:"Mülk sahipliğini kolaylaştırın.",lede:"Kiralama, sözleşme yönetimi, mülk hazırlığı ve günlük koordinasyon için pratik mülk sahibi temsili.",cta:"Mülkümü görüş",whatsapp:"Merhaba Mark ve Alice, Dubai’deki mülkümün yönetimini görüşmek istiyorum.",introTitle:"Mülk sahipliği uzaktan da olsa şeffaf olmalıdır.",introCopy:"Mülk sahibi, kiracı, bina yönetimi ve gerekli hizmet sağlayıcıları arasında tek ve düzenli iletişim noktası oluruz.",notice:"Yönetim kapsamı ve ücretler her mülk için ayrı belirlenir. Teknik inceleme, bakım ve onarımlar bağımsız uzman sağlayıcılarca yapılır."},
    snagging:{eyebrow:"Dubai teslim kontrolü",title:"Kusurları görün.",emphasis:"Sorununuz olmadan önce.",lede:"Bağımsız teknik inceleme, net raporlama ve geliştirici takibinin koordinasyonu.",cta:"İnceleme düzenle",whatsapp:"Merhaba Mark ve Alice, Dubai’deki mülküm için teslim kontrolü düzenlemek istiyorum.",introTitle:"Teslim önemli bir aşamadır; kontrolün sonu değildir.",introCopy:"Erişimi, bağımsız uzmanı, raporu, geliştiriciye sunumu ve tekrar kontrolü koordine ederiz.",notice:"Mark ve Alice süreci koordine eder ancak teknik incelemeyi yapmaz. Bulgular, kapsam ve sorumluluk görevlendirilen bağımsız sağlayıcıya aittir."},
  },
};

function makeLocaleConfigs(locale: Exclude<NonEnglishLocale, "ar">): Record<ServiceSlug, ServiceConfig> {
  const details = genericServiceDetails[locale];
  const order: ServiceSlug[] = ["buy", "sell", "rent", "mortgage", "property-management", "snagging"];
  return Object.fromEntries(order.map((slug, index) => [slug, {
    slug,
    index: String(index + 1).padStart(2, "0"),
    ...serviceCores[locale][slug],
    benefits: details.benefits,
    focusLabel: details.focusLabel,
    focusTitle: details.focusTitle,
    focusIntro: details.focusIntro,
    focusItems: details.focusItems,
    process: details.process,
  }])) as Record<ServiceSlug, ServiceConfig>;
}

const localizedConfigs: Record<NonEnglishLocale, Record<ServiceSlug, ServiceConfig>> = {
  ar: {
    buy: { slug:"buy", index:"01", eyebrow:"شراء عقار في دبي", title:"اشترِ بوضوح.", emphasis:"وامتلك بثقة.", lede:"خدمة شراء خاصة لمن يريد خيارات أقل، معلومات أفضل ومساراً واضحاً من تحديد المتطلبات حتى نقل الملكية.", cta:"ابنِ قائمتي المختصرة", whatsapp:"مرحباً مارك وأليس، أود شراء عقار في دبي والحصول على قائمة مختصرة ومدروسة.", introTitle:"العقار المناسب يبدأ بالأسئلة المناسبة.", introCopy:"نبدأ بطريقة العيش التي تبحث عنها، والهدف من الأصل، وفترة الاحتفاظ المتوقعة. ثم نقارن العقارات الجاهزة والمشاريع قيد الإنشاء وفرص إعادة البيع الخاصة.", benefits:[["01","بحث خاص","مقارنة مخزون المطورين وإعادات البيع الموثقة والفرص غير المعلنة وفق طلب واحد واضح."],["02","أرقام قبل العاطفة","نراجع سعر الدخول وسعر القدم المربعة والتكاليف والعائد وخيارات الخروج معاً."],["03","تنفيذ محمي","ندير العرض والتفاوض والمستندات وNOC والتنسيق حتى التحويل."]], focusLabel:"ما الذي نحلله", focusTitle:"قائمة مختصرة مبنية على الأدلة.", focusIntro:"يجب أن يكون كل ترشيح منطقياً كسكن أو استثمار أو كليهما.", focusItems:["سعر القدم المربعة والصفقات المقارنة","الإيجار المسجل والعائد الواقعي","رسوم الخدمات وتكاليف الملكية","جودة المطور والتسليم","خطة الدفع وقواعد إعادة البيع","المعروض المستقبلي وعمق الطلب"], process:[["01","تحديد الطلب","نمط الحياة والهدف والميزانية والتوقيت."],["02","مقارنة أفضل الخيارات","قائمة موجزة من الخيارات الموثقة."],["03","المعاينة والتفاوض","تقييم الموقع والحالة والقيمة قبل تقديم العرض."],["04","إتمام آمن","تنسيق المستندات وNOC والتحويل حتى الإتمام."]], notice:"تخضع الأسعار والتوافر وخطط الدفع والحوافز للتأكيد، وتبقى العناية القانونية والفنية والمالية ضرورية." },
    sell: { slug:"sell", index:"02", eyebrow:"بيع عقار في دبي", title:"بِع باستراتيجية.", emphasis:"وتقدّم بثقة.", lede:"تقييم سري وتموضع منضبط وإدارة للمشترين المؤهلين من أجل سعر قوي وإتمام موثوق.", cta:"اطلب تقييماً", whatsapp:"مرحباً مارك وأليس، أفكر في بيع عقاري في دبي وأود تقييماً سرياً.", introTitle:"السعر وحده ليس استراتيجية بيع.", introCopy:"تبدأ عملية البيع القوية بالأدلة التي تدعم السعر، وسبب يدفع المشتري للتحرك، وخطة واضحة لكل مرحلة.", benefits:[["01","تقييم سري","مراجعة الصفقات الحديثة والعروض المنافسة والحالة والطلب."],["02","استراتيجية تسعير","تحديد قيمة السوق وسعر العرض والمستوى الذي يخلق نشاطاً فورياً."],["03","إدارة المشترين","تأهيل الاستفسارات وتنظيم المعاينات والتفاوض بسرية."]], focusLabel:"حملة البيع", focusTitle:"تموضع يجعل العقار هو الاختيار.", focusIntro:"العرض الممتاز مهم، وكذلك سهولة الوصول وسرعة الرد والانضباط في التسعير.", focusItems:["توصية سعر مدعومة بالسوق","تحديد المشتري المستهدف","التصوير وتجهيز العقار","إدارة الاستفسارات والمعاينات","مقارنة العروض والتفاوض","تنسيق NOC والتحويل"], process:[["01","المعاينة والتقييم","فهم العقار والمستندات والموقع التنافسي."],["02","إعداد الحملة","اتفاق على السعر والعرض والوصول."],["03","التأهيل والتفاوض","إدارة المعاينات وحماية أفضل الشروط."],["04","التحويل من الألف إلى الياء","تنسيق البيع حتى مكتب أمين التسجيل."]], notice:"التقييمات آراء سوقية إرشادية وليست تقييماً رسمياً، وتعتمد الشروط النهائية على المستندات والحالة والطلب." },
    rent: { slug:"rent", index:"03", eyebrow:"إيجار عقار في دبي", title:"استأجر المنزل المناسب.", emphasis:"لا المتاح فقط.", lede:"تمثيل إيجاري مركز للمستأجر الباحث عن الخيار الأنسب وللمالك الباحث عن مستأجر وشروط مناسبة.", cta:"ناقش طلبي للإيجار", whatsapp:"مرحباً مارك وأليس، أود دعماً في استئجار أو تأجير عقار في دبي.", introTitle:"الإيجار الجيد يبدأ بالتطابق الصحيح.", introCopy:"للمستأجر نفلتر السوق وفق نمط الحياة والموقع والحالة والقيمة. وللمالك نحدد السعر وننظم الوصول ونركز على المتقدمين الجادين.", benefits:[["01","بحث للمستأجر","قائمة مستهدفة ومعاينات منظمة ومقارنة واضحة."],["02","تموضع للمالك","بيانات إيجارية واستراتيجية عرض وتأهيل للمتقدمين."],["03","تنسيق العقد","تنظيم العرض والعقد وإيجاري والاستعداد للانتقال."]], focusLabel:"للمستأجر والمالك", focusTitle:"وضوح للطرفين.", focusIntro:"الهدف اتفاق عادل وعقار جاهز وإجراءات موثقة.", focusItems:["مقارنات الإيجار والتسعير","حالة العقار والاستعداد","تواصل المالك والمستأجر","تنسيق المعاينات والدخول","تنسيق العقد وإيجاري","المفاتيح وبطاقات الدخول"], process:[["01","تحديد طلب الإيجار","العقار والميزانية والتوقيت والشروط."],["02","البحث أو التسويق","اختيار منزل أو طرح عقار المالك."],["03","الاتفاق على الشروط","توثيق العرض والدفع والمسؤوليات."],["04","تجهيز الإيجار","تنسيق العقد وإيجاري والانتقال."]], notice:"تخضع شروط الإيجار والموافقات والصيانة والوديعة للعقد الموقع والمتطلبات المطبقة في دبي." },
    mortgage: { slug:"mortgage", index:"04", eyebrow:"تنسيق التمويل العقاري في دبي", title:"موّل بوضوح.", emphasis:"وتقدّم بثقة.", lede:"مسار منظم من أسئلة القدرة المالية إلى التعريف بجهة مرخصة والموافقة المبدئية والتقييم.", cta:"ابدأ طلب التمويل", whatsapp:"مرحباً مارك وأليس، أود المساعدة في تنسيق خيارات التمويل لشراء عقار في دبي.", introTitle:"افهم التمويل قبل اختيار العقار.", introCopy:"ننظم جانب العقار والمعاملة ثم نعرّفك إلى متخصصين مستقلين في التمويل أو البنوك لتقديم المشورة المنظمة.", benefits:[["01","الاستعداد المالي","توضيح الميزانية والدفعة الأولى والتكاليف والمستندات."],["02","تعريف بمتخصص","ربطك بمتخصص مستقل أو بنك يناسب ملفك."],["03","تنسيق المعاملة","مواءمة الموافقة المبدئية والاختيار والتقييم والتحويل."]], focusLabel:"رحلة التمويل", focusTitle:"عملية شراء واحدة وخطوات أقل تشتتاً.", focusIntro:"يجب أن يدعم قرار العقار وعملية التمويل بعضهما.", focusItems:["الميزانية والدفعة الأولى","نظرة على تكاليف الشراء","قائمة المستندات","تعريف ببنك أو وسيط مستقل","تنسيق تقييم البنك","مواءمة العرض والتحويل"], process:[["01","تحديد طلب التمويل","الهدف والميزانية والإقامة والتوقيت."],["02","مقابلة متخصص","مقارنة مستقلة عبر جهة مناسبة."],["03","الموافقة المبدئية","مراجعة الأهلية والشروط من المقرض."],["04","مواءمة الشراء","تنسيق التقييم والعرض والإتمام."]], notice:"مارك وأليس ليسا بنكاً أو مقرضاً ولا يقدمان استشارة تمويل منظمة. التمويل والموافقة مسؤولية الجهة المرخصة وحدها وفق الأهلية والتقييم والقرار الائتماني النهائي." },
    "property-management": { slug:"property-management", index:"05", eyebrow:"إدارة العقارات في دبي", title:"احمِ الأصل.", emphasis:"وبسّط الملكية.", lede:"تمثيل عملي للمالك يشمل التأجير وإدارة العقد وتجهيز العقار والتنسيق اليومي.", cta:"ناقش عقاري", whatsapp:"مرحباً مارك وأليس، أود مناقشة إدارة عقاري في دبي.", introTitle:"يجب أن تكون الملكية واضحة حتى من بعيد.", introCopy:"نعمل كنقطة اتصال منظمة تجمع استراتيجية التأجير وتواصل المستأجر وحالة العقار والخدمات الخارجية اللازمة.", benefits:[["01","تمثيل المالك","نقطة اتصال واحدة للعقد والمبنى والمستأجر."],["02","متابعة الإيجار","تتبع التجديد وإيجاري والمدفوعات والدخول والخروج."],["03","العناية بالعقار","تنسيق الفحوص والتنظيف والصيانة وعروض الإصلاح."]], focusLabel:"نطاق الإدارة", focusTitle:"تفاصيل لا يجب أن يلاحقها المالك.", focusIntro:"يُتفق على الخدمة بحسب العقار، ويُنجز العمل الفني عبر مزودين مستقلين مناسبين.", focusItems:["استراتيجية الإيجار","العقود وإيجاري والتجديد","متابعة سجلات الإيجار","تنسيق الدخول والخروج","جدولة الفحص والصيانة","تقارير المالك وتصعيد المشكلات"], process:[["01","مراجعة الأصل","الحالة والعقد والمستندات والأولويات."],["02","تحديد النطاق","المسؤوليات والتقارير والخدمات."],["03","إدارة العقد","تنسيق رحلة المستأجر والسجلات."],["04","حماية الأداء","متابعة الحالة والتأجير والمشكلات."]], notice:"يُتفق على نطاق الإدارة والرسوم والمسؤوليات لكل عقار، وتنفذ الفحوص الفنية والصيانة والإصلاحات جهات مستقلة عند الحاجة." },
    snagging: { slug:"snagging", index:"06", eyebrow:"تنسيق فحص الاستلام في دبي", title:"اكتشف العيوب.", emphasis:"قبل أن تصبح مشكلتك.", lede:"تنسيق فحص فني مستقل وتقرير واضح ومتابعة منظمة مع المطور قبل أو بعد الاستلام.", cta:"رتّب فحصاً", whatsapp:"مرحباً مارك وأليس، أود ترتيب دعم فحص استلام عقاري في دبي.", introTitle:"الاستلام محطة مهمة وليس نهاية الفحص.", introCopy:"ننسق مع متخصص فحص مستقل، وننظم الدخول والمستندات، ثم نتابع التقرير والتقديم للمطور وإعادة الفحص.", benefits:[["01","فحص مستقل","متخصص مؤهل من جهة خارجية يفحص العيوب الظاهرة ويوثقها."],["02","تقرير منظم","تنظيم الملاحظات للتقديم والمتابعة العملية."],["03","تنسيق الاستلام","ربط الدخول والتقرير وإعادة الفحص وخطوات الجاهزية."]], focusLabel:"دعم الفحص", focusTitle:"وثّق أولاً وتابع جيداً.", focusIntro:"المفتش الفني يحدد العيوب ونحن ننسق الأشخاص والمستندات والمتابعة.", focusItems:["تنسيق الدخول قبل الاستلام","فحص فني مستقل","تقرير مصور للعيوب","دعم التقديم للمطور","تنسيق إعادة الفحص","عروض التنظيف والإصلاح"], process:[["01","تأكيد العقار","حالة الاستلام والدخول والمستندات."],["02","حجز المتخصص","تنسيق مزود فحص مستقل مناسب."],["03","إصدار التقرير","استلام النتائج وتنظيمها لعمل المطور."],["04","التحقق من الجاهزية","تنسيق إعادة الفحص والخطوات المتبقية."]], notice:"ينسق مارك وأليس رحلة الفحص ولا ينفذان الفحص الفني. تبقى النتائج والنطاق والمسؤولية لدى مزود الفحص المستقل المعين." },
  },
  fr: makeLocaleConfigs("fr"),
  ru: makeLocaleConfigs("ru"),
  zh: makeLocaleConfigs("zh"),
  tr: makeLocaleConfigs("tr"),
};

export function serviceNavFor(locale: Locale) {
  return localizedServiceNav[locale];
}

export function serviceConfigFor(locale: Locale, slug: ServiceSlug): ServiceConfig {
  return locale === "en" ? serviceConfigs[slug] : localizedConfigs[locale][slug];
}
