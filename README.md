# llm-research-2026

## Полная таблица LLM и бенчмарков, созданных Отечественными разработчиками
### Бигтех

| Компания    | Модели                                                                             | Открытые веса | Ссылка | Примечание                                                                                                                                                   
|-------------|------------------------------------------------------------------------------------|---------------|--|--------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SberDevices | GigaChat 3<br/>Ultra(702B) и <br/>Lighting(10B)                                    | Да            | https://habr.com/ru/companies/sberdevices/articles/968904/| Семейство универсальных моделей различного размера (обучаются с нуля)                                                                                        |
| Yandex      | Alice AI LLM                                                                       | Нет           | https://habr.com/ru/companies/yandex/articles/974594/| Закрытая модель с упором на использование в ассистенте "Алиса" (Обучена с использование весов Qwen3-235B)                                                    |
| Т-БАНК      | T-Lite,<br/> T-Pro<br/>T-Pro(2.0)                                                  | Да            |https://habr.com/ru/companies/tbank/articles/865582/<br/>https://habr.com/ru/companies/tbank/articles/928956/<br/>https://huggingface.co/t-tech/| Семейство универсальных компактных моделей (Обучены на основе Qwen3 с улучшением русскоязычной токенизации)                                                  |
| MWS AI      | Cotypo Nano <br/>Cotype VL| Да            |https://habr.com/ru/companies/mts_ai/articles/861398/| Семейство вычислительно эффективны моделей для создания ассистентов пользователя                                                                             |
| Авито       | A-vibe                                                                             | Да            |https://habr.com/ru/companies/avito/articles/956664/| Модель для использвоания в бизнес-процессах Авито (Созданна на основе Qwen3-8B и токенизатора ruadapt)                                                       |
| OZON        | OzonGPT                                                                            | Нет           |https://secrets.tbank.ru/novosti/novaya-neyroset-ot-ozon| Специализорованная модель для генерации русскоязычных описаний товаров                                                                                       |
| Норникель   | MetalGPT-1                                                                         | Да            |https://huggingface.co/nn-tech/MetalGPT-1| Русскоязычная модель на основе Qwen32B дообученная для задач металлургии и горнодобывающей отрасли                                                           |
| VK          | Diona                                                                              | Нет           |https://www.kommersant.ru/doc/8180892| Собственная модель встроенная во внутренние продукты экосистеы и часть ИИ-платформы VK-Tech                                                                  |
| Wildberries & Russ | BerryLM-L                                                                          | нет           |https://mera.a-ai.ru/ru/text/submits/15565| BerryLM-L — закрытая большая языковая модель компании. Модель имеет размер 120B параметров,относится к типу SFT/MoE |



### Академии, независивые раработчики, небольшие компании

| Компаня/Автор                 | Модели                     | Ссылка | Примечание                                                                           
|-------------------------------|----------------------------|-|--------------------------------------------------------------------------------------|
| Сибирские нейросети           | meno-lite/tiny<br/>whisper | https://sibnn.ai/ | Специализированные мини-модели для конкретных задач - RAG, распознавание речи и т.п. |
| HUAWEI Noah's Ark             | Gamayun                    | https://arxiv.org/abs/2512.21580 | Универсальная вычислительная легкая модель с упором на русский язык                  |
| Vikhr models                  | Вихрь                      | https://habr.com/ru/articles/787894/ | Доработанная версия "Сайги" нацеленная на русскоязычые текста                        |
| Илья Гусев                    | Saiga                      | https://huggingface.co/IlyaGusev/saiga_7b_lora<br/>https://www.it-world.ru/tech/qlrkumruh28k0o4kkkwg4cws0osw0cw.html | Универсальная модель дообученая на русском языке - она из первых в своём роде        |
| ZeroAgency / Shkolkovo.online | Zero-Mistral-24B           |https://huggingface.co/ZeroAgency/Zero-Mistral-24B|Русско-английская адаптация Mistral-Small-3.1-24B-Instruct, обучалась на Big Russian Dataset и данных Shkolkovo.online|
| AIRI| OmniFusion                           |https://huggingface.co/AIRI-Institute/OmniFusion|Мультимодальная модель на базе Mistral-7B с визуальными энкодерами CLIP-ViT-L и DINO V2|
| Norbit | NorbitGPT                                                                           |https://lanit.ru/press/archive/norbit-predstavil-sobstvennuyu-gpt-model| on-promise LLM модель, поставляется как B2B решение с дообучением под данные и задачи клиента, и внедрение в IT структуру компании,(применяется в CRM, HRM, SRM проектах)|
### Бенчмарки и датасеты на русском

| Авторы                                 | Бенчмарки                                       | Ссылка                                                                                                   | Примечание                                                                                                                                                                                              
|----------------------------------------|-------------------------------------------------|----------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| РАНГХИГС                               | SLAVA                                           | https://habr.com/ru/articles/866738/<br/>https://huggingface.co/datasets/RANEPA-ai/SLAVA-OpenData-2800-v1 | Культурно-ориентированный бенчмарк, для оценки качества ответов LLM на русскоязычные вопросы<br/>date release: 2024<br/>last update: -                                                                  |
| Альянс ИИ                              | MERA/MERA CODE<br/>MERA industrial<br/>SWE MERA | https://mera.a-ai.ru/<br/>https://habr.com/ru/companies/sberdevices/articles/844982/                     | Бенчмарк для современных текстовых русскоязычных моделей<br/>date release: 2025<br/>lase update: -                                                                                                      |
|                                        | MERA Multi                                      | https://mera.a-ai.ru/ru/multi                                                                            | Оценка мультимодальных моделей с учетом культурных особенностей русского языка не только в тексте, но и в визуальных образах, интонациях, разговорной речи<br/>date release: 2025<br/>last update: 2026 |
| ВШЭ                                    | ML2B                                            | https://github.com/enaix/ml2b                                                                            | Мульти-язычный бенчмарк для задач автоматического машинного обучения<br/>date release: 2025<br/>last update: -                                                                                          |
| MWS                                    | MWSVisionBench                                  | https://github.com/mts-ai/MWS-Vision-Bench                                                               | Русскоязычный мульти-моальный бенчмарк для QA-задач по отсканированным документам<br/>date release: 2025<br/>last update: 2026                                                                          |
| А. Николич                             | Shlepa<br/>ruArenahard<br/>Doom                 | https://habr.com/ru/articles/906896/<br/>https://habr.com/ru/articles/840176/                            | Набор русскоязычных бенчмарков различного размера и направленности                                                                                                                                      |
| VK                                     | MARKER                                          | https://habr.com/ru/companies/vk/articles/947892/                                                        | Датасет для оценки VLM на русском языке с учетом культурного контекста (с упором на образование)<br/>date release: 2025<br/>last update: -                                                              |
| LLM Arena                              | Russian Arena Explorer                          | https://habr.com/ru/articles/920150/                                                                     | Русскоязычный датасет запросов к LLM<br/>date release: 2025<br/>last update: -                                                                                                                          |
| SbeDevices,<br/>МФТИ,AIRI<br/>EcomTech | LIBRA                                           | https://habr.com/ru/companies/sberdevices/articles/834638/                                               | Бенчмарк для оценки моделей на длинном контексте для руссого языка<br/>date release: 2024<br/>last update: -                                                                                            |
| Т-БАНК                                 | T-Math                                          | https://huggingface.co/datasets/t-tech/T-math                                                            | Крупнейший русскоязычный датасет-бенчмарк олимпиадных задач для оценки математических способностей<br/>date release: 2025<br/>last update: 2025                                                         |
| RussianNLP                             | Russian SuperGLUE                               |https://huggingface.co/datasets/RussianNLP/russian_super_glue                                                                                                          | Первый комплексный бенчмарк NLU для русского<br/>date release: 2020<br/>last update: 2022                                                                                                               |
| RussianNLP                             | TAPE                                            |https://arxiv.org/abs/2210.12813| Бенчмарк few-shot и zero-shot оценки моделей для русского<br/>date release: 2022<br/>last update: -                                                                                                     |
| SBER                                   | POLLUX                                          |https://arxiv.org/abs/2505.24616| Open-source бенчмарк для генеративных способностей LLM на русском 35 типов задач<br/>date release: 2025<br/>last update: 2025                                                                           |
| SBER                                   | RuMedBench                                      |https://arxiv.org/abs/2201.06499| Открытый русскоязычный медицинский benchmark для оценки моделей на задачах понимания медицинского текста<br/>date release: 2022<br/>last update: 2022                                                   |
|                                        | RuBIN                                           |https://lrec2026.info/list-of-accepted-papers/| Бенчмарк для оценки культурно-специфичных знаний и понимания русского контекста у LLM<br/>date release: 2026<br/>last update: -                                                                         |
|                                        | NEREL                                           |https://github.com/nerel-ds/nerel| Русскоязычный датасет для задач извлечения информации: распознавание вложенных именованныз сущностей, извлечение событий<br/>date release: 2021<br/>last update: 2023                                   |
|                                        | NEREL-bench                                     |https://huggingface.co/datasets/bond005/NEREL_bench| Русскоязычный бенчмарк для оценки LLM в задачах построения графа знаний<br/>date release: 2026<br/>last update: -                                                                                       |
| SBER                                   |1C Code Bench|https://habr.com/ru/companies/sberbank/articles/1040114/<br/>https://github.com/1cbench/bench| бенчмарк для оценки способности LLM писать код на 1C<br/>date release: 2026<br/>last update: -                                                                                                          |
## График скачиваний моделей
![График скачиваний моделей](assets/model_downloading_scatter.png)

## График скачиваний моделей и бенчмарков
![График скачиваний моделей и бенчмарков](assets/fig1_open_models_benchmarks.png)

## График выхода закрытых моделей
![График выхода закрытых моделей](assets/fig2_closed_models_timeline.png)

## График выхода закрытых и открытых моделей
![График выхода закрытых и открытых моделей](assets/fig3_open_closed_models_timeline.png)

## Источники данных

Данные о дате публикации репозитория и количестве скачиваний за всё время были получены из следующих Hugging Face-репозиториев:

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

