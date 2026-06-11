import React, { useState } from 'react';
import { motion, AnimatePresence, MotionConfig, type Variants } from 'motion/react';
import { Target, Server, ChevronRight, ShieldAlert, Cpu, Briefcase, ShieldCheck } from 'lucide-react';

// Shared motion variants. Entering uses ease-out, exiting ease-in (150-300ms range).
const easeOut = [0.2, 1, 0.3, 1] as const;

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.25, ease: 'easeOut', staggerChildren: 0.07, delayChildren: 0.05 },
  },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: easeOut } },
};

const hoverLift = { y: -4, transition: { duration: 0.2, ease: 'easeOut' } } as const;

const NODES = [
  { id: 0, label: "О КОМПАНИИ", date: "Продукты и услуги" },
  { id: 1, label: "РЫНОК & ПРОБЛЕМА", date: "Контекст (2026)" },
  { id: 2, label: "БИЗНЕС-МОДЕЛЬ", date: "Анти-Прокси" },
  { id: 3, label: "ФАЗА 1: ФУНДАМЕНТ", date: "Недели 1-4" },
  { id: 4, label: "ФАЗА 2-3: GTM", date: "Недели 5-12" },
  { id: 5, label: "АНАЛИЗ РИСКОВ", date: "Матрица Угроз" },
  { id: 6, label: "БЮДЖЕТ (6 МЕС.)", date: "Смета Запуска" }
];

export default function App() {
  const [activeNode, setActiveNode] = useState(0);

  return (
   <MotionConfig reducedMotion="user">
    <div className="h-screen w-full bg-[#050505] text-zinc-300 flex flex-col font-sans select-none overflow-hidden">
      
      {/* HEADER - Slim & Professional */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easeOut }}
        className="flex-none h-[10vh] min-h-[70px] border-b border-zinc-900 bg-[#0a0a0a] flex items-center justify-between px-8 z-20">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
            <span className="text-blue-500">AI.RU</span> // КОРПОРАТИВНЫЙ ИНТЕГРАТОР
          </h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">
            Расширенный бизнес-план и дорожная карта запуска • Версия 3.0 • Конфиденциально
          </p>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-xs font-mono text-zinc-500 bg-zinc-900 px-3 py-1 border border-zinc-800">
            СТАТУС: ACTIVE | СЕГМЕНТ: ENTERPRISE B2B
          </div>
        </div>
      </motion.header>

      {/* TIMELINE SVG CONTAINER - Sharp Tech Variant */}
      <div className="flex-none h-[18vh] min-h-[160px] w-full relative z-10 border-b border-zinc-900 bg-[#080808] flex items-center justify-center pt-2 overflow-x-auto tech-scrollbar">
        <svg className="w-full min-w-[1000px] max-w-[1400px] h-full overflow-visible" viewBox="0 0 1400 160">
          
          {/* Base Technical Grid/Axis */}
          <line x1="0" y1="80" x2="1400" y2="80" stroke="#18181b" strokeWidth="1" strokeDasharray="4 4" />

          {/* Smooth Sine Wave Path - Base */}
          <path 
            d="M -100 80 Q 0 40, 100 80 T 300 80 T 500 80 T 700 80 T 900 80 T 1100 80 T 1300 80 T 1500 80"
            fill="none"
            stroke="#18181b"
            strokeWidth="3"
          />

          {/* Smooth Sine Wave Path - Active Highlight */}
          <path 
            d="M -100 80 Q 0 40, 100 80 T 300 80 T 500 80 T 700 80 T 900 80 T 1100 80 T 1300 80 T 1500 80"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            pathLength="100"
            strokeDasharray="100 100"
            style={{
              strokeDashoffset: 100 - ((100 + activeNode * 200 + 40 - -100) / 1600) * 100,
              transition: 'stroke-dashoffset 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />

          {/* Nodes */}
          {NODES.map((node, i) => {
             const cx = 100 + i * 200;
             const cy = 80;
             const isActive = activeNode === node.id;
             const isPast = activeNode > node.id;
             const labelY = i % 2 === 0 ? -32 : 32;
             const dateY = i % 2 === 0 ? -52 : 52;
             
             return (
               <g 
                 key={node.id} 
                 transform={`translate(${cx}, ${cy})`}
                 className="cursor-pointer group"
                 onClick={() => setActiveNode(node.id)}
               >
                 {/* Expanded Hitbox */}
                 <rect x="-80" y="-80" width="160" height="160" fill="transparent" />

                 {/* Node diamond */}
                 <rect 
                   x="-6" y="-6" width="12" height="12" 
                   transform="rotate(45)"
                   fill={isActive ? "#3b82f6" : (isPast ? "#1e3a8a" : "#000")}
                   stroke={isActive || isPast ? "#60a5fa" : "#3f3f46"}
                   strokeWidth="2"
                   className={`transition-all duration-300 ${isActive ? 'scale-150' : 'group-hover:scale-125'}`}
                 />

                 {/* Active Glow */}
                 {isActive && (
                   <rect 
                     x="-10" y="-10" width="20" height="20" 
                     transform="rotate(45)"
                     fill="none"
                     stroke="#3b82f6" 
                     strokeWidth="1"
                     className="animate-ping opacity-20"
                   />
                 )}

                 {/* Labels with improved vertical spacing */}
                 <text 
                   x="0" y={labelY} 
                   textAnchor="middle" 
                   dominantBaseline="middle"
                   fill={isActive ? "#fff" : "#71717a"} 
                   fontSize="13" 
                   fontWeight="700"
                   letterSpacing="0.05em"
                   className="transition-colors duration-300 font-mono"
                 >
                   {node.label}
                 </text>
                 <text 
                   x="0" y={dateY} 
                   textAnchor="middle" 
                   dominantBaseline="middle"
                   fill={isActive ? "#60a5fa" : "#52525b"} 
                   fontSize="11" 
                   className="transition-colors duration-300 font-mono"
                 >
                   {node.date}
                 </text>
               </g>
             );
          })}
        </svg>
      </div>

      {/* DASHBOARD CONTENT AREA - 74% height */}
      <div className="flex-1 w-full bg-[#050505] p-6 lg:p-8 overflow-y-auto tech-scrollbar relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode}
            variants={sectionVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="max-w-[1400px] mx-auto h-full"
          >
            <ContentRenderer activeNode={activeNode} />
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
   </MotionConfig>
  );
}

// ============================================
// CONTENT RENDERER - Maps exactly to PDF Data
// ============================================

function ContentRenderer({ activeNode }: { activeNode: number }) {
  switch (activeNode) {
    case 0: return <Node0_About />;
    case 1: return <Node1_Problem />;
    case 2: return <Node2_Model />;
    case 3: return <Node3_Phase1 />;
    case 4: return <Node4_Phase2_3 />;
    case 5: return <Node5_Risks />;
    case 6: return <Node6_Budget />;
    default: return <div/>;
  }
}

// --------------------------------------------
// NODE 0: ABOUT COMPANY
// --------------------------------------------
const Node0_About = () => (
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-full text-sm">
    <div className="xl:col-span-4 flex flex-col gap-6">
      <SectionTitle icon={<Briefcase className="w-5 h-5 text-blue-500" />}>О компании AI.RU</SectionTitle>
      <div className="bg-[#0a0a0a] border border-zinc-800 p-5 leading-relaxed text-zinc-400">
        <p className="mb-4">
          <strong className="text-white">AI.RU</strong> — это корпоративный B2B-Интегратор нового поколения. Мы специализируемся на безопасном и легальном внедрении искусственного интеллекта в Enterprise-сегменте.
        </p>
        <p className="mb-4">
          Наша миссия — предоставить крупному бизнесу независимый доступ к передовым технологиям ИИ, закрывая абсолютно все потребности клиента. 
        </p>
        <p>
          Мы выступаем партнером полного цикла: от поставки стабильного официального API до создания собственных дата-центров и разработки уникальных нейросетей.
        </p>
      </div>
    </div>
    <div className="xl:col-span-8 flex flex-col gap-6">
      <SectionTitle icon={<Target className="w-5 h-5 text-emerald-500" />}>Наши Продукты и Услуги</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProductCard 
          title="1. Smart AI Gateway (GNU-Приложение)"
          highlight
        >
          <p className="mb-3">Специальная программа, устанавливаемая на серверы компании (в закрытом контуре), работающая как «умный шлюз» к ИИ.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Безопасность (DLP):</strong> Автоматически скрывает и маскирует конфиденциальные данные (имена клиентов, номера счетов, договоры) перед их отправкой к нейросети, защищая от утечек.</li>
            <li><strong>Контроль бюджета (RBAC):</strong> Позволяет руководству устанавливать жесткие финансовые лимиты на использование ИИ для разных отделов и конкретных сотрудников, предотвращая перерасход.</li>
          </ul>
        </ProductCard>
        <ProductCard 
          title="2. Услуги API-Провайдера"
        >
          <p className="mb-3">Легальный и прямой поставщик мощностей передовых нейросетей, заблокированных в РФ (ChatGPT, Claude, и т.д.).</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Доступ по себестоимости:</strong> Мы не делаем наценку на токены в 200-300%, как это делают серые прокси-сервисы. Вы платите ровно по официальным тарифам OpenAI/Anthropic.</li>
            <li><strong>Белое оформление (ЭДО):</strong> Работаем официально с юридическими лицами. Оплата с расчетного счета по договору, со всеми закрывающими документами для бухгалтерии и ФНС.</li>
          </ul>
        </ProductCard>
        <ProductCard 
          title="3. Внедрение и Обучение"
        >
          <p className="mb-3">Выделенная команда инженеров для интеграции ИИ в реальные бизнес-процессы вашей компании.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Кастомная настройка:</strong> Нейросеть сама по себе ничего не решает. Мы анализируем ваши процессы и настраиваем ИИ так, чтобы он решал конкретные задачи (скоринг, обработка документов, саппорт).</li>
            <li><strong>Обучение сотрудников:</strong> Проводим тренинги для персонала, обучая правильно формулировать запросы (prompt engineering) и безопасно работать с новыми инструментами.</li>
          </ul>
        </ProductCard>
        <ProductCard 
          title="4. Свой Data-Центр & Custom LLM"
        >
          <p className="mb-3 border-l-2 border-emerald-500 pl-3"><strong>Премиум-услуга для банков и госкорпораций</strong>, регламент которых полностью запрещает передачу любых данных в интернет.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Проектирование инфраструктуры:</strong> Выделяем ведущих архитекторов для создания собственной серверной (GPU-кластера) прямо в здании клиента (on-premise).</li>
            <li><strong>Создание своей нейросети:</strong> Разворачиваем, дообучаем (Fine-tuning) и настраиваем открытые модели (Llama, Qwen) на данных клиента. В результате получается изолированный "собственный мозг", который на 100% принадлежит корпорации.</li>
          </ul>
        </ProductCard>
      </div>
    </div>
  </div>
);

// --------------------------------------------
// NODE 1: PROBLEM & MARKET
// --------------------------------------------
const Node1_Problem = () => (
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-full text-sm">
    <div className="xl:col-span-5 flex flex-col gap-6">
      <SectionTitle icon={<Target className="w-5 h-5 text-blue-500" />}>Проблематика рынка: «Налог на санкции»</SectionTitle>
      <div className="bg-[#0a0a0a] border border-zinc-800 p-5 leading-relaxed text-zinc-400">
        <p className="mb-4">На 2026 год рынок Enterprise AI в РФ находится в парадоксе: топ-менеджмент требует внедрения генеративных сетей (LLM) для оптимизации ФОТ, но корпоративный сектор сталкивается с непреодолимыми барьерами.</p>
        <h4 className="text-zinc-200 font-semibold mb-2">Боль Enterprise-клиента:</h4>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Официальные API (OpenAI, Anthropic)</strong> заблокированы. Корпоративная оплата невозможна.</li>
          <li>Выбор между «серыми» хабами в крипте и <strong>колоссальными переплатами</strong> локальным прокси-сервисам (наценка 100-300%).</li>
        </ul>
        <h4 className="text-zinc-200 font-semibold mb-2">Экономика RAG-систем убыточна у прокси:</h4>
        <p>Современный ИИ (RAG) ”проглатывает” сотни страниц документации (регламенты, договоры). Один запрос потребляет от 10,000 до 100,000 токенов (Input). При наценках прокси, счет за API для среднего клиента вырастает с <strong>$2,000 до астрономических $8,000–$15,000 в месяц</strong>, делая внедрение экономически нерентабельным.</p>
      </div>
    </div>
    <div className="xl:col-span-7 flex flex-col gap-6">
      <SectionTitle icon={<Briefcase className="w-5 h-5 text-blue-500" />}>Сравнительная аналитика ценообразования (API)</SectionTitle>
      <div className="overflow-x-auto border border-zinc-800 bg-[#0a0a0a]">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-[#111] text-xs uppercase font-mono text-zinc-500 border-b border-zinc-800">
            <tr>
              <th className="p-4 font-semibold">Провайдер / Сервис</th>
              <th className="p-4 font-semibold">Статус в РФ / Оплата</th>
              <th className="p-4 font-semibold">Цена 1M токенов (In/Out)</th>
              <th className="p-4 font-semibold">Критичные риски для B2B</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-zinc-300">
            <tr className="hover:bg-zinc-900/50">
              <td className="p-4">Официальные API<br/><span className="text-xs text-zinc-500">OpenAI GPT-4o, Anthropic</span></td>
              <td className="p-4 text-red-400">Заблокирован.<br/><span className="text-zinc-500 text-xs">Требуется иностр. карта</span></td>
              <td className="p-4">Официально:<br/><span className="font-mono text-xs text-zinc-400">~$5.00 / $15.00 (450₽ / 1350₽)</span></td>
              <td className="p-4 whitespace-normal text-xs">Невозможна белая оплата с р/с. Риск бана (shadowban). Нет закрывающих док-тов.</td>
            </tr>
            <tr className="hover:bg-zinc-900/50">
              <td className="p-4">OpenRouter<br/><span className="text-xs text-zinc-500">Глобальный хаб</span></td>
              <td className="p-4 text-yellow-400">Частично доступен.<br/><span className="text-zinc-500 text-xs">Оплата криптой</span></td>
              <td className="p-4">Официально.</td>
              <td className="p-4 whitespace-normal text-xs">Невозможно легально провести через бухгалтерию (ЭДО). Риск ФНС проверок.</td>
            </tr>
            <tr className="hover:bg-zinc-900/50">
              <td className="p-4">RU прокси-сервисы<br/><span className="text-xs text-zinc-500">GPTunnel, VseGPT, BotHub</span></td>
              <td className="p-4 text-green-400">Доступен.<br/><span className="text-zinc-500 text-xs">Оплата в рублях</span></td>
              <td className="p-4 text-orange-400">Наценка ~200-300%.<br/><span className="font-mono text-xs text-zinc-400">до 1500₽ / 4500₽ за 1M</span></td>
              <td className="p-4 whitespace-normal text-xs">Колоссальные издержки на RAG. Бизнес платит маржу за «шлюзование».</td>
            </tr>
            <tr className="bg-blue-900/10 border-l-4 border-blue-500">
              <td className="p-4 font-bold text-white">AI.RU (Наше решение)</td>
              <td className="p-4 text-green-400 font-medium">Доступен (Белое ЭДО).<br/><span className="text-zinc-400 text-xs">Оплата с р/с юр.лица</span></td>
              <td className="p-4 text-blue-400 font-bold">Официальная цена (0%)<br/><span className="font-mono text-xs text-blue-300">~450₽ / 1350₽</span></td>
              <td className="p-4 whitespace-normal text-xs font-medium text-blue-200">Нет рисков. Токены по себестоимости. Оплата лицензии ПО фиксирована.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// --------------------------------------------
// NODE 2: BUSINESS MODEL & PRODUCTS
// --------------------------------------------
const Node2_Model = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full text-sm">
    <div className="flex flex-col gap-6">
      <SectionTitle icon={<Server className="w-5 h-5 text-emerald-500" />}>Бизнес-модель: Разрушение рынка прокси</SectionTitle>
      <div className="bg-[#0a0a0a] border border-zinc-800 p-6 leading-relaxed flex flex-col gap-4">
        <p className="text-zinc-300 text-base">Мы <strong className="text-white">НЕ продаем токены с наценкой</strong>.</p>
        <p className="text-zinc-400">
          Мы транслируем доступ к API по чистой себестоимости официальных провайдеров (строго по курсу ЦБ), полностью легализуя это через ЭДО. Это кардинально меняет правила игры, разрушая ценовую монополию реселлеров.
        </p>
        <div className="bg-zinc-900/80 p-4 border-l-2 border-emerald-500 mt-2">
          <h4 className="text-white font-bold mb-1">На чем мы зарабатываем?</h4>
          <p className="text-zinc-400">
            Исключительно на стоимости лицензии нашего On-Premise ПО (GNU-приложения) и на экспертных услугах внедрения, консалтинга и разработки.
          </p>
        </div>
      </div>
    </div>
    
    <div className="flex flex-col gap-6">
      <SectionTitle icon={<ShieldCheck className="w-5 h-5 text-blue-500" />}>Стратегия входа: Trusted Advisor</SectionTitle>
      <div className="bg-[#0a0a0a] border border-zinc-800 p-6 leading-relaxed flex flex-col gap-4">
        <h4 className="text-white font-bold text-base mb-1">«Анти-Хайп Аудит» (Честный Консалтинг)</h4>
        <p className="text-zinc-400">
          Ключевой инструмент входа в корпорацию перед сделкой. Мы проводим глубокий технический аудит бизнес-процессов компании.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-zinc-400">
          <li><strong>Результат 1:</strong> Честный расчет ROI. Показываем, как ИИ сэкономит 30% ФОТ.</li>
          <li><strong>Результат 2:</strong> Отказ от хайпа. Если мы понимаем, что инфраструктура не готова — доказываем, почему компании внедрение ИИ сейчас не целесообразно и не окупится.</li>
        </ul>
        <p className="text-zinc-300 mt-2">
          Такая честность формирует статус <strong className="text-emerald-400">Trusted Advisor (Доверенного советника)</strong>. Клиент доверяет нам свою IT-стратегию и возвращается.
        </p>
      </div>
    </div>
  </div>
);

// --------------------------------------------
// NODE 3: PHASE 1
// --------------------------------------------
const Node3_Phase1 = () => (
  <div className="flex flex-col h-full text-sm">
    <SectionTitle icon={<Cpu className="w-5 h-5 text-orange-500" />}>Этап 1: Инфраструктура и Юридический контур (Недели 1–4)</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
      <PhaseCard 
        step="01" 
        title="Легализация и Финансы"
        content="Регистрация ООО в РФ, настройка ЭДО (Диадок/СБИС). Открытие корпоративных счетов в дружественных юрисдикциях (ОАЭ/Гонконг) для прямой «белой» закупки API-лимитов у OpenAI/Anthropic по инвойсам, минуя крипто-обменники."
        responsible="Основатель, Юрист (аутсорс)"
      />
      <PhaseCard 
        step="02" 
        title="Собственный GPU-Кластер"
        content="Аренда серверов с GPU (A100/H100) у российских провайдеров (Selectel / Yandex Cloud) для хостинга open-source моделей и внутреннего тестирования RAG."
        responsible="CTO"
      />
      <PhaseCard 
        step="03" 
        title="Доработка Продукта"
        content="Доработка MVP GNU-приложения. Интеграция прозрачного биллинга (Dashboard с демонстрацией «нулевой» наценки для клиента). Упаковка кода в Docker."
        responsible="CTO"
      />
    </div>
  </div>
);

// --------------------------------------------
// NODE 4: PHASE 2-3
// --------------------------------------------
const Node4_Phase2_3 = () => (
  <div className="flex flex-col h-full text-sm gap-8">
    <div>
      <SectionTitle icon={<Target className="w-5 h-5 text-pink-500" />}>Этап 2: «Анти-Прокси» Маркетинг (Недели 5–8)</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <PhaseCard 
          step="04" 
          title="Web-платформа (ai.ru)"
          content="Запуск корпоративного сайта. Ключевой элемент — Калькулятор переплат. Пользователь вводит свои текущие траты в BotHub/VseGPT, и сайт наглядно демонстрирует миллионную экономию при переходе на ai.ru."
          responsible="Основатель, UX-дизайнер"
        />
        <PhaseCard 
          step="05" 
          title="Пакетирование (Sales-kit)"
          content="Подготовка жестких корпоративных договоров (NDA, SLA), презентаций (PDF) для CDO/CIO, написание скриптов холодных звонков. Внедрение CRM-системы (amoCRM)."
          responsible="Маркетолог"
        />
      </div>
    </div>
    
    <div>
      <SectionTitle icon={<ChevronRight className="w-5 h-5 text-pink-500" />}>Этап 3: Предзапуск и Лидогенерация (Недели 9–12)</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        <PhaseCard 
          step="06" 
          title="Account-Based Marketing (ABM)"
          content="Сбор базы из 200-300 целевых enterprise-компаний (банки, логистика, e-commerce). Отправка личных писем IT-директорам. Тема: «Вы переплачиваете 200% за ChatGPT. Мы знаем, как сделать по себестоимости»."
          responsible="Отдел продаж (2 Senior Sales)"
        />
        <PhaseCard 
          step="07" 
          title="Контент-маркетинг"
          content="Публикация глубоких технических кейсов на профильных площадках (Хабр, VC.ru) для формирования экспертного статуса."
          responsible="Основатель, Маркетолог"
        />
        <PhaseCard 
          step="08" 
          title="Закрытие первых сделок"
          content="Проведение первых 15-20 «Анти-Хайп Аудитов». Подписание контрактов на пилотные проекты (внедрение GNU-приложения или консалтинг). Получение первой выручки (авансов)."
          responsible="Основатель (Senior Sales), CTO"
        />
      </div>
    </div>
  </div>
);

// --------------------------------------------
// NODE 5: RISKS
// --------------------------------------------
const Node5_Risks = () => (
  <div className="flex flex-col h-full text-sm">
    <SectionTitle icon={<ShieldAlert className="w-5 h-5 text-yellow-500" />}>Анализ Рисков и Стратегии Купирования</SectionTitle>
    <div className="overflow-x-auto border border-zinc-800 bg-[#0a0a0a] mt-4">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#111] text-xs uppercase font-mono text-zinc-500 border-b border-zinc-800">
          <tr>
            <th className="p-4 w-1/4">Риск</th>
            <th className="p-4 w-[15%]">Уровень Угрозы</th>
            <th className="p-4">Стратегия минимизации и решение</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800 text-zinc-300">
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Длинный цикл сделки (B2B Sales Cycle)<br/><span className="text-xs font-normal text-zinc-500">До денег на счету может пройти 4-9 мес.</span></td>
            <td className="p-4"><span className="text-red-400 font-mono bg-red-400/10 px-2 py-1 border border-red-400/20">Критический</span></td>
            <td className="p-4 leading-relaxed">Внедрение продуктов-«пробников» (Tripwire). Мы продаем не сразу глобальное внедрение за 20 млн руб., а платный двухнедельный пилот (аудит) за 300-500 тыс. руб. Это дает оперативную выручку.</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Недоверие СБ к облакам<br/><span className="text-xs font-normal text-zinc-500">Отказ передавать данные PII в API</span></td>
            <td className="p-4"><span className="text-red-400 font-mono bg-red-400/10 px-2 py-1 border border-red-400/20">Критический</span></td>
            <td className="p-4 leading-relaxed">Акцент на фиче <strong>маскирования данных</strong> в GNU-приложении (замена ФИО на токены «на лету»). Альтернатива — премиум-услуга Local Data Centers (развертывание LLM в закрытом контуре).</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Скепсис клиента<br/><span className="text-xs font-normal text-zinc-500">По итогам аудита ИИ клиенту "не надо"</span></td>
            <td className="p-4"><span className="text-green-400 font-mono bg-green-400/10 px-2 py-1 border border-green-400/20">Слабый</span></td>
            <td className="p-4 leading-relaxed">Это часть модели. Честность делает нас <strong>Trusted Advisor</strong>. Возможен апселл на классическую IT-автоматизацию, или клиент вернется через год, когда "созреет".</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Дефицит GPU / Кадров<br/><span className="text-xs font-normal text-zinc-500">Нехватка серверных мощностей и ML-инженеров</span></td>
            <td className="p-4"><span className="text-yellow-400 font-mono bg-yellow-400/10 px-2 py-1 border border-yellow-400/20">Средний</span></td>
            <td className="p-4 leading-relaxed">Резервирование мощностей (Selectel) по долгосрочным контрактам. Фокус на алгоритмах квантования моделей. Для хантинга: бренд (DevRel), опционы, целевая работа со студентами МФТИ/ВШЭ.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// --------------------------------------------
// NODE 6: BUDGET
// --------------------------------------------
const Node6_Budget = () => (
  <div className="flex flex-col h-full text-sm">
    <SectionTitle icon={<Briefcase className="w-5 h-5 text-blue-500" />}>Финансовый Бюджет Запуска (на первые 6 месяцев)</SectionTitle>
    <p className="text-zinc-500 mb-4 max-w-4xl">Качественный Enterprise B2B консалтинг требует серьезных инвестиций. Экономия на ML-инженерах приведет к неработоспособным продуктам. Бюджет рассчитан с запасом прочности до выхода на самоокупаемость.</p>
    
    <div className="overflow-x-auto border border-zinc-800 bg-[#0a0a0a]">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#111] text-xs uppercase font-mono text-zinc-500 border-b border-zinc-800">
          <tr>
            <th className="p-4 w-1/4">Статья расходов</th>
            <th className="p-4">Описание и детализация</th>
            <th className="p-4 text-right w-1/5">Сумма (RUB)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800 text-zinc-300">
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Оборудование и Инфраструктура</td>
            <td className="p-4 text-zinc-400">Аренда GPU-кластеров (A100/H100) в РФ для локальных тестов и дообучения моделей, каналы связи, защита (DDoS), лицензии на софт.</td>
            <td className="p-4 text-right font-mono">18 500 000 ₽</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Фонд Оплаты Труда (ФОТ с налогами)</td>
            <td className="p-4 text-zinc-400">Сильная команда на 6 месяцев: CTO (1), Senior ML Engineer (2), DevOps (1), Backend (1), Senior B2B Sales (2). Учтены налоги.</td>
            <td className="p-4 text-right font-mono">28 000 000 ₽</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Юридический и Финансовый контур</td>
            <td className="p-4 text-zinc-400">Организация корпоративной инфраструктуры за рубежом (ОАЭ/Гонконг) для прямой "белой" оплаты API-провайдеров.</td>
            <td className="p-4 text-right font-mono">6 500 000 ₽</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-zinc-200">Маркетинг, PR и Представительские</td>
            <td className="p-4 text-zinc-400">Разработка продукта/сайта, профильные мероприятия, PR статьи (Хабр, VC), бизнес-завтраки, аренда представительского офиса для встреч.</td>
            <td className="p-4 text-right font-mono">3 200 000 ₽</td>
          </tr>
          <tr className="hover:bg-zinc-900/50">
            <td className="p-4 font-semibold text-orange-200">Резервный фонд (Cash Gap)</td>
            <td className="p-4 text-zinc-400">Буфер на случай непредвиденных расходов, задержек выплат от клиентов, долгого согласования договоров в Enterprise.</td>
            <td className="p-4 text-right font-mono text-orange-200">8 800 000 ₽</td>
          </tr>
          <tr className="bg-[#111] border-t-2 border-zinc-700">
            <td className="p-4 font-bold text-white uppercase text-xs tracking-wider" colSpan={2}>Итого инвестиций на запуск (за первые 6 месяцев работы):</td>
            <td className="p-4 text-right font-mono font-bold text-blue-400 text-lg">65 000 000 ₽</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// ============================================
// REUSABLE UI COMPONENTS
// ============================================

const SectionTitle = ({ children, icon }: { children: React.ReactNode, icon?: React.ReactNode }) => (
  <motion.h2 variants={itemVariants} className="text-xl font-bold tracking-tight text-white mb-2 flex items-center gap-3 border-b border-zinc-800 pb-3">
    {icon}
    {children}
  </motion.h2>
);

const ProductCard = ({ title, desc, children, highlight = false }: { title: string, desc?: string, children?: React.ReactNode, highlight?: boolean }) => (
  <motion.div
    variants={itemVariants}
    whileHover={hoverLift}
    className={`p-4 border flex flex-col h-full transition-colors duration-200 ${highlight ? 'bg-blue-900/10 border-blue-900/50 hover:border-blue-700/70' : 'bg-[#0a0a0a] border-zinc-800 hover:border-zinc-700'}`}>
    <h3 className={`text-base font-semibold mb-2 ${highlight ? 'text-blue-300' : 'text-zinc-200'}`}>{title}</h3>
    {desc && <p className="text-zinc-400 leading-relaxed mb-3">{desc}</p>}
    {children && <div className="text-zinc-400 leading-relaxed text-sm flex-1">{children}</div>}
  </motion.div>
);

const PhaseCard = ({ step, title, content, responsible }: { step: string, title: string, content: string, responsible: string }) => (
  <motion.div
    variants={itemVariants}
    whileHover={hoverLift}
    className="bg-[#0a0a0a] border border-zinc-800 p-5 flex flex-col transition-colors duration-200 hover:border-zinc-700">
    <div className="text-xs font-mono text-zinc-500 mb-2 border-b border-zinc-800 pb-2">STEP {step}</div>
    <h3 className="text-zinc-100 font-bold mb-3">{title}</h3>
    <p className="text-zinc-400 mb-6 flex-1 leading-relaxed">{content}</p>
    <div className="mt-auto pt-3 border-t border-zinc-900/50">
      <span className="text-[10px] uppercase tracking-wider text-zinc-600 block mb-1">Ответственные:</span>
      <span className="text-xs text-zinc-400 font-medium">{responsible}</span>
    </div>
  </motion.div>
);
