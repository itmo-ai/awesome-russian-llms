# Российские LLM, бенчмарки и датасеты

Открытый обновляемый каталог российских языковых моделей,
бенчмарков и датасетов.

Репозиторий является расширенным дополнением к исследованию
ITMO Open Source
[«Исследование российского рынка LLM и данных для их обучения»](https://opensource.itmo.ru/llmresearch).

Каталог включает разработки крупных технологических компаний,
научных организаций, университетов и независимых разработчиков.

**Последнее обновление каталога: 16 декабря 2026 года.**

[Как обновить каталог и графики](HOWTOUPDATE.md)

## Общая хронология моделей

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/models-timeline-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/models-timeline.svg">
  <img alt="Релизы основных поколений моделей за последний представленный год, от новых к старым: открытые веса отмечены кругом, закрытые — ромбом." src="assets/models-timeline.svg" width="100%">
</picture>

На основном графике — релизы за последний представленный год, новые сверху. Ниже — вариант за 2025–2026 годы вместе и полная хронология с 2023 года.

**2025–2026 годы вместе**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/models-timeline-2years-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/models-timeline-2years.svg">
  <img alt="Релизы основных поколений моделей за 2025–2026 годы вместе, от новых к старым." src="assets/models-timeline-2years.svg" width="100%">
</picture>

<details>
<summary>Полная хронология моделей — от новых к старым</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/models-timeline-full-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/models-timeline-full.svg">
  <img alt="Полная хронология основных поколений моделей с 2023 года, от новых к старым." src="assets/models-timeline-full.svg" width="100%">
</picture>

</details>


Рейтинги скачиваний отражают статистику выбранных канонических репозиториев Hugging Face, а не общую популярность моделей. На модель или набор выбран один репозиторий; скачивания форматов, квантизаций и зеркал не суммируются. Полнота на графиках — число записей с доступной статистикой относительно всех рассматриваемых записей соответствующей группы в каталоге, включая закрытые модели, анонсы и неподтверждённые соответствия. В рейтингах скачиваний каждая версия учитывается отдельно; ASR исключены. В хронологии показаны основные поколения семейств, в том числе несколько поколений из одной строки каталога: на поколение выбран один представитель.

## Языковые модели, бенчмарки и датасеты российских разработчиков

### Бигтех

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bigtech-downloads-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/bigtech-downloads.svg">
  <img alt="Топ-15 открытых моделей бигтеха из каталога по скачиваниям на Hugging Face за последние 30 дней." src="assets/bigtech-downloads.svg" width="100%">
</picture>


| Компания | Модели | Открытые веса | Дополнительные источники | Примечание |
|---|---|---|---|---|
| Сбер | [GigaChat 3 Ultra Preview (702B)](https://github.com/salute-developers/gigachat3)<br/>[GigaChat 3 Lightning (10B)](https://huggingface.co/ai-sage/GigaChat3-10B-A1.8B)<br/>[GigaChat 3.5 Ultra (432B)](https://huggingface.co/ai-sage/GigaChat3.5-432B-A28B)<br/>[GigaChat 3.5 Reasoning (432B)](https://huggingface.co/ai-sage/GigaChat3.5-432B-A28B-Reasoning)<br/>[GigaChat 3.1 Ultra (702B)](https://huggingface.co/ai-sage/GigaChat3.1-702B-A36B)<br/>[GigaChat 3.1 Lightning (10B)](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B)<br/>[GigaChat 3.1 Audio (10B)](https://huggingface.co/ai-sage/GigaChat3.1-Audio-10B-A1.8B)<br/>[GigaChat 3.5 Omni (432B)](https://huggingface.co/ai-sage/GigaChat3.5-Omni-432B-A28B) | Да | [GigaChat 3 · выпуск](https://habr.com/ru/companies/sberdevices/articles/968904/)<br/>[GigaChat 3.1 · выпуск](https://giga.chat/blog/en/posts/gigachat-3-1) | Семейство универсальных языковых моделей, обученных с нуля. Поддержка рассуждений, программирования и агентных задач. HF-репозиторий Ultra Preview сейчас недоступен (401); ссылка ведёт на публикацию разработчиков. Omni принимает текст, изображения, аудио и видео со звуком и отвечает текстом; контекст 131K, MIT. |
| Сбер | [GigaChat 4 (37B)](https://huggingface.co/ai-sage/GigaChat4-37B-A4B)<br/>[GigaChat 4 (708B)](https://huggingface.co/ai-sage/GigaChat4-708B-A41B) | Да | [Выпуск GigaChat 4 · 26.11.2026](https://giga.chat/blog/posts/gigachat-4)| Две открытые гибридные MoE-модели с контекстом до миллиона токенов, режимами instant и reasoning|
| Сбер | [OrbitLM (1.8B)](https://huggingface.co/ai-forever/OrbitLM-1.8B-Thinking) | Да | [OrbitLM · статья Сбера](https://habr.com/ru/companies/sberbank/articles/1111372/) | Компактная рекуррентная языковая модель на основе архитектуры Ouro, обученная с нуля, с фокусом на русский язык, математические рассуждения и вызов инструментов |
| Сбер | [Viridian-8B Pretrain (4K)](https://huggingface.co/ai-forever/Viridian-1-8B-Pretrain-Preview)<br/>[Viridian-8B Midtrain (4K)](https://huggingface.co/ai-forever/Viridian-1-8B-Midtrain-4K-Preview)<br/>[Viridian-8B Midtrain (64K)](https://huggingface.co/ai-forever/Viridian-1-8B-Midtrain-64K-Preview)<br/>[Viridian-8B Midtrain (256K)](https://huggingface.co/ai-forever/Viridian-1-8B-Midtrain-256K-Preview)<br/>[Viridian-8B Midtrain Flash (256K)](https://huggingface.co/ai-forever/Viridian-1-8B-Midtrain-256K-Flash-Preview)<br/>[Viridian-8B SFT (256K)](https://huggingface.co/ai-forever/Viridian-1-8B-Preview-SFT)<br/>[Viridian-8B SFT Flash (256K)](https://huggingface.co/ai-forever/Viridian-1-8B-Preview-SFT-Flash) | Да | [Viridian 1.0 Preview · коллекция](https://huggingface.co/collections/ai-forever/viridian-10-preview)<br/>[Технический отчёт Сбера](https://habr.com/ru/companies/sberbank/articles/1112484/) | Гибридная русскоязычная модель с 8 млрд активных параметров, обученная с нуля на открытых данных. Опубликованы чекпоинты pretrain, midtrain и SFT с контекстом до 256K токенов. Варианты Flash используют разреженное внимание. Apache-2.0, выпуск 15.12.2026 |
| Сбер | [GFusion-10B-A1.8B](https://huggingface.co/ai-sage/GFusion-10B-A1.8B) | Да | — | Экспериментальная диффузионная языковая модель на основе GigaChat 3 с 10 млрд общих и 1,8 млрд активных параметров |
| Сбер | [GigaEdge-LLM (129.3M / 160.1M с MTP)](https://huggingface.co/ai-sage/GigaEdge-LLM) | Да | [GigaEdge · SDK](https://github.com/salute-developers/giga-edge-sdk) | Русскоязычная модель вызова функций умного дома для локальной работы на CPU. 129.3M параметров базовой модели, 160.1M с четырьмя MTP-головами; контекст 4096; MIT. Опубликованы BF16-веса и GGUF |
| Сбер | [GigaCode Agentic (80B-A3B)](https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=d57581da-41bb-4ae6-b643-ef2fb87f3f8a&regionID=77&type=NEWS) | Нет | [CNews](https://www.cnews.ru/news/line/2026-11-30_v_sberbanke_razrabotana) | Агентная языковая модель для программирования, работы с терминалом и офисными документами, решения задач кибербезопасности и разработки на платформе 1С. Имеет 80 млрд общих и 3 млрд активных параметров |
| Сбер | [FRIDA-Decisions (823M)](https://huggingface.co/ai-forever/FRIDA-Decisions)<br/>[FRIDA-Decisions V2 (1.8B)](https://huggingface.co/ai-forever/FRIDA-Decisions-V2-1.8B)<br/>[FRIDA-Decisions V2 (28B-A2.5B)](https://huggingface.co/ai-forever/FRIDA-Decisions-V2-28B-A2.5B) | Да | [FRIDA · код и релизы](https://github.com/ai-forever/FRIDA)<br/>[FRIDA V2 · статья Сбера](https://habr.com/ru/companies/sberbank/articles/1112312/) | Модели структурированных решений, классификации и ранжирования. V1 — текстовый энкодер 823M; V2 — мультимодальные dense 1.8B и MoE 28B (2.5B активных), работающие с текстом и изображениями. V2 выпущена 28.11.2026 под Apache-2.0 |
| Сбер | [FRIDA-Embeddings (823M)](https://huggingface.co/ai-forever/FRIDA)<br/>[FRIDA-Embeddings V2 (2B)](https://huggingface.co/ai-forever/FRIDA-Embeddings-V2-2B) | Да | [FRIDA · код и релизы](https://github.com/ai-forever/FRIDA) | Семейство эмбеддеров: V1 — для русско-английского текстового поиска; V2 — для текста, кода и изображений. V2 формирует dense-вектор 2048 и токеновые векторы 128 измерений за один проход; Matryoshka и late interaction, контекст по умолчанию 4096. V2: MIT, выпуск 28.11.2026 |
| Сбер | [Pollux-4B-Judge](https://huggingface.co/ai-forever/Pollux-4B-Judge) | Да | — | Генеративная модель-судья на 4 млрд параметров для оценки качества ответов языковых моделей на русском языке |
| Яндекс | [Alice AI Foundation 80B A3B](https://huggingface.co/yandex/AliceAI-Foundation-80B-A3B-Base) | Да | — | Базовая языковая модель с гибридной архитектурой и MoE-слоями, обученная с нуля. 80 млрд общих и 3 млрд активных параметров |
| Яндекс | [Alice AI LLM](https://yandex.ru/company/news/28-10-2025-01) | Нет | [Alice AI LLM · устройство модели](https://habr.com/ru/companies/yandex/articles/974594/) | Закрытая языковая модель ассистента «Алиса», созданная с использованием весов Qwen3-235B |
| Яндекс | [Alice AI T5-35B A0.6B](https://huggingface.co/yandex/AliceAI-T5-35B-A0.6B) | Да | — | Вычислительно эффективная модель, обученная с нуля для формирования быстрых ответов в поиске |
| Яндекс | [Alice AI LLM Flash](https://yandex.ru/company/news/28-05-2026-03) | Нет | — | Быстрая языковая модель, оптимизированная для прикладных бизнес-задач и агентных сценариев |
| Яндекс | [YandexGPT 5.1 Pro](https://yandex.ru/company/news/28-08-2025-01) | Нет | — | Универсальная языковая модель для решения прикладных задач и интеграции в бизнес-процессы через API |
| Яндекс | [YandexGPT 5 Lite (8B)](https://huggingface.co/yandex/YandexGPT-5-Lite-8B-instruct) | Да | [Версия Pretrain (HF)](https://huggingface.co/yandex/YandexGPT-5-Lite-8B-pretrain) | Открытая языковая модель в базовой и инструктивной версиях |
| Яндекс | [Yandex-8B-WMT26](https://huggingface.co/yandex/Yandex-8B-WMT26) | Да | — | Специализированная модель машинного перевода для WMT26 |
| Т-Банк | [T-Lite 1.0](https://huggingface.co/t-tech/T-lite-it-1.0)<br/>[T-Pro 1.0](https://huggingface.co/t-tech/T-pro-it-1.0)<br/>[T-Pro 2.0](https://huggingface.co/t-tech/T-pro-it-2.0)<br/>[T-Lite 2.1](https://huggingface.co/t-tech/T-lite-it-2.1)<br/>[T-Pro 2.1](https://huggingface.co/t-tech/T-pro-it-2.1) | Да | [T-Lite и T-Pro 1.0 · выпуск](https://habr.com/ru/companies/tbank/articles/865582/)<br/>[T-Pro 2.0 · выпуск](https://habr.com/ru/companies/tbank/articles/928956/)<br/>[T-Lite и T-Pro 2.1 · выпуск](https://habr.com/ru/articles/979650/) | Семейство универсальных языковых моделей на основе открытых зарубежных моделей с адаптацией токенизации и улучшением качества работы на русском языке |
| Т-Банк | [T-Search](https://huggingface.co/t-tech/T-Search) | Да | — | Специализированная агентная языковая модель для решения сложных многошаговых поисковых задач на русском и английском языках |
| Т-Технологии | [T-Decision-1 (0.8B)](https://huggingface.co/t-tech/T-Decision-1-0.8B)<br/>[T-Decision-1 (2B)](https://huggingface.co/t-tech/T-Decision-1-2B)<br/>[T-Decision-1 (4B)](https://huggingface.co/t-tech/T-Decision-1-4B)<br/>[T-Decision-1 (9B)](https://huggingface.co/t-tech/T-Decision-1-9B)<br/>[T-Decision-1 (27B)](https://huggingface.co/t-tech/T-Decision-1-27B) | Да | [T-Decision-1 · описание и выпуск](https://huggingface.co/blog/t-tech/t-decision-1)<br/>[Семейство · HF](https://huggingface.co/collections/t-tech/t-decision-1) | Семейство мультимодальных моделей принятия решений на русском и английском языках: выбор варианта, ответы да/нет с вероятностями и оценки по заданной шкале. Версии 0.8B–9B основаны на Qwen3.5, 27B — на Qwen3.8; сохранён визуальный энкодер. Обучение на 10.24 млн примеров принятия решений. Apache-2.0, релиз 01.12.2026 |
| MWS AI | [Cotype Nano (1.5B)](https://huggingface.co/MTSAIR/Cotype-Nano) | Да | — | Компактная языковая модель для генерации и анализа текстов |
| MWS AI | [Cotype VL (32B)](https://mts.ai/tehnologii/mws-ai-vypustila-pervuju-multimodalnuju-model-dlya-raboty-s-izobrazheniyami-i-tekstom/) | Нет | [MWS Vision Bench · код](https://github.com/mts-ai/MWS-Vision-Bench) | Мультимодальная модель для обработки изображений и текста |
| MWS AI | [Cotype Light 3 (9B)](https://mts.ai/tehnologii/mws-ai-vypustila-pervuju-multimodalnuju-model-cotype-dlya-postroeniya-ii-agentov/)<br/>[Cotype Pro 3 (27B)](https://mts.ai/tehnologii/mws-ai-vypustila-ii-model-cotype-pro-3-dlya-resheniya-mnogoshagovyh-agentskih-zadach/) | Нет | — | Семейство мультимодальных языковых моделей третьего поколения для корпоративных ассистентов и агентных систем |
| MWS AI | [Kodify-Nano](https://huggingface.co/MTSAIR/Kodify-Nano) | Да | — | Компактная модель для задач программирования |
| MWS AI | [MultiVerse 7B](https://huggingface.co/MTSAIR/multi_verse_model)<br/>[MultiVerse 70B](https://huggingface.co/MTSAIR/MultiVerse_70B) | Да | — | Семейство языковых моделей с поддержкой русского языка |
| Авито | [A-Vibe](https://huggingface.co/AvitoTech/avibe) | Да | [A-Vibe и A-Vision · статья Авито](https://habr.com/ru/companies/avito/articles/956664/) | Языковая модель для бизнес-процессов Авито на основе Qwen3-8B и токенизатора RuAdapt |
| Авито | [A-Vision](https://huggingface.co/AvitoTech/avision) | Да | [A-Vibe и A-Vision · статья Авито](https://habr.com/ru/companies/avito/articles/956664/) | Мультимодальная модель на основе Qwen2.5-VL-7B-Instruct, адаптированная для обработки изображений и текста |
| Ozon | [OzonGenerator (ранее OzonGPT)](https://seller.ozon.ru/media/news/poluchite-opisanie-tovara-po-knopke-v-kartochke-bez-doplat/) | Нет | [Habr](https://habr.com/ru/posts/910224/) | Генеративная система для создания русскоязычных описаний товаров на маркетплейсе Ozon |
| Норникель | [MetalGPT-1](https://huggingface.co/nn-tech/MetalGPT-1) | Да | — | Русскоязычная модель на основе Qwen 32B, дообученная для задач металлургии и горнодобывающей отрасли |
| VK | [Diona](https://vk.company.ru/ru/press/releases/12155/) | Нет | — | Модель, интегрированная во внутренние продукты экосистемы и ИИ-платформу VK Tech |
| VK | [RuModernBERT-small (35M)](https://huggingface.co/deepvk/RuModernBERT-small)<br/>[RuModernBERT-base (150M)](https://huggingface.co/deepvk/RuModernBERT-base) | Да | — | Русско-английские двунаправленные энкодеры ModernBERT, обученные также на коде; 35M и 150M параметров, контекст 8192, Masked LM. Apache-2.0; генерация диалога не является их назначением |
| Wildberries & Russ (RWB) | [BerryLM-L (120B)](https://mera.a-ai.ru/ru/text/submits/15565)<br/>[BerryLM-XL (358B)](https://mera.a-ai.ru/ru/text/submits/16045)<br/>[BerryLM-v2 (30B)](https://mera.a-ai.ru/ru/text/submits/15842) | Нет | [BerryLM · статья RWB](https://habr.com/ru/companies/rwb/articles/1069148/) | Семейство языковых моделей для электронной коммерции, поиска и сравнения товаров, ассистентов покупателей и инструментов продавцов |
| Wildberries & Russ (RWB) | [BerryLM-OS (18.3B-A3.2B)](https://huggingface.co/rwb-ai/BerryLM-OS) | Да | [BerryLM-OS · сообщение RWB в CNews](https://www.cnews.ru/news/line/2026-12-09_rwb_opublikovala_v_otkrytom) | Русско-английская гибридная MoE-модель: около 18,3 млрд общих и 3,2 млрд активных параметров, контекст 262144 токена. Поддерживает режим рассуждений и вызов инструментов; Apache-2.0. Веса в истории HF — 05.12.2026; сообщение о выпуске — 09.12.2026 |

### Академические организации, независимые разработчики и небольшие компании

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/academic-downloads-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/academic-downloads.svg">
  <img alt="Топ-15 открытых моделей академических организаций и независимых разработчиков из каталога по скачиваниям HF за 30 дней." src="assets/academic-downloads.svg" width="100%">
</picture>



| Компания / Автор | Модели | Дополнительные источники | Примечание |
|---|---|---|---|
| Сибирские нейросети | [meno-lite](https://huggingface.co/bond005/meno-lite-0.1) / [tiny](https://huggingface.co/bond005/meno-tiny-0.1)<br/>Whisper (ASR) | [Сибирские нейросети · разработчик](https://sibnn.ai/) | Специализированные компактные модели для RAG и распознавания речи; Whisper относится к смежным речевым технологиям |
| HUAWEI Noah's Ark Lab | [Gamayun (1.5B)](https://arxiv.org/abs/2512.21580) | — | Компактная мультиязычная модель с фокусом на русский язык и вычислительно эффективное обучение |
| Vikhr models | [Вихрь (Vikhr)](https://huggingface.co/Vikhrmodels/Vikhr-7b-0.1) | [Vikhr · статья разработчиков](https://habr.com/ru/articles/787894/) | Семейство открытых языковых моделей, адаптированных под русский язык с использованием расширенной токенизации, продолженного предобучения и инструктивного дообучения |
| Илья Гусев | [Saiga](https://github.com/ilyagusev/saiga) | [Saiga 7B LoRA · HF](https://huggingface.co/IlyaGusev/saiga_7b_lora) | Семейство открытых языковых моделей, дообученных на русскоязычных данных |
| ZeroAgency / Shkolkovo.online | [Zero-Mistral-24B](https://huggingface.co/ZeroAgency/Zero-Mistral-24B) | — | Русско-английская адаптация Mistral-Small-3.1-24B-Instruct, обучалась на Big Russian Dataset и данных Shkolkovo.online |
| AIRI | [OmniFusion](https://huggingface.co/AIRI-Institute/OmniFusion) | — | Мультимодальная модель на базе Mistral-7B с визуальными энкодерами CLIP-ViT-L и DINO V2 |
| Norbit | [NorbitGPT](https://lanit.ru/press/archive/norbit-predstavil-sobstvennuyu-gpt-model) | — | Корпоративное LLM-решение с развертыванием on-premises, адаптацией под данные заказчика и интеграцией в CRM, HRM и SRM |
| НИВЦ МГУ | [RuAdapt](https://arxiv.org/abs/2412.21140) | [RuAdapt Qwen2.5 32B · HF](https://huggingface.co/msu-rcc-lair/RuadaptQwen2.5-32B-Instruct) | Методология адаптации мультиязычных LLM под русский язык, включающая расширение токенизатора и Learned Embedding Propagation |
| ИСИЭЗ НИУ ВШЭ | [iFORA.LLM](https://www.hse.ru/news/development/1179376719.html) | — | Специализированная языковая модель, адаптированная для анализа научно-технической информации, исследований, технологий и инноваций |
| AIRI / Optimal Cognitive Core | [OCC-RAG (0.6B)](https://huggingface.co/occ-ai/OCC-RAG-0.6B)<br/>[OCC-RAG (1.7B)](https://huggingface.co/occ-ai/OCC-RAG-1.7B)<br/>[OCC-RAG-2B](https://huggingface.co/occ-ai/OCC-RAG-2B) | [OCC-RAG · код и технический отчёт](https://github.com/optimal-cognitive-core/OCC-RAG)<br/>[OCC-RAG · статья AIRI](https://habr.com/ru/companies/airi/articles/1047624/) | Компактные модели ответов по источникам: 0.6B и 1.7B на основе Qwen3, 2B — на основе Qwen3.5-2B-Unloop. Новая версия возвращает JSON с цитированием источников либо UNANSWERABLE; лицензия 2B — Apache-2.0 |
| AIRI / Optimal Cognitive Core | [OCC-4B](https://huggingface.co/occ-ai/OCC-4B) | [OCC · код и технический отчёт](https://github.com/optimal-cognitive-core/OCC) | Агентная модель на основе Qwen3.5-4B с вызовом инструментов и итеративным поиском, режимами instruct и thinking; контекст 262144. Открытые веса выпущены 28.11.2026 под Apache-2.0 |
| AIRI / Optimal Cognitive Core | Qwen3.5-Unloop ([0.8B](https://huggingface.co/occ-ai/Qwen3.5-0.8B-Unloop), [2B](https://huggingface.co/occ-ai/Qwen3.5-2B-Unloop), [4B](https://huggingface.co/occ-ai/Qwen3.5-4B-Unloop), [9B](https://huggingface.co/occ-ai/Qwen3.5-9B-Unloop)) | [Unloop · статья AIRI](https://habr.com/ru/companies/airi/articles/1111066/) | Семейство компактных рассуждающих моделей на основе Qwen3.5, дообученных для уменьшения повторений и зацикливаний в процессе рассуждения |
| Vikhr models | [Borealis-5B-IT](https://huggingface.co/Vikhrmodels/Borealis-5b-it) | — | Мультимодальная аудиоязыковая модель для обработки аудиоданных и текста |

### Бенчмарки и датасеты на русском

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/benchmarks-downloads-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/benchmarks-downloads.svg">
  <img alt="Скачивания канонических HF-репозиториев русскоязычных бенчмарков и датасетов из каталога по скачиваниям HF за 30 дней." src="assets/benchmarks-downloads.svg" width="100%">
</picture>



| Авторы | Бенчмарки | Дополнительные источники | Примечание |
|---|---|---|---|
| РАНХиГС | [SLAVA](https://huggingface.co/datasets/RANEPA-ai/SLAVA-OpenData-2800-v1) | [SLAVA · публикация / код](https://habr.com/ru/articles/866738/) | Культурно-ориентированный бенчмарк, для оценки качества ответов LLM на русскоязычные вопросы<br/>Год выпуска: 2024 |
| Альянс ИИ | [MERA Text](https://huggingface.co/datasets/MERA-evaluation/MERA)<br/>[MERA Text 2.0](https://mera.a-ai.ru/ru/text/leaderboard)<br/>[MERA Code](https://mera.a-ai.ru/ru/code)<br/>[MERA Industrial](https://mera.a-ai.ru/ru/industrial)<br/>[SWE MERA](https://huggingface.co/datasets/MERA-evaluation/SWE-MERA) | [MERA · код и документация](https://github.com/MERA-Evaluation/MERA) | Комплексная система оценки русскоязычных языковых моделей на задачах понимания текста, рассуждения, программирования и решения прикладных задач<br/>Год выпуска: 2023<br/>Последнее обновление: 2026 |
| Альянс в сфере ИИ | [MERA Multi](https://mera.a-ai.ru/ru/multi) | — | Оценка мультимодальных моделей с учетом особенностей русского языка и культурного контекста |
| ВШЭ | [ML2B](https://huggingface.co/datasets/enaix/ml2b) | [ML2B · публикация / код](https://github.com/hse-cs/ml2b) | Многоязычный бенчмарк для задач автоматического машинного обучения<br/>Год выпуска: 2025 |
| MWS | [MWSVisionBench](https://huggingface.co/datasets/MTSAIR/MWS-Vision-Bench) | [MWSVisionBench · публикация / код](https://github.com/mts-ai/MWS-Vision-Bench) | Русскоязычный мультимодальный бенчмарк для QA-задач по отсканированным документам<br/>Год выпуска: 2025<br/>Последнее обновление: 2026 |
| А. Николич | [Shlepa](https://huggingface.co/spaces/Vikhrmodels/small-shlepa-lb)<br/>[Doom](https://github.com/VikhrModels/DOoM) | [Shlepa · описание](https://habr.com/ru/articles/840176/)<br/>[Doom · описание](https://habr.com/ru/articles/906896/) | Русскоязычные бенчмарки оценки языковых моделей; ruArenahard и его лидерборд приведены отдельной объединённой записью ниже |
| VK | [MARKER](https://huggingface.co/datasets/Just-ln-Case/MARKER) | [MARKER · публикация / код](https://habr.com/ru/companies/vk/articles/947892/) | Датасет для оценки VLM на русском языке с учетом культурного контекста (с упором на образование)<br/>Год выпуска: 2025 |
| LLM Arena | [Russian Arena Explorer](https://habr.com/ru/articles/920150/) | — | Русскоязычный датасет запросов к LLM<br/>Год выпуска: 2025 |
| SberDevices, МФТИ,<br/>AIRI, Ecom Tech | [LIBRA](https://huggingface.co/datasets/ai-forever/LIBRA) | [LIBRA · публикация / код](https://github.com/ai-forever/LIBRA) | Бенчмарк для оценки способности языковых моделей работать с длинным контекстом на русском языке<br/>Год выпуска: 2024 |
| Т-Банк | [T-Math](https://huggingface.co/datasets/t-tech/T-math) | — | Русскоязычный датасет-бенчмарк олимпиадных задач для оценки математических способностей<br/>Год выпуска: 2025<br/>Последнее обновление: 2025 |
| RussianNLP | [RussianSuperGLUE](https://huggingface.co/datasets/RussianNLP/russian_super_glue) | — | Первый комплексный бенчмарк NLU для русского<br/>Год выпуска: 2020<br/>Последнее обновление: 2022 |
| RussianNLP | [TAPE](https://huggingface.co/datasets/RussianNLP/tape) | [TAPE · публикация / код](https://arxiv.org/abs/2210.12813) | Бенчмарк few-shot и zero-shot оценки моделей для русского<br/>Год выпуска: 2022 |
| Сбер | [POLLUX](https://huggingface.co/datasets/ai-forever/POLLUX) | [POLLUX · публикация / код](https://arxiv.org/abs/2505.24616) | Open-source бенчмарк для генеративных способностей LLM на русском 35 типов задач<br/>Год выпуска: 2025<br/>Последнее обновление: 2025 |
| Сбер | [RuMedBench](https://arxiv.org/abs/2201.06499) | — | Открытый русскоязычный медицинский benchmark для оценки моделей на задачах понимания медицинского текста<br/>Год выпуска: 2022<br/>Последнее обновление: 2022 |
| П. Лазукова, И. Пионтковская | [RuBIN](https://huggingface.co/datasets/MERA-evaluation/RUBIN) | [RuBIN · публикация / код](https://habr.com/ru/companies/sberbank/articles/1075592/) | Бенчмарк для оценки культурно-специфичных знаний и понимания российского контекста языковыми моделями<br/>Год выпуска: 2026 |
|  | [NEREL](https://github.com/nerel-ds/nerel) | — | Русскоязычный датасет для задач извлечения информации: распознавание вложенных именованных сущностей, извлечение событий<br/>Год выпуска: 2021<br/>Последнее обновление: 2023 |
|  | [NEREL-bench](https://huggingface.co/datasets/bond005/NEREL_bench) | — | Русскоязычный бенчмарк для оценки LLM в задачах построения графа знаний<br/>Год выпуска: 2026 |
| Сбер | [1C Code Bench](https://github.com/1cbench/bench) | [1C Code Bench · статья Сбера](https://habr.com/ru/companies/sberbank/articles/1040114/) | Бенчмарк для оценки способности LLM писать код на 1C<br/>Год выпуска: 2026 |
| Альянс в сфере ИИ | [MERA Reason](https://huggingface.co/spaces/MERA-evaluation/MERA_Reason) | [MERA Reason · публикация](https://habr.com/ru/articles/1062148/) | Публичный лидерборд для оценки способностей языковых моделей к сложным рассуждениям и решению математических задач на русском языке<br/>Год выпуска: 2026 |
| МГУ (А. А. Лимонова, К. А. Студеникина) | [RuSafety](https://github.com/lastya24/RuSafety-russian-llm-safety-benchmark) | — | Русскоязычный бенчмарк для оценки безопасности больших языковых моделей, включающий 1198 запросов по 14 категориям безопасности<br/>Год выпуска: 2026 |
| SberAI | [Razvilka](https://huggingface.co/datasets/artemsnegirev/razvilka) | [Razvilka · публикация / код](https://habr.com/ru/companies/sberbank/articles/1092056/) | Русскоязычный бенчмарк для оценки способности моделей принимать структурированные решения на основе текста и выбирать правильный вариант из заданного набора<br/>Год выпуска: 2026 |
| AI Forever | [WebPageBench](https://github.com/ai-forever/WebPageBench) | — | Бенчмарк для оценки веб-агентов, выполнения действий в пользовательских интерфейсах и проверки результатов взаимодействия с веб-страницами<br/>Год выпуска: 2026 |
| LLM Arena | [LLM Arena](https://llmarena.ru/) | — | Краудсорсинговая платформа оценки языковых моделей на основе попарного сравнения ответов пользователями на русском языке |
| Vikhr models / А. Николич | [ruArenahard / Russian LLM Leaderboard](https://huggingface.co/spaces/Vikhrmodels/arenahardlb) | [ruArenahard · описание](https://habr.com/ru/articles/840176/) | Бенчмарк на фиксированном наборе 500 русскоязычных запросов и его публичный лидерборд. Russian LLM Leaderboard — название того же HF Space; повторное упоминание объединено |
| Евгений Шилов | [RuBench](https://huggingface.co/datasets/eugeneshilow/rubench) | [RuBench · код](https://github.com/eugeneshilow/rubench)<br/>[RuBench · статья](https://arxiv.org/abs/2607.06411) | Бенчмарк агентного программирования на уровне репозиториев с русскоязычными постановками задач<br/>Год выпуска: 2026 |
| Яндекс | [BrowseComp-RU](https://huggingface.co/datasets/yandex/BrowseComp-RU) | [Статья Яндекса](https://habr.com/ru/companies/yandex/articles/1119812/) | Русскоязычный бенчмарк для оценки поисковых агентов на многошаговых задачах веб-поиска. Из 321 вопроса 202 связаны с российским контекстом.<br/>Год выпуска: 2026 |
