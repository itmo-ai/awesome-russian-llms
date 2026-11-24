# Российские LLM, бенчмарки и датасеты

Открытый обновляемый каталог российских языковых моделей,
бенчмарков и датасетов.

Репозиторий является расширенным дополнением к исследованию
ITMO Open Source
[«Исследование российского рынка LLM и данных для их обучения»](https://opensource.itmo.ru/llmresearch).

Каталог включает разработки крупных технологических компаний,
научных организаций, университетов и независимых разработчиков.



**Последнее обновление каталога: ноябрь 2026 года.**

## Языковые модели, бенчмарки и датасеты российских разработчиков

### Бигтех

| Компания | Модели | Открытые веса | Ссылка | Примечание |
|---|---|---|---|---|
| Сбер | GigaChat 3 Ultra Preview (702B)<br/>GigaChat 3 Lightning (10B)<br/>GigaChat 3.5 Ultra (432B)<br/>GigaChat 3.5 Reasoning (432B) | Да | https://huggingface.co/collections/ai-sage/gigachat3<br/>https://huggingface.co/ai-sage/GigaChat3.5-432B-A28B<br/>https://huggingface.co/ai-sage/GigaChat3.5-432B-A28B-Reasoning<br/>https://habr.com/ru/companies/sberdevices/articles/968904/ | Семейство универсальных языковых моделей, обученных с нуля. Поддержка рассуждений, программирования и агентных задач |
| Сбер | GigaChat 4 (708B) | Нет | [AI Journey 2026](https://aij.ru/)<br/>[Блог GigaChat](https://giga.chat/blog/en) | Новое поколение фундаментальных языковых моделей Сбера с фокусом на рассуждения, программирование и агентные задачи. Презентация ожидается на AI Journey 2026 (26–28 ноября) |
| Сбер | OrbitLM (1.8B) | Да | https://huggingface.co/ai-forever/OrbitLM-1.8B-Thinking<br/>https://habr.com/ru/companies/sberbank/articles/1111372/ | Компактная рекуррентная языковая модель на основе архитектуры Ouro, обученная с нуля, с фокусом на русский язык, математические рассуждения и вызов инструментов |
| Сбер | GFusion-10B-A1.8B | Да | https://huggingface.co/ai-sage/GFusion-10B-A1.8B | Экспериментальная диффузионная языковая модель на основе GigaChat 3 с 10 млрд общих и 1,8 млрд активных параметров |
| Сбер | FRIDA-Decisions (823M) | Да | https://github.com/ai-forever/FRIDA-Decisions<br/>https://huggingface.co/ai-forever/FRIDA-Decisions | Компактная модель-энкодер для принятия структурированных решений, классификации и ранжирования текстов |
| Сбер | Pollux-4B-Judge | Да | https://huggingface.co/ai-forever/Pollux-4B-Judge | Генеративная модель-судья на 4 млрд параметров для оценки качества ответов языковых моделей на русском языке |
| Яндекс | Alice AI Foundation 80B A3B | Да | https://huggingface.co/yandex/AliceAI-Foundation-80B-A3B-Base | Базовая языковая модель с гибридной архитектурой и MoE-слоями, обученная с нуля. 80 млрд общих и 3 млрд активных параметров |
| Яндекс | Alice AI LLM | Нет | https://habr.com/ru/companies/yandex/articles/974594/ | Закрытая языковая модель ассистента «Алиса», созданная с использованием весов Qwen3-235B |
| Яндекс | Alice AI T5-35B A0.6B | Да | https://huggingface.co/yandex/AliceAI-T5-35B-A0.6B | Вычислительно эффективная модель, обученная с нуля для формирования быстрых ответов в поиске |
| Яндекс | Alice AI LLM Flash | Нет | https://yandex.ru/company/news/28-05-2026-03 | Быстрая языковая модель, оптимизированная для прикладных бизнес-задач и агентных сценариев |
| Яндекс | YandexGPT 5.1 Pro | Нет | https://ya.ru/ai/gpt | Универсальная языковая модель для решения прикладных задач и интеграции в бизнес-процессы через API |
| Яндекс | YandexGPT 5 Lite (8B) | Да | https://huggingface.co/yandex/YandexGPT-5-Lite-8B-instruct<br/>https://huggingface.co/yandex/YandexGPT-5-Lite-8B-pretrain | Открытая языковая модель в базовой и инструктивной версиях |
| Яндекс | Yandex-8B-WMT26 | Да | https://huggingface.co/yandex/Yandex-8B-WMT26 | Специализированная модель машинного перевода для WMT26 |
| Т-Банк | T-Lite 1.0<br/>T-Pro 1.0<br/>T-Pro 2.0<br/>T-Lite 2.1<br/>T-Pro 2.1 | Да | https://huggingface.co/t-tech<br/>https://habr.com/ru/companies/tbank/articles/865582/<br/>https://habr.com/ru/companies/tbank/articles/928956/ | Семейство универсальных языковых моделей на основе открытых зарубежных моделей с адаптацией токенизации и улучшением качества работы на русском языке |
| Т-Банк | T-Search | Да | https://huggingface.co/t-tech/T-Search | Специализированная агентная языковая модель для решения сложных многошаговых поисковых задач на русском и английском языках |
| MWS AI | Cotype Nano (1.5B) | Да | https://huggingface.co/MTSAIR/Cotype-Nano | Компактная языковая модель для генерации и анализа текстов |
| MWS AI | Cotype VL (32B) | Нет | https://mts.ai/product/generative-ai-solutions/<br/>https://github.com/mts-ai/MWS-Vision-Bench | Мультимодальная модель для обработки изображений и текста |
| MWS AI | Cotype Light 3 (9B)<br/>Cotype Pro 3 (27B) | Нет | https://mts.ai/product/generative-ai-solutions/ | Семейство мультимодальных языковых моделей третьего поколения для корпоративных ассистентов и агентных систем |
| MWS AI | Kodify-Nano | Да | https://huggingface.co/MTSAIR/Kodify-Nano | Компактная модель для задач программирования |
| MWS AI | MultiVerse 7B<br/>MultiVerse 70B | Да | https://huggingface.co/MTSAIR/multi_verse_model<br/>https://huggingface.co/MTSAIR/MultiVerse_70B | Семейство языковых моделей с поддержкой русского языка |
| Авито | A-Vibe | Да | https://huggingface.co/AvitoTech/avibe<br/>https://habr.com/ru/companies/avito/articles/956664/ | Языковая модель для бизнес-процессов Авито на основе Qwen3-8B и токенизатора RuAdapt |
| Авито | A-Vision | Да | https://huggingface.co/AvitoTech/avision<br/>https://habr.com/ru/companies/avito/articles/956664/ | Мультимодальная модель на основе Qwen2.5-VL-7B-Instruct, адаптированная для обработки изображений и текста |
| Ozon | OzonGenerator (ранее OzonGPT) | Нет | https://seller.ozon.ru/media/news/detaliziruem-otgruzku-kureru-i-drugie-izmeneniya-v-dogovore/ | Генеративная система для создания русскоязычных описаний товаров на маркетплейсе Ozon |
| Норникель | MetalGPT-1 | Да | https://huggingface.co/nn-tech/MetalGPT-1 | Русскоязычная модель на основе Qwen 32B, дообученная для задач металлургии и горнодобывающей отрасли |
| VK | Diona | Нет | https://www.kommersant.ru/doc/8180892 | Модель, интегрированная во внутренние продукты экосистемы и ИИ-платформу VK Tech |
| Wildberries & Russ (RWB) | BerryLM-L (120B)<br/>BerryLM-XL (358B)<br/>BerryLM-v2 (30B) | Нет | https://mera.a-ai.ru/ru/text/submits/15565<br/>https://mera.a-ai.ru/ru/text/submits/16045<br/>https://mera.a-ai.ru/ru/text/leaderboard/1.0 | Семейство языковых моделей для электронной коммерции, поиска и сравнения товаров, ассистентов покупателей и инструментов продавцов |

### Академические организации, независимые разработчики и небольшие компании

| Компания / Автор | Модели | Ссылка | Примечание |
|---|---|---|---|
| Сибирские нейросети | meno-lite / tiny<br/>Whisper (ASR) | https://sibnn.ai/ | Специализированные компактные модели для RAG и распознавания речи; Whisper относится к смежным речевым технологиям |
| HUAWEI Noah's Ark Lab | Gamayun (1.5B) | https://arxiv.org/abs/2512.21580 | Компактная мультиязычная модель с фокусом на русский язык и вычислительно эффективное обучение |
| Vikhr models | Вихрь (Vikhr) | https://huggingface.co/Vikhrmodels<br/>https://habr.com/ru/articles/787894/ | Семейство открытых языковых моделей, адаптированных под русский язык с использованием расширенной токенизации, продолженного предобучения и инструктивного дообучения |
| Илья Гусев | Saiga | https://huggingface.co/IlyaGusev/saiga_7b_lora<br/>https://www.it-world.ru/tech/qlrkumruh28k0o4kkkwg4cws0osw0cw.html | Универсальная модель дообученная на русском языке - одна из первых в своём роде |
| ZeroAgency / Shkolkovo.online | Zero-Mistral-24B | https://huggingface.co/ZeroAgency/Zero-Mistral-24B | Русско-английская адаптация Mistral-Small-3.1-24B-Instruct, обучалась на Big Russian Dataset и данных Shkolkovo.online |
| AIRI | OmniFusion | https://huggingface.co/AIRI-Institute/OmniFusion | Мультимодальная модель на базе Mistral-7B с визуальными энкодерами CLIP-ViT-L и DINO V2 |
| Norbit | NorbitGPT | https://lanit.ru/press/archive/norbit-predstavil-sobstvennuyu-gpt-model | Корпоративное LLM-решение с развертыванием on-premises, адаптацией под данные заказчика и интеграцией в CRM, HRM и SRM |
| НИВЦ МГУ | RuAdapt | https://ict.moscow/card/ruadapt/<br/>https://arxiv.org/abs/2412.21140 | Методология адаптации мультиязычных LLM под русский язык, включающая расширение токенизатора и Learned Embedding Propagation |
| ИСИЭЗ НИУ ВШЭ | iFORA.LLM | https://www.hse.ru/news/development/1179376719.html | Специализированная языковая модель, адаптированная для анализа научно-технической информации, исследований, технологий и инноваций |
| AIRI / Optimal Cognitive Core | OCC-RAG (0.6B, 1.7B) | https://huggingface.co/collections/occ-ai/occ-rag<br/>https://habr.com/ru/companies/airi/articles/1047624/ | Семейство компактных языковых моделей для RAG-систем, ориентированных на генерацию ответов на основе предоставленных источников |
| AIRI / Optimal Cognitive Core | Qwen3.5-Unloop (0.8B, 2B, 4B, 9B) | https://huggingface.co/occ-ai<br/>https://habr.com/ru/companies/airi/articles/1111066/ | Семейство компактных рассуждающих моделей на основе Qwen3.5, дообученных для уменьшения повторений и зацикливаний в процессе рассуждения |
| Vikhr models | Borealis-5B-IT | https://huggingface.co/Vikhrmodels | Мультимодальная аудиоязыковая модель для обработки аудиоданных и текста |


### Бенчмарки и датасеты на русском

| Авторы | Бенчмарки | Ссылка | Примечание |
|---|---|---|---|
| РАНХиГС | SLAVA | https://habr.com/ru/articles/866738/<br/>https://huggingface.co/datasets/RANEPA-ai/SLAVA-OpenData-2800-v1 | Культурно-ориентированный бенчмарк, для оценки качества ответов LLM на русскоязычные вопросы<br/>Год выпуска: 2024 |
| Альянс ИИ | MERA Text<br/>MERA Text 2.0<br/>MERA Code<br/>MERA Industrial<br/>SWE MERA | https://mera.a-ai.ru/<br/>https://github.com/MERA-Evaluation/MERA | Комплексная система оценки русскоязычных языковых моделей на задачах понимания текста, рассуждения, программирования и решения прикладных задач<br/>Год выпуска: 2023<br/>Последнее обновление: 2026 |
| Альянс в сфере ИИ | MERA Multi | https://mera.a-ai.ru/ru/multi | Оценка мультимодальных моделей с учетом особенностей русского языка и культурного контекста |
| ВШЭ | ML2B | https://github.com/hse-cs/ml2b | Многоязычный бенчмарк для задач автоматического машинного обучения<br/>Год выпуска: 2025 |
| MWS | MWSVisionBench | https://github.com/mts-ai/MWS-Vision-Bench | Русскоязычный мультимодальный бенчмарк для QA-задач по отсканированным документам<br/>Год выпуска: 2025<br/>Последнее обновление: 2026 |
| А. Николич | Shlepa<br/>ruArenahard<br/>Doom | https://habr.com/ru/articles/906896/<br/>https://habr.com/ru/articles/840176/ | Набор русскоязычных бенчмарков различного размера и направленности |
| VK | MARKER | https://habr.com/ru/companies/vk/articles/947892/ | Датасет для оценки VLM на русском языке с учетом культурного контекста (с упором на образование)<br/>Год выпуска: 2025 |
| LLM Arena | Russian Arena Explorer | https://habr.com/ru/articles/920150/ | Русскоязычный датасет запросов к LLM<br/>Год выпуска: 2025 |
| SberDevices,<br/>МФТИ,AIRI<br/>EcomTech | LIBRA | https://habr.com/ru/companies/sberdevices/articles/834638/ | Бенчмарк для оценки моделей на длинном контексте для русского языка<br/>Год выпуска: 2024 |
| Т-Банк | T-Math | https://huggingface.co/datasets/t-tech/T-math | Русскоязычный датасет-бенчмарк олимпиадных задач для оценки математических способностей<br/>Год выпуска: 2025<br/>Последнее обновление: 2025 |
| RussianNLP | RussianSuperGLUE | https://huggingface.co/datasets/RussianNLP/russian_super_glue | Первый комплексный бенчмарк NLU для русского<br/>Год выпуска: 2020<br/>Последнее обновление: 2022 |
| RussianNLP | TAPE | https://arxiv.org/abs/2210.12813 | Бенчмарк few-shot и zero-shot оценки моделей для русского<br/>Год выпуска: 2022 |
| Сбер | POLLUX | https://arxiv.org/abs/2505.24616 | Open-source бенчмарк для генеративных способностей LLM на русском 35 типов задач<br/>Год выпуска: 2025<br/>Последнее обновление: 2025 |
| Сбер | RuMedBench | https://arxiv.org/abs/2201.06499 | Открытый русскоязычный медицинский benchmark для оценки моделей на задачах понимания медицинского текста<br/>Год выпуска: 2022<br/>Последнее обновление: 2022 |
| П. Лазукова, И. Пионтковская | RuBIN | https://aclanthology.org/2026.lrec-1.326/ | Бенчмарк для оценки культурно-специфичных знаний и понимания российского контекста языковыми моделями<br/>Год выпуска: 2026 |
|  | NEREL | https://github.com/nerel-ds/nerel | Русскоязычный датасет для задач извлечения информации: распознавание вложенных именованных сущностей, извлечение событий<br/>Год выпуска: 2021<br/>Последнее обновление: 2023 |
|  | NEREL-bench | https://huggingface.co/datasets/bond005/NEREL_bench | Русскоязычный бенчмарк для оценки LLM в задачах построения графа знаний<br/>Год выпуска: 2026 |
| Сбер | 1C Code Bench | https://habr.com/ru/companies/sberbank/articles/1040114/<br/>https://github.com/1cbench/bench | бенчмарк для оценки способности LLM писать код на 1C<br/>Год выпуска: 2026 |
| Альянс в сфере ИИ | MERA Reason | https://huggingface.co/spaces/MERA-evaluation/MERA_Reason<br/>https://habr.com/ru/articles/1062148/ | Публичный лидерборд для оценки способностей языковых моделей к сложным рассуждениям и решению математических задач на русском языке<br/>Год выпуска: 2026 |
| МГУ (А. А. Лимонова, К. А. Студеникина) | RuSafety | https://github.com/lastya24/RuSafety-russian-llm-safety-benchmark<br/>https://dialogue-conf.org/digest/digest2026/ | Русскоязычный бенчмарк для оценки безопасности больших языковых моделей, включающий 1198 запросов по 14 категориям безопасности<br/>Год выпуска: 2026 |
| SberAI | Razvilka | https://huggingface.co/datasets/artemsnegirev/razvilka<br/>https://habr.com/ru/companies/sberbank/articles/1092056/ | Русскоязычный бенчмарк для оценки способности моделей принимать структурированные решения на основе текста и выбирать правильный вариант из заданного набора<br/>Год выпуска: 2026 |
| AI Forever | WebPageBench | https://github.com/ai-forever/WebPageBench | Бенчмарк для оценки веб-агентов, выполнения действий в пользовательских интерфейсах и проверки результатов взаимодействия с веб-страницами<br/>Год выпуска: 2026 |
| LLM Arena | LLM Arena | https://llmarena.ru/ | Краудсорсинговая платформа оценки языковых моделей на основе попарного сравнения ответов пользователями на русском языке |
| Vikhr models | Russian LLM Leaderboard | https://huggingface.co/spaces/Vikhrmodels/arenahardlb | Публичный рейтинг языковых моделей по результатам оценки качества работы на русском языке |
| Евгений Шилов | RuBench | https://github.com/eugeneshilow/rubench<br/>https://arxiv.org/abs/2607.06411 | Бенчмарк агентного программирования на уровне репозиториев с русскоязычными постановками задач<br/>Год выпуска: 2026 |

## График скачиваний моделей
![График скачиваний моделей](assets/model_downloading_scatter.png)

## График скачиваний моделей и бенчмарков
![График скачиваний моделей и бенчмарков](assets/fig1_open_models_benchmarks.png)

## График выхода закрытых моделей
![График выхода закрытых моделей](assets/fig2_closed_models_timeline.png)

## График выхода закрытых и открытых моделей
![График выхода закрытых и открытых моделей](assets/fig3_open_closed_models_timeline.png)

## Источники данных

1. GigaChat 10B — https://huggingface.co/ai-sage/GigaChat3-10B-A1.8B
2. GigaChat 702B — https://huggingface.co/ai-sage/GigaChat3-702B-A36B-preview
3. T-Lite 1.0 — https://huggingface.co/t-tech/T-lite-it-1.0
4. T-Pro 1.0 — https://huggingface.co/t-tech/T-pro-it-1.0
5. T-Pro 2.0 — https://huggingface.co/t-tech/T-pro-it-2.0
6. Cotype Nano — https://huggingface.co/MTSAIR/Cotype-Nano
7. A-vibe — https://huggingface.co/AvitoTech/avibe
8. MetalGPT-1 — https://huggingface.co/nn-tech/MetalGPT-1
9. Meno Tiny — https://huggingface.co/bond005/meno-tiny-0.1
10. Vikhr 7B — https://huggingface.co/Vikhrmodels/Vikhr-7B-instruct_0.4
11. Zero-Mistral 24B — https://huggingface.co/ZeroAgency/Zero-Mistral-24B