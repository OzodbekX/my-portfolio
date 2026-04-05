const ru = {
  metadata: {
    title: "Ozodbek Xayrullayev | Портфолио",
    description:
      "Элегантное портфолио Озодбека Хайруллаева с акцентом на веб-продукты, cloud-платформы и product-driven frontend.",
  },
  brand: {
    name: "Ozodbek Xayrullayev",
    role: "Frontend Developer",
  },
  nav: {
    about: "Обо мне",
    projects: "Проекты",
    strengths: "Сильные стороны",
    contact: "Контакты",
  },
  hero: {
    eyebrow: "Портфолио",
    title:
      "Создаю понятные цифровые продукты с элегантным интерфейсом и практичной инженерией.",
    description:
      "Frontend-разработчик с опытом в телеком-продуктах, cloud-платформах, бизнес-инструментах и ML-демо. Мне важны структура, визуальная точность и полезный результат для продукта.",
    primaryAction: "Смотреть проекты",
    secondaryAction: "Связаться",
  },
  stats: [
    {
      value: "12+",
      label: "публичных продуктовых ссылок в резюме",
    },
    {
      value: "3",
      label: "рабочих языка",
    },
    {
      value: "9+",
      label: "единый product-подход в дизайне и коде",
    },
  ],
  about: {
    title: "Обо мне",
    lead: "Я создаю пользовательские интерфейсы, которые должны быть надежными, читаемыми и быстрыми.",
    description:
      "Ссылки в резюме показывают опыт в телекоме, cloud-направлении, сервисных маркетплейсах, enterprise-системах и ML-экспериментах. Это профиль разработчика, которому комфортно и с презентацией продукта, и с деталями реализации.",
  },
  strengths: {
    title: "Ключевые сильные стороны",
    items: [
      "Аккуратная frontend-реализация с вниманием к UI-деталям",
      "Продуктовые страницы и панели для реальных бизнес-сценариев",
      "Работа в разных доменах: telecom, cloud, сервисы и ML-демо",
      "Умение ясно показывать техническую работу пользователям и команде",
    ],
  },
  projects: {
    title: "Избранные работы",
    description: "Проекты и ссылки, которые видны в PDF-резюме.",
    items: [
      {
        name: "Turon Telecom",
        summary:
          "Сайт в телеком-домене, построенный вокруг ясной коммуникации услуг и ощущения надежности.",
        href: "https://turontelecom.uz/ru",
        type: "Live site",
      },
      {
        name: "TCloud",
        summary:
          "Сайт cloud-платформы с enterprise-позиционированием и техническим product narrative.",
        href: "https://tcloud.uz/en",
        type: "Live site",
      },
      {
        name: "Uygawifi",
        summary:
          "Потребительский интернет-продукт с простой и понятной конверсией.",
        href: "https://uygawifi.uz/",
        type: "Live site",
      },
      {
        name: "Usta365",
        summary:
          "Продукт в стиле сервисного маркетплейса с практичными пользовательскими сценариями.",
        href: "https://usta365.uz/",
        type: "Live site",
      },
      {
        name: "Coffee House",
        summary:
          "Frontend showcase-проект, демонстрирующий визуальную подачу и стилизацию интерфейса.",
        href: "https://github.com/OzodbekX/Coffee-House/blob/gh-pages/README.md",
        type: "GitHub project",
      },
      {
        name: "Germes",
        summary:
          "Входная точка enterprise-системы, указывающая на опыт с внутренними или бизнес-ориентированными платформами.",
        href: "https://germes.uz/login/login.aspx?ReturnUrl=%2Fdefault.aspx",
        type: "Business platform",
      },
      {
        name: "Uzbek Foods Classifier",
        summary:
          "ML-демо на Hugging Face, показывающее интерес к экспериментам за пределами стандартного web UI.",
        href: "https://huggingface.co/spaces/ozodnx/supervised_learning_uzbek_foods",
        type: "ML demo",
      },
      {
        name: "EffNetB2 Uzbek Foods",
        summary:
          "Второй ML-прототип, сфокусированный на workflow классификации изображений и подаче модели.",
        href: "https://huggingface.co/spaces/ozodnx/effnetb2__uzb_foods",
        type: "ML demo",
      },
    ],
  },
  recognition: {
    title: "Развитие и рост",
    description:
      "В резюме также есть ссылка на сертификат и публичные профессиональные профили.",
    items: [
      "В резюме указан сертификат EPAM",
      "Активный GitHub-профиль с публичным кодом и демо",
      "LinkedIn-профиль для профессионального контекста и networking",
    ],
  },
  contact: {
    title: "Контакты",
    description:
      "Открыт к frontend-задачам по продуктам, аккуратным landing page и веб-приложениям с сильным визуальным слоем.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
} as const;

export default ru;
