var docs = {
  privacy_en: `
PRIVACY POLICY
Version 1.3 dated 04.12.2026

1. INTRODUCTION
1.1. Lupibu ("We", "Us", "Our") respects your privacy. This Privacy Policy explains how we collect, use, store, share, and protect your personal information when you use the Lupibu mobile application (the "App").
1.2. By using the App, you consent to the data practices described in this Privacy Policy. If you do not agree with this Policy, please do not use the App.
1.3. **Governing Law:** This Policy is governed by the Law of the Republic of Kazakhstan "On Personal Data and their Protection" (No. 94-V, dated 21 May 2013). We also adhere to applicable principles of the EU General Data Protection Regulation (GDPR) and the US Children's Online Privacy Protection Act (COPPA).
1.4. **Data Controller:** Individual Entrepreneur Sariyev (ИП Сариев), IIN 920527300136, Republic of Kazakhstan, the developer of the Lupibu mobile application. Contact: contact@lupibu.com.

2. INFORMATION WE COLLECT
We collect personal information only to the extent necessary for the App to function and to improve your experience.

2.1. **Information You Provide Directly:**
*   **Account Data:** Your name and email address, as provided through Apple Sign-In during registration. If you chose "Hide My Email" in Apple Sign-In, we receive only a private Apple relay address (e.g. \`xxx@privaterelay.appleid.com\`), not your real email. The email is used for essential service communications (account recovery, legal notices) and a few emails about your subscription: a welcome when your free trial starts, a question after you cancel, and an invitation to tell us about your experience with the App. These emails contain no advertising, and each has an unsubscribe link. We do not send marketing emails.
*   **Child Data:** Name, gender, and date of birth of your child. **By providing this data, you confirm that you are the parent or legal guardian of the child and have full authority to provide this information.**
*   **Entries and Logs:** Sleep records (start time, end time, quality rating), feeding records (breast/bottle/food, timestamps), and other daily tracking entries (diaper, walk, doctor visit, medication, vaccination, symptoms, massage, custom entries). Health entries (symptoms, medications with the dose you enter, vaccinations, doctor visits) are health data; we process them on the basis of the consent you give in the Data Processing Consent.
*   **Photos:** Photos you attach to entries. A single photo can be attached to any entry. Photos are uploaded to and stored in Google Cloud Storage.
*   **AI Assistant Conversations:** Text messages you send to the built-in AI assistant.
*   **Voice Input:** Audio recordings you make through the App's voice input feature. Voice recordings are transmitted to Google Gemini AI for transcription and are **not stored** by Us or by Google after processing. The resulting text becomes your message to the AI chat.
*   **Feedback Contact (optional):** A WhatsApp or Viber number or a Telegram username that you enter on the "What did you use before?" screen during sign-up or in the feedback form. By entering it, you agree that we may contact you there about Lupibu; we never send advertising. To have it deleted, email contact@lupibu.com.
*   **Sign-up Answers:** Your answers to questions when you start using the App (for example, your goals and what you used before). Used to improve the App.
*   **Promo Codes:** Your own promo codes (a code you choose may contain your name). If you enter another parent's code, we record whose code you entered and, using data from Apple received through RevenueCat, the start of your trial, your first payment, any refund within 14 days of it, or the end of your trial, so that a reward can be credited to the code owner if we introduce one. The code owner is never shown who entered their code.

2.2. **Information Collected Automatically:**
*   **Device Information:** Device type, operating system version.
*   **Usage Analytics:** App usage patterns and feature interactions, collected via PostHog. Events are linked to a pseudonymous user ID and may name the type of an entry you created (for example, a medication), never its content. You can turn analytics off in the App: Settings → Privacy → Analytics.
*   **Crash Reports:** Technical error data, device state, and stack traces, collected via Sentry to diagnose and fix bugs.
*   **Session Replay (sampled):** Sentry records anonymized replays of app sessions for approximately 10% of users (100% of sessions where an error occurs). Replays capture screen navigation, taps, and scroll events. **All text inputs and images are masked by default**, so typed content, child names, and photos are not visible in the recording. Crash reports and replays are collected under our legitimate interest in keeping the App working; the Analytics switch in the App does not turn them off.
*   **Push Notification Tokens:** Device tokens used to deliver push notifications (sleep reminders, daily tips, a request for feedback).
*   **Subscription Data:** Your subscription status and purchase history, received from Apple through RevenueCat. If you installed the App from an Apple Search Ads campaign, we also receive Apple's attribution of that install to the campaign (without an advertising identifier).

2.3. **Information We Do NOT Collect:**
*   We do not collect location data. We receive a phone number only if you enter it yourself as a feedback contact (Section 2.1).
*   We do not collect biometric data.
*   We do not collect payment card or bank details.
*   We do not show ads and do not share your data with advertisers. We only learn which Apple Search Ads campaign, if any, led to an install (Section 2.2).

3. HOW WE USE YOUR INFORMATION
We use collected information for the following purposes:
*   **Core Functionality:** To provide sleep tracking, feeding logs, daily routines, and personalized schedule recommendations.
*   **AI-Powered Features:** To power the AI assistant (answering questions about your child's records) and to transcribe voice input into message text. AI features use automated decision-making to generate personalized recommendations based on your child's data. These recommendations are informational only and are not a substitute for medical advice.
*   **Push Notifications:** To send you sleep reminders, daily tips, one request for feedback in the first days of your free trial, and important updates. You can disable notifications at any time through your device settings.
*   **Analytics and Improvement:** To understand how the App is used and to improve its features, stability, and performance.
*   **Technical Support:** To diagnose crashes and resolve technical issues.
*   **Subscriptions and Promo Codes:** To check your subscription, to apply a promo code, and to learn which Apple Search Ads campaign, if any, led to an install.
*   **Contacting You:** Subscription emails and messages to the contact you provided (Section 2.1), to learn what to improve in the App.
*   **Legal Compliance:** To comply with legal obligations and respond to lawful requests from authorities.

4. AI AND AUTOMATED PROCESSING DISCLOSURE
4.1. The App uses artificial intelligence (Google Gemini AI via Vertex AI) for the following purposes:
*   **Voice Transcription:** Converting voice recordings into the text of your chat message. Audio is processed in real time and is not stored after transcription.
*   **AI Assistant:** Answering your questions based on your child's tracking data. With each question the model receives: entries from the last 30 days (sleep, feedings, diapers, solids, and the notes you added to them), every health entry ever logged (vaccinations, doctor visits, medications with the dose you entered, symptoms), the child's name, age and sex, your "About the child" note, the goals you chose at sign-up, the country set on your phone, and the latest messages of the conversation. The child's date of birth, photos, and your contact details are not sent. Google may process the request in any of its regions, including the United States.
4.2. **Automated Decision-Making:** The App uses automated algorithms (including AI models and statistical methods) to generate sleep schedule recommendations, bedtime predictions, and wake window estimates. These outputs are informational only. No significant decisions affecting your legal rights are made solely through automated processing.
4.3. **Human Oversight:** You may contact us at any time to request human review of any automated recommendation or to opt out of AI-powered features.
4.4. **Consent to AI Processing:** Consent to AI-powered processing is included in your acceptance of the Terms of Use and Data Processing Consent during onboarding. The App does not request a separate in-app AI consent before each use of the assistant or voice input. Use of AI features is optional; you can avoid this processing by not using the AI assistant or voice input.

5. DATA SHARING AND THIRD-PARTY PROCESSORS
5.1. **We do not sell, rent, or trade your personal information.** We do not share data with advertisers.
5.2. We use the following trusted service providers (subprocessors) to operate the App:

| **Provider** | **Purpose** | **Data Processed** | **Server Location** |
|---|---|---|---|
| Google Cloud Platform | Hosting, database, photo storage | All app data, uploaded photos | European Union (Warsaw, Poland — \`europe-central2\`) |
| Firebase Auth | User authentication | Apple Sign-In token, user ID, email (possibly Apple relay) | United States |
| PostHog | Product analytics | Usage events linked to a pseudonymous user ID, device info | United States |
| Sentry | Crash reporting, sampled session replay (masked text and images) | Error logs, device state, stack traces, anonymized session recordings | European Union (Frankfurt, Germany) |
| Google Gemini AI / Vertex AI | Voice transcription, AI assistant | Voice audio (real-time, not stored), conversation text, the child's entries of the last 30 days and every health entry | Any Google region, including the United States |
| RevenueCat | Subscription management, Apple Search Ads attribution | User ID, subscription status and purchase history, device info | United States |
| Apple Push Notification service | Delivering push notifications | Device token, notification text | United States |
| Telegram Bot API | Feedback delivery to our support team | Feedback message text, contact (if you provided one), attached screenshots, technical logs (when you submit feedback in-app) | Global (routed through Telegram infrastructure) |
| Google Workspace (Gmail) | Sending emails from contact@lupibu.com | Email address, name | Global (Google infrastructure) |

5.3. Each subprocessor is bound by data processing agreements that require them to protect your data in accordance with applicable laws.
5.4. **Legal Disclosure:** We may disclose your information if required to do so by law, court order, or a valid request from a government authority of the Republic of Kazakhstan.

6. INTERNATIONAL DATA TRANSFERS
6.1. Your data may be transferred to and processed in countries outside the Republic of Kazakhstan, including EU member states (Poland for backend hosting and photo storage; Germany for crash reports) and the United States (for Firebase Auth, PostHog, RevenueCat, Apple push notifications and Google Gemini AI / Vertex AI).
6.2. When transferring data internationally, we ensure that adequate safeguards are in place, including data processing agreements with our subprocessors that meet the requirements of Kazakhstan's data protection law and GDPR standards. Some of these countries may not be recognized as ensuring adequate protection of personal data under the law of Kazakhstan; such transfers are made on the basis of the consent you give in the Data Processing Consent.

7. DATA RETENTION
We retain your data for specific periods depending on its category:

| **Data Category** | **Retention Period** |
|---|---|
| Account data (name, user ID) | While your account is active; deleted within minutes after you delete your account |
| Child data (name, gender, DOB) | While your account is active; deleted within minutes after you delete your account |
| Tracking entries (sleep, feeding, etc.) | While your account is active; deleted within minutes after you delete your account |
| Photos attached to entries | While your account is active; deleted within minutes after you delete your account |
| AI assistant conversations | 90 days at most, and the newest 200 messages per child; an answer you save is kept until you remove it |
| Voice recordings | Not stored — processed in real time and discarded |
| Analytics data (PostHog) | 12 months |
| Crash reports (Sentry) | 90 days |
| Push notification tokens | While your account is active; removed on account deletion |
| Feedback contact | Until you ask us to delete it or while your account is active; removed on account deletion |

7.1. After the retention period expires, data is permanently deleted or irreversibly anonymized.
7.2. We may retain certain data longer if required by applicable law (e.g., for dispute resolution or tax obligations), but no longer than 3 years after account deletion.

8. CHILDREN'S PRIVACY
8.1. The App is designed for parents and legal guardians to track their children's daily routines. **The App does not target children and is not intended to be used by children directly.**
8.2. We do not knowingly collect personal information directly from children under the age of 13 (or 16, where GDPR applies) without verified parental consent.
8.3. By creating a child profile in the App, you, as the parent or legal guardian, provide explicit, informed consent for the collection and processing of your child's data for the purposes described in this Policy.
8.4. If you believe that a child's data has been collected without proper parental consent, please contact us immediately at contact@lupibu.com, and we will delete the data promptly.

9. DATA SECURITY
9.1. We implement industry-standard administrative, technical, and organizational security measures to protect your personal information, including:
*   **Encryption in Transit:** All data transmitted between the App and our servers is encrypted using TLS 1.2+.
*   **Encryption at Rest:** Data stored in our databases is encrypted at rest.
*   **Access Control:** Access to personal data is restricted to authorized personnel on a need-to-know basis.
*   **Authentication Security:** We use Firebase Auth with Apple Sign-In, which provides cryptographic identity verification.
*   **Infrastructure Security:** Our servers are hosted on Google Cloud Platform, which maintains SOC 2, ISO 27001, and other security certifications.
9.2. Despite these measures, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security, but we continuously review and improve our security practices.

10. YOUR RIGHTS
You have the following rights regarding your personal data:
*   **Right of Access:** Request a copy of the personal data we hold about you.
*   **Right to Rectification:** Request correction of inaccurate or incomplete personal data.
*   **Right to Deletion ("Right to be Forgotten"):** Request deletion of your personal data. You can delete your account and all associated data directly in the App settings.
*   **Right to Restrict Processing:** Request that we limit how we process your data.
*   **Right to Data Portability:** Request that we provide your data in a structured, commonly used, machine-readable format.
*   **Right to Object:** Object to the processing of your personal data for specific purposes.
*   **Right to Withdraw Consent:** Withdraw your consent to data processing at any time. Withdrawal does not affect the lawfulness of processing performed before the withdrawal.
*   **Right to Human Review:** Request human review of any decision made through automated processing.

10.1. To exercise any of these rights, contact us at contact@lupibu.com. We will respond within 30 calendar days.
10.2. If you believe your rights have been violated, you have the right to file a complaint with the authorized body for the protection of personal data of the Republic of Kazakhstan. If you live in the European Union or the United Kingdom, you may also complain to the data protection authority of your country.

11. CHANGES TO THIS POLICY
11.1. We may update this Privacy Policy from time to time. The updated version will be indicated by a revised "Version" date at the top of this document.
11.2. We will notify you of material changes through the App (e.g., via push notification or an in-app notice) before they take effect.
11.3. Continued use of the App after the changes take effect constitutes your acceptance of the updated Policy.

12. CONTACT US
If you have questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:
*   **Privacy inquiries:** contact@lupibu.com
*   **General support:** contact@lupibu.com
*   **Controller:** Individual Entrepreneur Sariyev (ИП Сариев), IIN 920527300136, Republic of Kazakhstan
`,
  privacy_ru: `
ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
Версия 1.3 от 04.12.2026

1. ВВЕДЕНИЕ
1.1. Lupibu («Мы», «Нас», «Наш») уважает Вашу конфиденциальность. Настоящая Политика конфиденциальности описывает, как мы собираем, используем, храним, передаём и защищаем Ваши персональные данные при использовании мобильного приложения Lupibu (далее — «Приложение»).
1.2. Используя Приложение, Вы соглашаетесь с практиками обработки данных, изложенными в настоящей Политике. Если Вы не согласны, пожалуйста, не используйте Приложение.
1.3. **Применимое право:** Настоящая Политика регулируется Законом Республики Казахстан «О персональных данных и их защите» (№ 94-V от 21 мая 2013 г.). Мы также соблюдаем применимые принципы Общего регламента защиты данных ЕС (GDPR) и Закона США о защите конфиденциальности детей в Интернете (COPPA).
1.4. **Оператор данных:** ИП Сариев (ИИН 920527300136, Республика Казахстан), разработчик мобильного приложения Lupibu. Контакт: contact@lupibu.com.

2. КАКИЕ ДАННЫЕ МЫ СОБИРАЕМ
Мы собираем персональные данные только в объёме, необходимом для работы Приложения и улучшения Вашего опыта.

2.1. **Данные, которые Вы предоставляете:**
*   **Данные аккаунта:** Ваше имя и адрес электронной почты, полученные через Apple Sign-In при регистрации. Если Вы выбрали «Скрыть e-mail» при входе через Apple, мы получаем только приватный релей Apple (например, \`xxx@privaterelay.appleid.com\`), а не Ваш реальный адрес. Email используется для сервисных коммуникаций (восстановление аккаунта, юридические уведомления) и нескольких писем о Вашей подписке: приветствие после начала пробного периода, вопрос после отмены подписки, приглашение рассказать о приложении. Рекламы в этих письмах нет, отписаться можно по ссылке в любом письме. Маркетинговые рассылки мы не отправляем.
*   **Данные ребёнка:** Имя, пол и дата рождения Вашего ребёнка. **Предоставляя эти данные, Вы подтверждаете, что являетесь родителем или законным представителем ребёнка и имеете полное право предоставлять эту информацию.**
*   **Записи и журналы:** Данные сна (время начала, время окончания, оценка качества), данные кормления (грудь/бутылочка/прикорм, время), а также другие ежедневные записи (подгузник, прогулка, визит к врачу, приём лекарств, вакцинация, симптомы, массаж, пользовательские записи). Записи о здоровье (симптомы, лекарства с указанной Вами дозой, прививки, визиты к врачу) относятся к данным о здоровье; мы обрабатываем их с согласия, которое Вы даёте в Согласии на обработку данных.
*   **Фотографии:** Фотографии, которые Вы прикрепляете к записям. К любой записи можно прикрепить одну фотографию. Фотографии загружаются и хранятся в Google Cloud Storage.
*   **Диалоги с AI-ассистентом:** Текстовые сообщения, которые Вы отправляете встроенному AI-ассистенту.
*   **Голосовой ввод:** Аудиозаписи, которые Вы делаете через функцию голосового ввода в Приложении. Голосовые записи передаются в Google Gemini AI для транскрибации и **не сохраняются** ни нами, ни Google после обработки. Полученный текст становится Вашим сообщением в AI чат.
*   **Контакт для обратной связи (по желанию):** номер WhatsApp или Viber либо ник в Telegram, который Вы указали на экране «Чем пользовались раньше?» при регистрации или в форме обратной связи. Указывая контакт, Вы соглашаетесь, что мы можем написать Вам по нему о работе Lupibu; рекламу мы не присылаем. Чтобы мы удалили контакт, напишите на contact@lupibu.com.
*   **Ответы при регистрации:** ответы на вопросы в начале работы с Приложением (например, Ваши цели и чем Вы пользовались раньше). Используются, чтобы улучшать Приложение.
*   **Промокоды:** Ваши собственные промокоды (выбранный Вами код может содержать Ваше имя). Если Вы вводите код другого родителя, мы записываем, чей код Вы ввели, и, по данным Apple через RevenueCat, начало Вашего пробного периода, первую оплату, возврат в течение 14 дней после неё или окончание пробного периода, чтобы начислить владельцу кода вознаграждение, если мы его введём. Владельцу кода никогда не показывается, кто ввёл его код.

2.2. **Данные, собираемые автоматически:**
*   **Информация об устройстве:** Тип устройства, версия операционной системы.
*   **Аналитика использования:** Паттерны использования Приложения и взаимодействия с функциями, собираемые через PostHog. События связаны с псевдонимным идентификатором пользователя и могут называть тип созданной Вами записи (например, лекарство), но не её содержимое. Аналитику можно отключить в Приложении: «Настройки» → «Конфиденциальность» → «Аналитика».
*   **Отчёты об ошибках:** Технические данные об ошибках, состояние устройства и стек вызовов, собираемые через Sentry для диагностики и исправления сбоев.
*   **Воспроизведение сессий (выборочно):** Sentry записывает обезличенные повторы сессий приложения примерно для 10% пользователей (100% сессий, в которых произошла ошибка). Повторы фиксируют навигацию по экранам, нажатия и прокрутку. **Все текстовые поля ввода и изображения маскируются по умолчанию**, поэтому введённый текст, имена детей и фотографии не видны в записи. Отчёты об ошибках и воспроизведения собираются на основании нашего законного интереса поддерживать работу Приложения; переключатель «Аналитика» в Приложении их не отключает.
*   **Токены push-уведомлений:** Токены устройства, используемые для доставки push-уведомлений (напоминания о сне, ежедневные советы, просьба об обратной связи).
*   **Данные подписки:** Статус подписки и история покупок, которые мы получаем от Apple через RevenueCat. Если Вы установили Приложение из рекламной кампании Apple Search Ads, мы также получаем данные Apple о том, к какой кампании относится эта установка (без рекламного идентификатора).

2.3. **Данные, которые мы НЕ собираем:**
*   Мы не собираем данные о местоположении. Номер телефона мы получаем, только если Вы сами указали его как контакт для обратной связи (п. 2.1).
*   Мы не собираем биометрические данные.
*   Мы не собираем данные платёжных карт и банковских счетов.
*   Мы не показываем рекламу и не передаём Ваши данные рекламодателям. Мы узнаём только, привела ли к установке кампания Apple Search Ads и какая (п. 2.2).

3. КАК МЫ ИСПОЛЬЗУЕМ ВАШИ ДАННЫЕ
Мы используем собранные данные в следующих целях:
*   **Основная функциональность:** Обеспечение трекинга сна, журнала кормлений, учёта ежедневных процедур и персонализированных рекомендаций по расписанию.
*   **AI-функции:** Обеспечение работы AI-ассистента (ответы на вопросы по записям Вашего ребёнка) и транскрибация голосового ввода в текст сообщения. AI-функции используют автоматизированную обработку для формирования персонализированных рекомендаций на основе данных Вашего ребёнка. Эти рекомендации носят исключительно информационный характер и не являются заменой медицинских консультаций.
*   **Push-уведомления:** Отправка напоминаний о сне, ежедневных советов, одной просьбы об обратной связи в первые дни пробного периода и важных обновлений. Вы можете отключить уведомления в любой момент через настройки устройства.
*   **Аналитика и улучшение:** Анализ использования Приложения для улучшения функций, стабильности и производительности.
*   **Техническая поддержка:** Диагностика сбоев и решение технических проблем.
*   **Подписка и промокоды:** проверка Вашей подписки, применение промокода и сведения о том, привела ли к установке кампания Apple Search Ads.
*   **Связь с Вами:** письма о подписке и сообщения по указанному Вами контакту (п. 2.1), чтобы узнать, что улучшить в Приложении.
*   **Соблюдение законодательства:** Выполнение требований закона и ответ на законные запросы уполномоченных органов.

4. РАСКРЫТИЕ ИНФОРМАЦИИ ОБ ИСКУССТВЕННОМ ИНТЕЛЛЕКТЕ И АВТОМАТИЗИРОВАННОЙ ОБРАБОТКЕ
4.1. Приложение использует искусственный интеллект (Google Gemini AI через Vertex AI) для следующих целей:
*   **Транскрибация голоса:** Преобразование голосовых записей в текст Вашего сообщения в чат. Аудио обрабатывается в режиме реального времени и не сохраняется после транскрибации.
*   **AI-ассистент:** Ответы на Ваши вопросы на основе данных отслеживания Вашего ребёнка. С каждым вопросом модели передаются: записи за последние 30 дней (сон, кормления, подгузники, прикорм и Ваши заметки к ним), все записи о здоровье за всё время (прививки, визиты к врачу, лекарства с указанной Вами дозой, симптомы), имя, возраст и пол ребёнка, Ваша заметка «О ребёнке», цели, выбранные при регистрации, страна из настроек телефона и последние сообщения диалога. Дата рождения ребёнка, фотографии и Ваши контактные данные не передаются. Google может обработать запрос в любом из своих регионов, включая США.
4.2. **Автоматизированное принятие решений:** Приложение использует автоматизированные алгоритмы (включая AI-модели и статистические методы) для формирования рекомендаций по режиму сна, прогнозирования времени укладывания и оценки «окон бодрствования». Эти результаты носят исключительно информационный характер. Никакие значимые решения, затрагивающие Ваши законные права, не принимаются исключительно на основе автоматизированной обработки.
4.3. **Человеческий контроль:** Вы можете в любое время обратиться к нам с просьбой о пересмотре человеком любой автоматизированной рекомендации или отказе от AI-функций.
4.4. **Согласие на AI-обработку:** Согласие на обработку данных AI-функциями включено в Ваше принятие Пользовательского соглашения и Согласия на обработку данных во время онбординга. Приложение не запрашивает отдельное in-app согласие перед каждым использованием ассистента или голосового ввода. Использование AI-функций необязательно; Вы можете избежать такой обработки, не используя AI-ассистента или голосовой ввод.

5. ПЕРЕДАЧА ДАННЫХ И СТОРОННИЕ ОБРАБОТЧИКИ
5.1. **Мы не продаём, не сдаём в аренду и не обмениваем Ваши персональные данные.** Мы не передаём данные рекламодателям.
5.2. Для функционирования Приложения мы используем следующих доверенных поставщиков услуг (субоператоров):

| **Поставщик** | **Назначение** | **Обрабатываемые данные** | **Расположение серверов** |
|---|---|---|---|
| Google Cloud Platform | Хостинг, база данных, хранение фотографий | Все данные приложения, загруженные фотографии | Европейский Союз (Варшава, Польша — \`europe-central2\`) |
| Firebase Auth | Аутентификация пользователей | Токен Apple Sign-In, ID пользователя, email (возможно релей Apple) | США |
| PostHog | Продуктовая аналитика | События использования, связанные с псевдонимным ID пользователя, данные устройства | США |
| Sentry | Отчёты об ошибках, выборочное воспроизведение сессий (с маскировкой текста и изображений) | Логи ошибок, состояние устройства, стек вызовов, обезличенные записи сессий | ЕС (Франкфурт, Германия) |
| Google Gemini AI / Vertex AI | Транскрибация голоса, AI-ассистент | Голосовое аудио (в реальном времени, не сохраняется), текст диалогов, записи о ребёнке за последние 30 дней и все записи о здоровье | Любой регион Google, включая США |
| RevenueCat | Управление подпиской, атрибуция Apple Search Ads | ID пользователя, статус подписки и история покупок, данные устройства | США |
| Apple Push Notification service | Доставка push-уведомлений | Токен устройства, текст уведомления | США |
| Telegram Bot API | Доставка обратной связи нашей службе поддержки | Текст сообщения обратной связи, контакт (если Вы его указали), приложенные скриншоты, технические логи (при отправке фидбека из приложения) | Глобально (маршрутизируется через инфраструктуру Telegram) |
| Google Workspace (Gmail) | Отправка писем с адреса contact@lupibu.com | Email, имя | Глобально (инфраструктура Google) |

5.3. Каждый субоператор связан соглашением об обработке данных, обязывающим его защищать Ваши данные в соответствии с применимым законодательством.
5.4. **Раскрытие по закону:** Мы можем раскрыть Вашу информацию, если это требуется по закону, решению суда или действительному запросу государственного органа Республики Казахстан.

6. МЕЖДУНАРОДНАЯ ПЕРЕДАЧА ДАННЫХ
6.1. Ваши данные могут передаваться и обрабатываться в странах за пределами Республики Казахстан, включая государства — члены ЕС (Польша — хостинг бэкенда и хранение фото; Германия — отчёты об ошибках) и Соединённые Штаты Америки (Firebase Auth, PostHog, RevenueCat, push-уведомления Apple, Google Gemini AI / Vertex AI).
6.2. При международной передаче данных мы обеспечиваем надлежащие гарантии защиты, включая соглашения об обработке данных с нашими субоператорами, соответствующие требованиям законодательства Казахстана о защите персональных данных и стандартам GDPR. Некоторые из этих стран могут не признаваться обеспечивающими защиту персональных данных по законодательству Казахстана; такая передача выполняется с согласия, которое Вы даёте в Согласии на обработку данных.

7. СРОКИ ХРАНЕНИЯ ДАННЫХ
Мы храним Ваши данные в течение определённых сроков в зависимости от категории:

| **Категория данных** | **Срок хранения** |
|---|---|
| Данные аккаунта (имя, ID пользователя) | Пока аккаунт активен; удаляются в течение нескольких минут после удаления аккаунта |
| Данные ребёнка (имя, пол, дата рождения) | Пока аккаунт активен; удаляются в течение нескольких минут после удаления аккаунта |
| Записи (сон, кормление и пр.) | Пока аккаунт активен; удаляются в течение нескольких минут после удаления аккаунта |
| Фотографии, прикреплённые к записям | Пока аккаунт активен; удаляются в течение нескольких минут после удаления аккаунта |
| Диалоги с AI-ассистентом | Не более 90 дней и не более 200 последних сообщений на ребёнка; сохранённый Вами ответ хранится, пока Вы его не удалите |
| Голосовые записи | Не сохраняются — обрабатываются в реальном времени и удаляются |
| Аналитические данные (PostHog) | 12 месяцев |
| Отчёты об ошибках (Sentry) | 90 дней |
| Токены push-уведомлений | Пока аккаунт активен; удаляются при удалении аккаунта |
| Контакт для обратной связи | Пока Вы не попросите его удалить или пока аккаунт активен; удаляется при удалении аккаунта |

7.1. По истечении срока хранения данные безвозвратно удаляются или необратимо анонимизируются.
7.2. Мы можем хранить определённые данные дольше указанных сроков, если это требуется применимым законодательством (например, для разрешения споров или выполнения налоговых обязательств), но не более 3 лет после удаления аккаунта.

8. КОНФИДЕНЦИАЛЬНОСТЬ ДЕТЕЙ
8.1. Приложение предназначено для родителей и законных представителей для отслеживания ежедневного распорядка их детей. **Приложение не ориентировано на детей и не предназначено для непосредственного использования детьми.**
8.2. Мы сознательно не собираем персональные данные непосредственно от детей младше 13 лет (или 16 лет, если применяется GDPR) без верифицированного согласия родителей.
8.3. Создавая профиль ребёнка в Приложении, Вы как родитель или законный представитель даёте явное, информированное согласие на сбор и обработку данных Вашего ребёнка в целях, описанных в настоящей Политике.
8.4. Если Вы полагаете, что данные ребёнка были собраны без надлежащего согласия родителя, незамедлительно свяжитесь с нами по адресу contact@lupibu.com — мы оперативно удалим такие данные.

9. БЕЗОПАСНОСТЬ ДАННЫХ
9.1. Мы применяем стандартные административные, технические и организационные меры безопасности для защиты Ваших персональных данных, в том числе:
*   **Шифрование при передаче:** Все данные, передаваемые между Приложением и нашими серверами, шифруются с использованием TLS 1.2+.
*   **Шифрование при хранении:** Данные в наших базах данных зашифрованы.
*   **Контроль доступа:** Доступ к персональным данным ограничен уполномоченным персоналом по принципу минимальных привилегий.
*   **Безопасность аутентификации:** Мы используем Firebase Auth с Apple Sign-In, обеспечивающий криптографическую верификацию личности.
*   **Безопасность инфраструктуры:** Наши серверы размещены на Google Cloud Platform, имеющей сертификации SOC 2, ISO 27001 и другие.
9.2. Несмотря на принятые меры, ни один способ электронной передачи или хранения данных не является абсолютно безопасным. Мы не можем гарантировать абсолютную безопасность, но постоянно совершенствуем наши практики защиты данных.

10. ВАШИ ПРАВА
Вы обладаете следующими правами в отношении Ваших персональных данных:
*   **Право на доступ:** Запросить копию персональных данных, которые мы храним о Вас.
*   **Право на исправление:** Запросить исправление неточных или неполных данных.
*   **Право на удаление («Право на забвение»):** Запросить удаление Ваших персональных данных. Вы можете удалить аккаунт и все связанные данные непосредственно в настройках Приложения.
*   **Право на ограничение обработки:** Запросить ограничение способов обработки Ваших данных.
*   **Право на переносимость данных:** Запросить предоставление Ваших данных в структурированном, общепринятом, машиночитаемом формате.
*   **Право на возражение:** Возразить против обработки Ваших персональных данных для определённых целей.
*   **Право на отзыв согласия:** Отозвать своё согласие на обработку данных в любое время. Отзыв не влияет на законность обработки, осуществлённой до отзыва.
*   **Право на пересмотр человеком:** Запросить пересмотр человеком любого решения, принятого посредством автоматизированной обработки.

10.1. Для реализации любого из этих прав свяжитесь с нами по адресу contact@lupibu.com. Мы ответим в течение 30 календарных дней.
10.2. Если Вы считаете, что Ваши права нарушены, Вы вправе обратиться с жалобой в уполномоченный орган по защите персональных данных Республики Казахстан. Если Вы живёте в Европейском Союзе или Великобритании, Вы также вправе обратиться в орган по защите данных своей страны.

11. ИЗМЕНЕНИЯ В НАСТОЯЩЕЙ ПОЛИТИКЕ
11.1. Мы можем обновлять настоящую Политику конфиденциальности время от времени. Обновлённая версия будет обозначена пересмотренной датой «Версия» в начале документа.
11.2. О существенных изменениях мы уведомим Вас через Приложение (например, push-уведомлением или уведомлением внутри Приложения) до их вступления в силу.
11.3. Продолжение использования Приложения после вступления изменений в силу означает Ваше согласие с обновлённой Политикой.

12. КОНТАКТЫ
Если у Вас есть вопросы, замечания или запросы, касающиеся настоящей Политики конфиденциальности или Ваших персональных данных, свяжитесь с нами:
*   **По вопросам конфиденциальности:** contact@lupibu.com
*   **Общая поддержка:** contact@lupibu.com
*   **Оператор:** ИП Сариев, ИИН 920527300136, Республика Казахстан
`,
  privacy_kk: `
ҚҰПИЯЛЫЛЫҚ САЯСАТЫ
Нұсқа 1.3, 04.12.2026 ж.

1. КІРІСПЕ
1.1. Lupibu («Біз», «Біздің») сіздің құпиялылығыңызды құрметтейді. Осы Құпиялылық саясаты Lupibu мобильді қосымшасын (бұдан әрі — «Қосымша») пайдалану кезінде біздің сіздің дербес деректеріңізді қалай жинайтынымызды, пайдаланатынымызды, сақтайтынымызды, беретінімізді және қорғайтынымызды түсіндіреді.
1.2. Қосымшаны пайдалана отырып, сіз осы Саясатта сипатталған деректерді өңдеу тәжірибелерімен келісесіз. Егер сіз келіспесеңіз, Қосымшаны пайдаланбауыңызды сұраймыз.
1.3. **Қолданылатын құқық:** Осы Саясат Қазақстан Республикасының «Дербес деректер және оларды қорғау туралы» Заңымен (2013 жылғы 21 мамырдағы № 94-V) реттеледі. Біз сондай-ақ ЕО Деректерді қорғаудың жалпы регламентінің (GDPR) және АҚШ-тың Интернеттегі балалардың құпиялылығын қорғау туралы заңының (COPPA) қолданылатын принциптерін ұстанамыз.
1.4. **Деректер операторы:** Lupibu мобильді қосымшасының әзірлеушісі «Сариев» жеке кәсіпкері (ЖСН 920527300136, Қазақстан Республикасы). Байланыс: contact@lupibu.com.

2. БІЗ ҚАНДАЙ ДЕРЕКТЕРДІ ЖИНАЙМЫЗ
Біз дербес деректерді тек Қосымшаның жұмыс істеуіне және сіздің тәжірибеңізді жақсартуға қажетті көлемде жинаймыз.

2.1. **Сіз ұсынатын деректер:**
*   **Аккаунт деректері:** Тіркелу кезінде Apple Sign-In арқылы алынған сіздің есіміңіз және электрондық пошта мекенжайыңыз. Егер Apple Sign-In кезінде «Email-ді жасыру» функциясын таңдасаңыз, біз сіздің нақты мекенжайыңызды емес, тек Apple-дың жеке релей мекенжайын (мысалы, \`xxx@privaterelay.appleid.com\`) аламыз. Email маңызды сервистік хабарламалар үшін (аккаунтты қалпына келтіру, құқықтық хабарламалар) және жазылымыңыз туралы бірнеше хат үшін пайдаланылады: сынақ кезеңі басталғанда сәлемдесу хаты, жазылымнан бас тартқаннан кейінгі сұрақ және Қосымша туралы пікіріңізді айтуға шақыру. Бұл хаттарда жарнама жоқ, әр хатта жазылымнан бас тарту сілтемесі бар. Маркетингтік хаттар жіберілмейді.
*   **Бала деректері:** Балаңыздың есімі, жынысы және туған күні. **Осы деректерді ұсына отырып, сіз баланың ата-анасы немесе заңды өкілі екеніңізді және осы ақпаратты ұсынуға толық құқығыңыз бар екенін растайсыз.**
*   **Жазбалар мен журналдар:** Ұйқы деректері (басталу уақыты, аяқталу уақыты, сапа бағасы), тамақтану деректері (ана сүті/бөтелке/қосымша тамақ, уақыт), сондай-ақ басқа күнделікті жазбалар (тәрелік, серуен, дәрігерге бару, дәрі қабылдау, вакцинация, белгілер, массаж, пайдаланушы жазбалары). Денсаулық жазбалары (белгілер, сіз көрсеткен мөлшерімен дәрілер, екпелер, дәрігерге барулар) денсаулық деректеріне жатады; біз оларды Деректерді өңдеуге келісім арқылы берген келісіміңіз негізінде өңдейміз.
*   **Фотосуреттер:** Жазбаларға тіркелетін фотосуреттер. Кез келген жазбаға бір фотосурет тіркеуге болады. Фотосуреттер Google Cloud Storage-ға жүктеледі және онда сақталады.
*   **AI-ассистентпен диалогтар:** Сіз кірістірілген AI-ассистентке жіберетін мәтіндік хабарламалар.
*   **Дауыстық енгізу:** Қосымшаның дауыстық енгізу функциясы арқылы жасалатын аудиожазбалар. Дауыстық жазбалар транскрибация үшін Google Gemini AI-ға жіберіледі және өңделгеннен кейін біз де, Google да **сақтамайды**. Алынған мәтін AI чатқа жіберілетін хабарламаңызға айналады.
*   **Кері байланысқа арналған байланыс (қалауыңыз бойынша):** тіркелу кезінде «Бұған дейін не қолдандыңыз?» экранында немесе кері байланыс формасында көрсеткен WhatsApp не Viber нөміріңіз немесе Telegram-дағы никіңіз. Оны көрсету арқылы сіз Lupibu туралы осы байланыс арқылы сізге жазуымызға келісесіз; біз жарнама жібермейміз. Жою үшін contact@lupibu.com мекенжайына жазыңыз.
*   **Тіркелу кезіндегі жауаптар:** Қосымшаны пайдалана бастағандағы сұрақтарға жауаптарыңыз (мысалы, мақсаттарыңыз және бұған дейін не қолданғаныңыз). Қосымшаны жақсарту үшін пайдаланылады.
*   **Промокодтар:** Өз промокодтарыңыз (өзіңіз таңдаған код есіміңізді қамтуы мүмкін). Егер басқа ата-ананың кодын енгізсеңіз, кімнің кодын енгізгеніңізді, сондай-ақ Apple-ден RevenueCat арқылы алынған деректер бойынша сынақ кезеңіңіздің басталуын, алғашқы төлеміңізді, одан кейінгі 14 күн ішіндегі қаражатты қайтаруды немесе сынақ кезеңінің аяқталуын жазамыз, бұл егер сыйақы енгізсек, оны код иесіне есептеу үшін қажет. Код иесіне кодын кім енгізгені ешқашан көрсетілмейді.

2.2. **Автоматты түрде жиналатын деректер:**
*   **Құрылғы ақпараты:** Құрылғы түрі, операциялық жүйе нұсқасы.
*   **Пайдалану аналитикасы:** PostHog арқылы жиналатын Қосымшаны пайдалану заңдылықтары мен функциялармен өзара әрекеттесу. Оқиғалар пайдаланушының бүркеншік идентификаторымен байланыстырылған және сіз жасаған жазбаның түрін (мысалы, дәрі) көрсетуі мүмкін, бірақ оның мазмұнын ешқашан көрсетпейді. Аналитиканы Қосымшада өшіруге болады: «Баптаулар» → «Құпиялылық» → «Аналитика».
*   **Қателер туралы есептер:** Sentry арқылы ақауларды диагностикалау және жөндеу үшін жиналатын техникалық қате деректері, құрылғы күйі мен шақырулар стегі.
*   **Сессияларды қайта ойнату (іріктемелі):** Sentry пайдаланушылардың шамамен 10%-ы үшін (қате болған сессиялардың 100%-ы үшін) қосымша сессияларының анонимді қайта ойнатуларын жазады. Қайта ойнатулар экрандар бойынша шарлауды, түртулерді және айналдыруды тіркейді. **Барлық мәтін енгізу өрістері мен суреттер әдепкі бойынша маскировкаланады**, сондықтан енгізілген мәтін, балалардың есімдері мен фотосуреттер жазбада көрінбейді. Қате туралы есептер мен қайта ойнатулар Қосымшаның жұмысын қамтамасыз етудегі заңды мүддеміз негізінде жиналады; Қосымшадағы «Аналитика» қосқышы оларды өшірмейді.
*   **Push-хабарлама токендері:** Push-хабарламаларды (ұйқы еске салғыштары, күнделікті кеңестер, кері байланыс сұрауы) жеткізу үшін пайдаланылатын құрылғы токендері.
*   **Жазылым деректері:** Apple-ден RevenueCat арқылы алынатын жазылым мәртебесі және сатып алу тарихы. Егер Қосымшаны Apple Search Ads жарнамалық науқанынан орнатсаңыз, Apple-дің осы орнатуды науқанға жатқызуы туралы деректерді де аламыз (жарнамалық идентификаторсыз).

2.3. **Біз ЖИНАМАЙТЫН деректер:**
*   Біз орналасу деректеріңізді жинамаймыз. Телефон нөмірін тек сіз оны кері байланысқа арналған байланыс ретінде өзіңіз көрсетсеңіз ғана аламыз (2.1-тармақ).
*   Біз биометриялық деректерді жинамаймыз.
*   Біз төлем карталарының немесе банк шоттарының деректерін жинамаймыз.
*   Біз жарнама көрсетпейміз және деректеріңізді жарнама берушілерге бермейміз. Біз тек орнатуға Apple Search Ads науқаны себеп болды ма, болса қайсысы екенін ғана білеміз (2.2-тармақ).

3. ДЕРЕКТЕРІҢІЗДІ ҚАЛАЙ ПАЙДАЛАНАМЫЗ
Біз жиналған деректерді мынадай мақсаттарда пайдаланамыз:
*   **Негізгі функционалдық:** Ұйқыны бақылау, тамақтану журналы, күнделікті тәртіпті есепке алу және дербестендірілген кесте бойынша ұсынымдарды қамтамасыз ету.
*   **AI-функциялар:** AI-ассистенттің жұмысын қамтамасыз ету (балаңыздың жазбалары бойынша сұрақтарға жауап беру) және дауыстық енгізуді хабарлама мәтініне транскрибациялау. AI-функциялар балаңыздың деректері негізінде дербестендірілген ұсынымдар қалыптастыру үшін автоматтандырылған өңдеуді пайдаланады. Бұл ұсынымдар тек ақпараттық сипатта болып табылады және медициналық кеңестерді алмастырмайды.
*   **Push-хабарламалар:** Ұйқы еске салғыштарын, күнделікті кеңестерді, сынақ кезеңінің алғашқы күндерінде кері байланыс туралы бір сұрауды және маңызды жаңартуларды жіберу. Хабарламаларды кез келген уақытта құрылғы баптауларынан өшіруге болады.
*   **Аналитика және жақсарту:** Қосымшаның қалай пайдаланылатынын түсіну және оның функцияларын, тұрақтылығы мен өнімділігін жақсарту.
*   **Техникалық қолдау:** Ақауларды диагностикалау және техникалық мәселелерді шешу.
*   **Жазылым және промокодтар:** жазылымыңызды тексеру, промокодты қолдану және орнатуға Apple Search Ads науқаны себеп болғанын білу.
*   **Сізбен байланыс:** жазылым туралы хаттар және сіз көрсеткен байланысқа хабарламалар (2.1-тармақ), Қосымшада нені жақсарту керектігін білу үшін.
*   **Заңнаманы сақтау:** Заңды міндеттемелерді орындау және уәкілетті органдардың заңды сұрауларына жауап беру.

4. ЖАСАНДЫ ИНТЕЛЛЕКТ ЖӘНЕ АВТОМАТТАНДЫРЫЛҒАН ӨҢДЕУ ТУРАЛЫ АҚПАРАТ
4.1. Қосымша жасанды интеллектті (Vertex AI арқылы Google Gemini AI) мынадай мақсаттарда пайдаланады:
*   **Дауысты транскрибациялау:** Дауыстық жазбаларды чаттағы хабарламаңыздың мәтініне түрлендіру. Аудио нақты уақыт режимінде өңделеді және транскрибациядан кейін сақталмайды.
*   **AI-ассистент:** Балаңыздың бақылау деректеріне негізделген сұрақтарыңызға жауап беру. Әр сұрақпен бірге модельге мыналар жіберіледі: соңғы 30 күндегі жазбалар (ұйқы, тамақтандыру, жөргектер, қосымша тамақ және оларға жазған ескертпелеріңіз), денсаулық туралы барлық жазбалар (екпелер, дәрігерге барулар, Сіз көрсеткен мөлшерімен дәрілер, симптомдар), баланың аты, жасы мен жынысы, «Бала туралы» ескертпеңіз, тіркелу кезінде таңдаған мақсаттарыңыз, телефон баптауларындағы ел және диалогтың соңғы хабарламалары. Баланың туған күні, фотосуреттер және байланыс деректеріңіз жіберілмейді. Google сұрауды өзінің кез келген аймағында, соның ішінде АҚШ-та өңдей алады.
4.2. **Автоматтандырылған шешім қабылдау:** Қосымша ұйқы режимі бойынша ұсынымдарды, ұйқыға жату уақытын болжауды және «ояу болу терезелерін» бағалауды қалыптастыру үшін автоматтандырылған алгоритмдерді (AI-модельдерді және статистикалық әдістерді қоса) пайдаланады. Бұл нәтижелер тек ақпараттық сипатта. Сіздің заңды құқықтарыңызға қатысты ешқандай маңызды шешімдер тек автоматтандырылған өңдеу негізінде қабылданбайды.
4.3. **Адами бақылау:** Сіз кез келген уақытта кез келген автоматтандырылған ұсынымды адамның қарауын сұрау немесе AI-функциялардан бас тарту үшін бізге хабарласа аласыз.
4.4. **AI-өңдеуге келісім:** AI-функциялар арқылы деректерді өңдеуге келісім Қосымшаны бастапқы баптау кезінде Пайдалану шарттары мен Деректерді өңдеуге келісімді қабылдауыңызға кіреді. Қосымша ассистентті немесе дауыстық енгізуді әр пайдаланған сайын бөлек in-app келісім сұрамайды. AI-функцияларды пайдалану міндетті емес; мұндай өңдеуден AI-ассистентті немесе дауыстық енгізуді пайдаланбау арқылы бас тарта аласыз.

5. ДЕРЕКТЕРДІ БЕРУ ЖӘНЕ ҮШІНШІ ТАРАП ӨҢДЕУШІЛЕРІ
5.1. **Біз сіздің дербес деректеріңізді сатпаймыз, жалға бермейміз және айырбастамаймыз.** Біз жарнама берушілерге деректер бермейміз.
5.2. Қосымшаның жұмысын қамтамасыз ету үшін біз мынадай сенімді қызмет көрсетушілерді (субоператорларды) пайдаланамыз:

| **Көрсетуші** | **Мақсаты** | **Өңделетін деректер** | **Серверлер орналасқан жері** |
|---|---|---|---|
| Google Cloud Platform | Хостинг, деректер қоры, фотосуреттерді сақтау | Қосымшаның барлық деректері, жүктелген фотосуреттер | Еуропалық Одақ (Варшава, Польша — \`europe-central2\`) |
| Firebase Auth | Пайдаланушы аутентификациясы | Apple Sign-In токені, пайдаланушы ID, email (мүмкін Apple релейі) | АҚШ |
| PostHog | Өнімдік аналитика | Пайдаланушының бүркеншік ID-імен байланыстырылған пайдалану оқиғалары, құрылғы деректері | АҚШ |
| Sentry | Қателер туралы есептер, іріктемелі сессия қайта ойнату (мәтін мен суреттер маскировкаланған) | Қате журналдары, құрылғы күйі, шақырулар стегі, сессиялардың анонимді жазбалары | ЕО (Франкфурт, Германия) |
| Google Gemini AI / Vertex AI | Дауысты транскрибациялау, AI-ассистент | Дауыстық аудио (нақты уақытта, сақталмайды), диалог мәтіні, соңғы 30 күндегі бала туралы жазбалар және денсаулық туралы барлық жазбалар | Google-дың кез келген аймағы, соның ішінде АҚШ |
| RevenueCat | Жазылымды басқару, Apple Search Ads атрибуциясы | Пайдаланушы ID, жазылым мәртебесі және сатып алу тарихы, құрылғы деректері | АҚШ |
| Apple Push Notification service | Push-хабарламаларды жеткізу | Құрылғы токені, хабарлама мәтіні | АҚШ |
| Telegram Bot API | Қолдау қызметіне кері байланыс жеткізу | Кері байланыс мәтіні, байланыс (көрсетілсе), тіркелген скриншоттар, техникалық журналдар (қосымшадан фидбэк жіберу кезінде) | Ғаламдық (Telegram инфрақұрылымы арқылы) |
| Google Workspace (Gmail) | contact@lupibu.com мекенжайынан хаттар жіберу | Email, есім | Ғаламдық (Google инфрақұрылымы) |

5.3. Әрбір субоператор сіздің деректеріңізді қолданылатын заңнамаға сәйкес қорғауды міндеттейтін деректерді өңдеу келісімімен байланысты.
5.4. **Заң бойынша ашу:** Егер бұл заң, сот шешімі немесе Қазақстан Республикасы мемлекеттік органының жарамды сұрауы бойынша талап етілсе, біз сіздің ақпаратыңызды ашуымыз мүмкін.

6. ДЕРЕКТЕРДІ ХАЛЫҚАРАЛЫҚ БЕРУ
6.1. Сіздің деректеріңіз Қазақстан Республикасынан тыс елдерге, соның ішінде ЕО мүше мемлекеттеріне (Польша — бэкенд хостингі және фотосуреттерді сақтау; Германия — қате туралы есептер) және Америка Құрама Штаттарына (Firebase Auth, PostHog, RevenueCat, Apple push-хабарламалары, Google Gemini AI / Vertex AI) берілуі және өңделуі мүмкін.
6.2. Деректерді халықаралық деңгейде беру кезінде біз тиісті қорғау кепілдіктерін, соның ішінде Қазақстанның дербес деректерді қорғау заңнамасы мен GDPR стандарттарының талаптарына сай келетін субоператорлармен деректерді өңдеу келісімдерін қамтамасыз етеміз. Бұл елдердің кейбірі Қазақстан заңнамасы бойынша дербес деректердің қорғалуын қамтамасыз ететін ел ретінде танылмауы мүмкін; мұндай беру Деректерді өңдеуге келісім арқылы берген келісіміңіз негізінде жүзеге асырылады.

7. ДЕРЕКТЕРДІ САҚТАУ МЕРЗІМДЕРІ
Біз сіздің деректеріңізді санатына қарай белгілі бір мерзімдерде сақтаймыз:

| **Деректер санаты** | **Сақтау мерзімі** |
|---|---|
| Аккаунт деректері (есім, пайдаланушы ID) | Аккаунт белсенді болған кезде; аккаунт жойылғаннан кейін бірнеше минут ішінде жойылады |
| Бала деректері (есім, жынысы, туған күні) | Аккаунт белсенді болған кезде; аккаунт жойылғаннан кейін бірнеше минут ішінде жойылады |
| Жазбалар (ұйқы, тамақтану және т.б.) | Аккаунт белсенді болған кезде; аккаунт жойылғаннан кейін бірнеше минут ішінде жойылады |
| Жазбаларға тіркелген фотосуреттер | Аккаунт белсенді болған кезде; аккаунт жойылғаннан кейін бірнеше минут ішінде жойылады |
| AI-ассистентпен диалогтар | 90 күннен аспайды, бір балаға соңғы 200 хабарлама ғана сақталады; сақтаған жауабыңыз оны жойғанша сақталады |
| Дауыстық жазбалар | Сақталмайды — нақты уақытта өңделеді және жойылады |
| Аналитикалық деректер (PostHog) | 12 ай |
| Қателер туралы есептер (Sentry) | 90 күн |
| Push-хабарлама токендері | Аккаунт белсенді болған кезде; аккаунт жойылғанда жойылады |
| Кері байланысқа арналған байланыс | Жоюды сұрағаныңызға дейін немесе аккаунт белсенді болған кезде; аккаунт жойылғанда жойылады |

7.1. Сақтау мерзімі аяқталғаннан кейін деректер біржола жойылады немесе қайтымсыз иесіздендіріледі.
7.2. Біз белгілі бір деректерді қолданылатын заңнама талап етсе (мысалы, дауларды шешу немесе салықтық міндеттемелерді орындау үшін) көрсетілген мерзімнен ұзақ сақтай аламыз, бірақ аккаунт жойылғаннан кейін 3 жылдан аспайтын мерзімде.

8. БАЛАЛАРДЫҢ ҚҰПИЯЛЫЛЫҒЫ
8.1. Қосымша ата-аналар мен заңды өкілдерге балаларының күнделікті тәртібін бақылауға арналған. **Қосымша балаларға бағытталмаған және балалардың тікелей пайдалануына арналмаған.**
8.2. Біз ата-анасының верификацияланған келісімінсіз 13 жасқа (немесе GDPR қолданылатын жерде 16 жасқа) толмаған балалардан тікелей дербес деректерді әдейі жинамаймыз.
8.3. Қосымшада баланың профилін жасай отырып, сіз ата-ана немесе заңды өкіл ретінде балаңыздың деректерін осы Саясатта сипатталған мақсаттарда жинауға және өңдеуге нақты, хабардар келісім бересіз.
8.4. Егер сіз баланың деректері тиісті ата-ана келісімінсіз жиналды деп санасаңыз, бізге contact@lupibu.com мекенжайы бойынша дереу хабарласыңыз — біз деректерді тез арада жоямыз.

9. ДЕРЕКТЕР ҚАУІПСІЗДІГІ
9.1. Біз сіздің дербес деректеріңізді қорғау үшін стандартты әкімшілік, техникалық және ұйымдастырушылық қауіпсіздік шараларын қолданамыз, оның ішінде:
*   **Тасымалдау кезінде шифрлау:** Қосымша мен серверлеріміз арасында тасымалданатын барлық деректер TLS 1.2+ көмегімен шифрланады.
*   **Сақтау кезінде шифрлау:** Деректер қорларымыздағы деректер шифрланған.
*   **Кіруді бақылау:** Дербес деректерге қол жеткізу «білуі қажет» принципі бойынша уәкілетті персоналмен шектелген.
*   **Аутентификация қауіпсіздігі:** Біз криптографиялық жеке тұлғаны верификациялауды қамтамасыз ететін Apple Sign-In бар Firebase Auth пайдаланамыз.
*   **Инфрақұрылым қауіпсіздігі:** Серверлеріміз SOC 2, ISO 27001 және басқа қауіпсіздік сертификаттары бар Google Cloud Platform-да орналасқан.
9.2. Қабылданған шараларға қарамастан, электрондық тасымалдау немесе сақтаудың ешбір әдісі 100% қауіпсіз емес. Біз абсолютті қауіпсіздікке кепілдік бере алмаймыз, бірақ деректерді қорғау тәжірибелерімізді үнемі жетілдіріп отырамыз.

10. СІЗДІҢ ҚҰҚЫҚТАРЫҢЫЗ
Сіздің дербес деректеріңізге қатысты мынадай құқықтарыңыз бар:
*   **Қол жеткізу құқығы:** Біз сіз туралы сақтайтын дербес деректердің көшірмесін сұрау.
*   **Түзету құқығы:** Дұрыс емес немесе толық емес дербес деректерді түзетуді сұрау.
*   **Жою құқығы («Ұмытылу құқығы»):** Дербес деректеріңіздің жойылуын сұрау. Аккаунтыңызды және барлық байланысты деректерді тікелей Қосымша баптауларында жоюға болады.
*   **Өңдеуді шектеу құқығы:** Деректеріңізді өңдеу тәсілдерін шектеуді сұрау.
*   **Деректердің тасымалдануы құқығы:** Деректеріңізді құрылымдық, жалпы қабылданған, машинамен оқылатын форматта ұсынуды сұрау.
*   **Қарсылық білдіру құқығы:** Белгілі бір мақсаттар үшін дербес деректеріңізді өңдеуге қарсылық білдіру.
*   **Келісімді қайтарып алу құқығы:** Деректерді өңдеуге келісіміңізді кез келген уақытта қайтарып алу. Қайтарып алу бұрын жүргізілген өңдеудің заңдылығына әсер етпейді.
*   **Адамның қарауын сұрау құқығы:** Автоматтандырылған өңдеу арқылы қабылданған кез келген шешімді адамның қарауын сұрау.

10.1. Осы құқықтардың кез келгенін жүзеге асыру үшін бізге contact@lupibu.com мекенжайы бойынша хабарласыңыз. Біз 30 күнтізбелік күн ішінде жауап береміз.
10.2. Егер сіз құқықтарыңыз бұзылды деп санасаңыз, Қазақстан Республикасының дербес деректерді қорғау жөніндегі уәкілетті органына шағыммен жүгінуге құқылысыз. Егер Еуропалық Одақта немесе Ұлыбританияда тұрсаңыз, өз еліңіздің деректерді қорғау органына да жүгінуге құқылысыз.

11. ОСЫ САЯСАТҚА ӨЗГЕРІСТЕР
11.1. Біз осы Құпиялылық саясатын мезгіл-мезгіл жаңартуымыз мүмкін. Жаңартылған нұсқа осы құжаттың басындағы қайта қаралған «Нұсқа» күнімен белгіленеді.
11.2. Елеулі өзгерістер туралы біз сізге Қосымша арқылы (мысалы, push-хабарлама немесе қосымша ішіндегі хабарлама арқылы) олардың күшіне енуіне дейін хабарлаймыз.
11.3. Өзгерістер күшіне енгеннен кейін Қосымшаны пайдалануды жалғастыру жаңартылған Саясатпен келісуіңізді білдіреді.

12. БАЙЛАНЫС
Егер сізде осы Құпиялылық саясатына немесе дербес деректеріңізге қатысты сұрақтар, ескертулер немесе сұраулар болса, бізге хабарласыңыз:
*   **Құпиялылық мәселелері бойынша:** contact@lupibu.com
*   **Жалпы қолдау:** contact@lupibu.com
*   **Оператор:** «Сариев» жеке кәсіпкері, ЖСН 920527300136, Қазақстан Республикасы
`,
  terms_en: `

TERMS OF USE
Version 1.1 dated 04.12.2026

1. GENERAL PROVISIONS
1.1. These Terms of Use (hereinafter — "Agreement") constitute a legally binding agreement between Individual Entrepreneur Sariyev (ИП Сариев, IIN 920527300136, Republic of Kazakhstan), the developer of the mobile application "Lupibu" (hereinafter — the "Developer", "We"; the application — the "App"), and you (hereinafter — "User").
1.2. By downloading, installing, or using the App, you agree to be bound by this Agreement. If you do not agree, do not use the App.
1.3. **Governing Law:** This Agreement is governed by the laws of the Republic of Kazakhstan.
1.4. You must have reached the age of majority in your country of residence to accept this Agreement.

2. LICENSE GRANT
2.1. We grant you a revocable, non-exclusive, non-transferable, limited license to use the App solely for your personal, non-commercial purposes strictly in accordance with the terms of this Agreement.
2.2. You agree not to reverse engineer, decompile, disassemble, or attempt to derive the source code of the App.

3. MEDICAL DISCLAIMER
3.1. **THE APP IS NOT A MEDICAL DEVICE AND IS NOT INTENDED TO REPLACE PROFESSIONAL MEDICAL JUDGMENT.**
3.2. The App provides information (sleep norms, schedule recommendations) for **informational and educational purposes only**.
3.3. The content provided by the App is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
3.4. While we reference reputable sources (e.g., WHO), medical protocols vary by region and change over time. We do not warrant that the information constitutes the most up-to-date medical standards.
3.5. **IF YOU THINK YOUR CHILD MAY HAVE A MEDICAL EMERGENCY, CALL YOUR DOCTOR OR EMERGENCY SERVICES IMMEDIATELY.** Do not rely on this App for immediate medical assistance.
3.6. Reliance on any information provided by the App is solely at your own risk.

4. USER ACCOUNTS
4.1. You are responsible for keeping access to your account secure. You sign in with your Apple ID; we do not store passwords.
4.2. You agree to accept responsibility for all activities that occur under your account.

5. INTELLECTUAL PROPERTY
5.1. The App and its original content (excluding content provided by users), features, and functionality are and will remain the exclusive property of the Developer and its licensors.

6. PRIVACY AND PERSONAL DATA
6.1. Your use of the App is also governed by our **Privacy Policy**, available in the App under Settings > Legal documents. The Privacy Policy describes in detail what data we collect, how we use it, who we share it with, and your rights.
6.2. By using the App, you acknowledge that you have read and understood the Privacy Policy.
6.3. If you are providing data about your child, you confirm that you are the parent or legal guardian and have the authority to consent on their behalf.

7. APPLE APP STORE REQUIREMENTS
If you downloaded the App from the Apple App Store, the following terms apply:
7.1. **Acknowledgement:** You and We acknowledge that this Agreement is concluded between You and Us only, and not with Apple. We, not Apple, are solely responsible for the App and the content thereof.
7.2. **Scope of License:** The license is limited to use on Apple-branded Products that you own or control, as permitted by the Apple Media Services Terms and Conditions.
7.3. **Maintenance and Support:** We are solely responsible for providing any maintenance and support services. Apple has no obligation to furnish any maintenance and support services with respect to the App.
7.4. **Warranty:** We are solely responsible for any product warranties. In the event of any failure of the App to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price.
7.5. **Product Claims:** We, not Apple, are responsible for addressing any claims relating to the App or your use of the App.
7.6. **Intellectual Property Rights:** In the event of any third party intellectual property infringement claim, We, not Apple, will be solely responsible.
7.7. **Third Party Beneficiary:** Apple and Apple's subsidiaries are third party beneficiaries of this Agreement.

8. SUBSCRIPTIONS AND PAYMENTS
8.1. **Lupibu Pro.** Using the App requires a paid subscription ("Lupibu Pro"). What the subscription includes is described in the App at the time of purchase.
8.2. **Pricing and Billing.** Current prices and subscription periods are displayed in the App prior to purchase and may vary by region and currency. All prices are shown inclusive of applicable taxes where required by law.
8.3. **Free Trial.** New subscribers may be offered a free trial period (typically 7 days). If you do not cancel before the trial ends, the subscription will automatically convert to a paid subscription and your Apple ID will be charged at the rate shown at the time of sign-up. Trial eligibility is determined by Apple and may be limited to one trial per Apple ID household.
8.4. **Auto-Renewal.** Subscriptions automatically renew for successive periods of the same length unless auto-renew is turned off at least 24 hours before the end of the current period. Your Apple ID will be charged for renewal within 24 hours before the end of the current period.
8.5. **Payment Processing.** All subscriptions are sold and billed by Apple through your Apple ID, subject to the Apple Media Services Terms and Conditions. We do not process, store, or have access to your payment card details.
8.6. **Managing and Cancelling Your Subscription.** You can manage or cancel your subscription at any time in iOS Settings → [your name] → Subscriptions. Cancellation takes effect at the end of the current billing period; you retain access to Pro features until then. **Deleting the App or deleting your Lupibu account does NOT cancel an active subscription** — you must cancel through Apple's subscription settings separately.
8.7. **Refunds.** All refund requests are handled by Apple under Apple's refund policy. To request a refund, visit reportaproblem.apple.com. We cannot issue refunds directly and have no control over Apple's refund decisions.
8.8. **Changes to Pricing and Features.** We may change subscription prices, plan structure, or the specific features included in Pro. For existing subscribers, material price increases will take effect only at the next renewal and will be communicated in advance as required by Apple.
8.9. **Family Sharing.** Where supported, subscriptions may be shared with members of your Apple Family Sharing group per Apple's rules. We do not control the availability or limits of Family Sharing.

9. LIMITATION OF LIABILITY
9.1. To the fullest extent permitted by applicable law, in no event will We be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the App.

10. CHANGES TO THIS AGREEMENT
10.1. We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
10.2. The current version and its date are shown at the top of this document.

11. CONTACT INFORMATION
Individual Entrepreneur Sariyev (ИП Сариев), IIN 920527300136, Republic of Kazakhstan.
For any questions regarding this Agreement, please contact us at: contact@lupibu.com
`,
  terms_ru: `

ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ
Версия 1.1 от 04.12.2026

1. ОБЩИЕ ПОЛОЖЕНИЯ
1.1. Настоящее Пользовательское соглашение (далее — «Соглашение») является юридически обязательным договором между ИП Сариевым (ИИН 920527300136, Республика Казахстан), разработчиком мобильного приложения «Lupibu» (далее — «Разработчик», «Мы»; приложение — «Приложение»), и вами (далее — «Пользователь»).
1.2. Скачивая, устанавливая или используя Приложение, вы соглашаетесь с условиями настоящего Соглашения. Если вы не согласны, не используйте Приложение.
1.3. **Применимое право:** Настоящее Соглашение регулируется законодательством Республики Казахстан.
1.4. Принять настоящее Соглашение может только лицо, достигшее совершеннолетия по законодательству страны своего проживания.

2. ЛИЦЕНЗИЯ
2.1. Мы предоставляем вам отзывную, неисключительную, непередаваемую, ограниченную лицензию на использование Приложения исключительно в личных некоммерческих целях в строгом соответствии с условиями настоящего Соглашения.
2.2. Вы обязуетесь не декомпилировать, не разбирать и не пытаться извлечь исходный код Приложения.

3. МЕДИЦИНСКИЙ ОТКАЗ
3.1. **ПРИЛОЖЕНИЕ НЕ ЯВЛЯЕТСЯ МЕДИЦИНСКИМ ИЗДЕЛИЕМ И НЕ ПРЕДНАЗНАЧЕНО ДЛЯ ЗАМЕНЫ ПРОФЕССИОНАЛЬНОГО МЕДИЦИНСКОГО СУЖДЕНИЯ.**
3.2. Приложение предоставляет информацию (нормы сна, рекомендации по режиму) **исключительно в информационных и образовательных целях**.
3.3. Контент, предоставляемый Приложением, не предназначен для замены профессиональной медицинской консультации, диагностики или лечения. Всегда обращайтесь к врачу или другому квалифицированному специалисту с любыми вопросами о состоянии здоровья.
3.4. Хотя мы ссылаемся на авторитетные источники (ВОЗ и др.), медицинские протоколы могут отличаться в зависимости от региона и меняться со временем. Мы не гарантируем, что информация является самым актуальным медицинским стандартом.
3.5. **ЕСЛИ ВЫ СЧИТАЕТЕ, ЧТО У РЕБЕНКА ВОЗНИКЛА КРИТИЧЕСКАЯ СИТУАЦИЯ, НЕМЕДЛЕННО ВЫЗОВИТЕ ВРАЧА ИЛИ СКОРУЮ ПОМОЩЬ.** Не полагайтесь на Приложение для получения неотложной помощи.
3.6. Использование любой информации, предоставленной Приложением, осуществляется исключительно на ваш страх и риск.

4. АККАУНТ ПОЛЬЗОВАТЕЛЯ
4.1. Вы несете ответственность за безопасность доступа к вашему аккаунту. Вход выполняется через Apple ID; пароли мы не храним.
4.2. Вы соглашаетесь принять на себя ответственность за все действия, происходящие под вашим аккаунтом.

5. ИНТЕЛЛЕКТУАЛЬНАЯ СОБСТВЕННОСТЬ
5.1. Приложение и его оригинальный контент (за исключением контента, предоставленного пользователями), функции и функциональность являются и останутся исключительной собственностью Разработчика и его лицензиаров.

6. КОНФИДЕНЦИАЛЬНОСТЬ И ПЕРСОНАЛЬНЫЕ ДАННЫЕ
6.1. Использование Приложения также регулируется нашей **Политикой конфиденциальности**, доступной в Приложении в разделе Настройки > Юридические документы. Политика конфиденциальности подробно описывает, какие данные мы собираем, как их используем, кому передаём и какие у вас права.
6.2. Используя Приложение, вы подтверждаете, что ознакомились с Политикой конфиденциальности.
6.3. Если вы предоставляете данные о своём ребёнке, вы подтверждаете, что являетесь родителем или законным опекуном и имеете право давать согласие от его имени.

7. ТРЕБОВАНИЯ APPLE APP STORE
Если вы загрузили Приложение из Apple App Store, применяются следующие условия:
7.1. **Подтверждение:** Вы и Мы подтверждаем, что настоящее Соглашение заключено только между Вами и Нами, а не с Apple. Мы, а не Apple, несем полную ответственность за Приложение и его контент.
7.2. **Объем лицензии:** Лицензия ограничена использованием Приложения на продуктах Apple, которыми вы владеете или управляете, в соответствии с Правилами использования Apple Media Services.
7.3. **Обслуживание и поддержка:** Мы несем полную ответственность за предоставление услуг по обслуживанию и поддержке. Apple не обязана предоставлять какие-либо услуги по обслуживанию и поддержке Приложения.
7.4. **Гарантия:** Мы несем ответственность за любые гарантии продукта. В случае несоответствия Приложения гарантии, вы можете уведомить Apple, и Apple вернет вам стоимость покупки.
7.5. **Претензии по продукту:** Мы, а не Apple, несем ответственность за рассмотрение любых претензий, касающихся Приложения.
7.6. **Интеллектуальная собственность:** В случае претензий третьих лиц о нарушении интеллектуальных прав, Мы, а не Apple, будем нести исключительную ответственность.
7.7. **Сторонний бенефициар:** Apple и дочерние компании Apple являются сторонними бенефициарами настоящего Соглашения.

8. ПОДПИСКИ И ПЛАТЕЖИ
8.1. **Lupibu Pro.** Для использования Приложения необходима платная подписка («Lupibu Pro»). Что входит в подписку, описано в Приложении на момент покупки.
8.2. **Цена и биллинг.** Актуальные цены и сроки подписки отображаются в Приложении до совершения покупки и могут отличаться в зависимости от региона и валюты. Все цены указаны с учётом применимых налогов, если это требуется законодательством.
8.3. **Бесплатный пробный период.** Новым подписчикам может быть предложен бесплатный пробный период (как правило, 7 дней). Если вы не отмените подписку до окончания пробного периода, она автоматически перейдёт в платную, и оплата будет списана с вашего Apple ID по цене, действовавшей на момент оформления. Право на пробный период определяется Apple и может быть ограничено одним триалом на семью Apple ID.
8.4. **Автопродление.** Подписки автоматически продлеваются на последующие периоды той же продолжительности, если автопродление не отключено как минимум за 24 часа до окончания текущего периода. Оплата за продление списывается с Apple ID в течение 24 часов до окончания текущего периода.
8.5. **Обработка платежей.** Все подписки продаются и биллингуются Apple через ваш Apple ID в соответствии с Правилами Apple Media Services. Мы не обрабатываем, не храним и не имеем доступа к данным вашей платёжной карты.
8.6. **Управление и отмена подписки.** Вы можете управлять подпиской или отменить её в любое время в «Настройки iOS» → [ваше имя] → «Подписки». Отмена вступает в силу по окончании текущего платёжного периода; доступ к Pro-функциям сохраняется до этого момента. **Удаление Приложения или удаление аккаунта Lupibu НЕ отменяет активную подписку** — её необходимо отменить отдельно в настройках подписок Apple.
8.7. **Возвраты.** Все заявки на возврат обрабатываются Apple в соответствии с политикой возвратов Apple. Чтобы запросить возврат, перейдите на reportaproblem.apple.com. Мы не можем производить возвраты напрямую и не влияем на решения Apple.
8.8. **Изменение цен и состава функций.** Мы можем изменять цены подписки, структуру тарифов или состав Pro-функций. Для действующих подписчиков существенные повышения цен вступают в силу только со следующего продления и сообщаются заранее в соответствии с требованиями Apple.
8.9. **Семейный доступ.** Там, где это поддерживается, подписка может быть доступна участникам группы «Семейный доступ» Apple в соответствии с правилами Apple. Мы не контролируем доступность и ограничения «Семейного доступа».

9. ОГРАНИЧЕНИЕ ОТВЕТСТВЕННОСТИ
9.1. В максимальной степени, разрешенной законом, Мы не несем ответственности за любые косвенные, случайные или штрафные убытки, включая упущенную выгоду или потерю данных, возникшие в результате использования Приложения.

10. ИЗМЕНЕНИЯ СОГЛАШЕНИЯ
10.1. Мы оставляем за собой право по своему усмотрению изменять или заменять настоящие Условия в любое время.
10.2. Действующая версия и её дата указаны в начале документа.

11. КОНТАКТЫ
ИП Сариев, ИИН 920527300136, Республика Казахстан.
По вопросам, касающимся настоящего Соглашения, свяжитесь с нами: contact@lupibu.com
`,
  terms_kk: `

ПАЙДАЛАНУ ШАРТТАРЫ
Нұсқа 1.1, 04.12.2026 ж.

1. ЖАЛПЫ ЕРЕЖЕЛЕР
1.1. Осы Пайдалану шарттары (бұдан әрі — «Келісім») «Lupibu» мобильді қосымшасының әзірлеушісі «Сариев» жеке кәсіпкері (ЖСН 920527300136, Қазақстан Республикасы; бұдан әрі — «Әзірлеуші», «Біз»; қосымша — «Қосымша») мен сіз (бұдан әрі — «Пайдаланушы») арасындағы заңды күші бар шарт болып табылады.
1.2. Қосымшаны жүктеп алу, орнату немесе пайдалану арқылы сіз осы Келісім шарттарымен келісесіз. Егер келіспесеңіз, Қосымшаны пайдаланбаңыз.
1.3. **Қолданылатын құқық:** Осы Келісім Қазақстан Республикасының заңнамасымен реттеледі.
1.4. Осы Келісімді тұратын елінің заңнамасы бойынша кәмелетке толған адам ғана қабылдай алады.

2. ЛИЦЕНЗИЯ
2.1. Біз сізге Қосымшаны тек жеке коммерциялық емес мақсаттарда, осы Келісім шарттарына қатаң сәйкес пайдалануға шектеулі, айрықша емес, берілмейтін лицензия береміз.
2.2. Сіз Қосымшаның бастапқы кодын декомпиляцияламауға, бөлшектемеуге және алуға тырыспауға міндеттенесіз.

3. МЕДИЦИНАЛЫҚ БАС ТАРТУ
3.1. **ҚОСЫМША МЕДИЦИНАЛЫҚ БҰЙЫМ БОЛЫП ТАБЫЛМАЙДЫ ЖӘНЕ КӘСІБИ МЕДИЦИНАЛЫҚ ПІКІРДІ АЛМАСТЫРУҒА АРНАЛМАҒАН.**
3.2. Қосымша ақпаратты (ұйқы нормалары, режим бойынша ұсыныстар) **тек ақпараттық және танымдық мақсаттарда** ұсынады.
3.3. Қосымша ұсынатын мазмұн кәсіби медициналық кеңесті, диагностиканы немесе емдеуді алмастыруға арналмаған. Денсаулық жағдайына қатысты сұрақтар бойынша әрқашан дәрігерге немесе басқа білікті маманға жүгініңіз.
3.4. Біз беделді көздерге (ДДСҰ және т.б.) сілтеме жасасақ та, медициналық хаттамалар аймаққа байланысты өзгешеленуі мүмкін. Біз ақпараттың ең өзекті медициналық стандарт екендігіне кепілдік бермейміз.
3.5. **ЕГЕР БАЛАҢЫЗ ШҰҒЫЛ ЖАҒДАЙДА ДЕП ОЙЛАСАҢЫЗ, ДЕРЕУ ДӘРІГЕРГЕ НЕМЕСЕ ЖЕДЕЛ ЖӘРДЕМГЕ ХАБАРЛАСЫҢЫЗ.** Шұғыл көмек алу үшін Қосымшаға сенбеңіз.
3.6. Қосымша ұсынған кез келген ақпаратты пайдалану тек сіздің тәуекеліңізбен жүзеге асырылады.

4. ПАЙДАЛАНУШЫ АККАУНТЫ
4.1. Аккаунтыңызға кіруді қорғау үшін сіз жауап бересіз. Кіру Apple ID арқылы жүзеге асырылады; біз құпия сөздерді сақтамаймыз.
4.2. Сіз өз аккаунтыңызбен жасалған барлық әрекеттер үшін жауапкершілікті қабылдауға келісесіз.

5. ЗИЯТКЕРЛІК МЕНШІК
5.1. Қосымша және оның түпнұсқалық мазмұны, мүмкіндіктері мен функционалдығы Әзірлеушінің және оның лицензиарларының айрықша меншігі болып табылады.

6. ҚҰПИЯЛЫЛЫҚ ЖӘНЕ ДЕРБЕС ДЕРЕКТЕР
6.1. Қосымшаны пайдалану біздің **Құпиялылық саясатымызбен** де реттеледі, ол Қосымшада Баптаулар > Заң құжаттары бөлімінде қолжетімді. Құпиялылық саясаты біз қандай деректерді жинайтынымызды, оларды қалай пайдаланатынымызды, кімге беретінімізді және сіздің құқықтарыңызды толық сипаттайды.
6.2. Қосымшаны пайдалана отырып, сіз Құпиялылық саясатымен танысқаныңызды растайсыз.
6.3. Егер сіз балаңыз туралы деректер ұсынсаңыз, сіз ата-ана немесе заңды қамқоршы екеніңізді және оның атынан келісім беруге құқылы екеніңізді растайсыз.

7. APPLE APP STORE ТАЛАПТАРЫ
Егер сіз Қосымшаны Apple App Store дүкенінен жүктеп алсаңыз:
7.1. **Растау:** Осы Келісім тек Сіз бен Біздің арамызда жасалған, Apple-мен емес. Қосымша мен оның мазмұны үшін Біз жауаптымыз.
7.2. **Лицензия көлемі:** Лицензия Apple Media Services ережелеріне сәйкес сіз иелік ететін Apple өнімдерінде пайдаланумен шектеледі.
7.3. **Қызмет көрсету және қолдау:** Қызмет көрсету бойынша жауапкершілік толығымен Бізде. Apple Қосымшаға қатысты қызмет көрсетуге міндетті емес.
7.4. **Кепілдік:** Өнім кепілдіктері үшін Біз жауаптымыз. Қосымша кепілдікке сәйкес келмеген жағдайда Apple сауда бағасын қайтарады.
7.5. **Претензиялар:** Қосымшаға қатысты кез келген претензияларды Apple емес, Біз қарастырамыз.
7.6. **Зияткерлік меншік:** Зияткерлік құқықтардың бұзылуы туралы талаптар үшін Apple емес, Біз жауаптымыз.
7.7. **Үшінші тарап бенефициары:** Apple және оның еншілес компаниялары осы Келісімнің үшінші тарап бенефициарлары болып табылады.

8. ЖАЗЫЛЫМДАР МЕН ТӨЛЕМДЕР
8.1. **Lupibu Pro.** Қосымшаны пайдалану үшін ақылы жазылым («Lupibu Pro») қажет. Жазылымға не кіретіні сатып алу сәтінде Қосымшада сипатталған.
8.2. **Баға және төлем.** Ағымдағы бағалар мен жазылым мерзімдері сатып алғанға дейін Қосымшада көрсетіледі және аймаққа, валютаға байланысты өзгеше болуы мүмкін. Барлық бағалар заңнама талап етсе, қолданылатын салықтарды қоса көрсетілген.
8.3. **Тегін сынақ мерзімі.** Жаңа жазылушыларға тегін сынақ мерзімі ұсынылуы мүмкін (әдетте 7 күн). Егер сіз сынақ мерзімі аяқталғанға дейін жазылымды тоқтатпасаңыз, ол автоматты түрде ақылы жазылымға ауысады және тіркелу сәтіндегі бағамен Apple ID-дан ақы алынады. Сынақ мерзіміне құқық Apple-мен анықталады және бір Apple ID отбасына бір сынақпен шектелуі мүмкін.
8.4. **Автоматты түрде жаңарту.** Жазылымдар ағымдағы мерзімнің аяқталуына дейін кемінде 24 сағат бұрын автоматты жаңарту сөндірілмесе, бір ұзақтықтағы келесі кезеңдерге автоматты түрде жаңартылады. Ағымдағы мерзімнің аяқталуына дейін 24 сағат ішінде жаңарту үшін төлем Apple ID-дан алынады.
8.5. **Төлемді өңдеу.** Барлық жазылымдар Apple Media Services ережелеріне сәйкес Apple арқылы Apple ID-ыңыз бойынша сатылады және биллингтенеді. Біз сіздің төлем картаңыздың деректерін өңдемейміз, сақтамаймыз және оған қол жеткізе алмаймыз.
8.6. **Жазылымды басқару және тоқтату.** Жазылымды кез келген уақытта «iOS Баптаулары» → [сіздің атыңыз] → «Жазылымдар» арқылы басқара немесе тоқтата аласыз. Тоқтату ағымдағы төлем кезеңі аяқталғанда күшіне енеді; сол сәтке дейін Pro-функциялар қолжетімді болып қалады. **Қосымшаны немесе Lupibu аккаунтын жою белсенді жазылымды тоқтатпайды** — оны Apple жазылым баптауларында бөлек тоқтату қажет.
8.7. **Қаражатты қайтару.** Барлық қаражатты қайтару сұраулары Apple-дің қайтару саясатына сәйкес Apple арқылы өңделеді. Қаражатты қайтаруды сұрау үшін reportaproblem.apple.com сайтына кіріңіз. Біз қаражатты тікелей қайтара алмаймыз және Apple-дің шешіміне әсер ете алмаймыз.
8.8. **Баға мен функциялар құрамының өзгеруі.** Біз жазылым бағаларын, тарифтер құрылымын немесе Pro функцияларының құрамын өзгерте аламыз. Әрекетті жазылушылар үшін елеулі баға өсуі тек келесі жаңартудан күшіне енеді және Apple талаптарына сай алдын ала хабарланады.
8.9. **Отбасылық қолжетімділік.** Қолдау көрсетілген жағдайларда жазылым Apple-дің «Family Sharing» тобы мүшелеріне Apple ережелеріне сәйкес қолжетімді болуы мүмкін. «Family Sharing» қолжетімділігі мен шектеулерін біз бақыламаймыз.

9. ЖАУАПКЕРШІЛІКТІ ШЕКТЕУ
9.1. Заңмен рұқсат етілген максималды дәрежеде, Біз Қосымшаны пайдаланудан туындаған кез келген жанама, кездейсоқ немесе айыппұлдық шығындар үшін жауап бермейміз.

10. КЕЛІСІМНІҢ ӨЗГЕРУІ
10.1. Біз кез келген уақытта осы Шарттарды өзгерту немесе ауыстыру құқығын өзімізде қалдырамыз.
10.2. Қолданыстағы нұсқа мен оның күні құжаттың басында көрсетілген.

11. БАЙЛАНЫС
«Сариев» жеке кәсіпкері, ЖСН 920527300136, Қазақстан Республикасы.
Осы Келісімге қатысты сұрақтар бойынша бізге жазыңыз: contact@lupibu.com
`,
  disclaimer_en: `

MEDICAL DISCLAIMER

1. NOT A MEDICAL DEVICE
**THIS APP IS NOT A MEDICAL DEVICE AND IS NOT INTENDED TO REPLACE PROFESSIONAL MEDICAL JUDGMENT.**
The Lupibu application provides information (sleep norms, schedule recommendations) for **informational and educational purposes only**.

2. NO PROFESSIONAL ADVICE
The content provided by this App, including text, graphics, and AI-generated recommendations, is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

3. ACCURACY OF DATA
While we reference reputable sources (e.g., WHO), medical protocols vary by region and change over time. We do not warrant that the information constitutes the most up-to-date medical standards.

4. EMERGENCY
**IF YOU THINK YOUR CHILD MAY HAVE A MEDICAL EMERGENCY, CALL YOUR DOCTOR OR EMERGENCY SERVICES IMMEDIATELY.** Do not rely on this App for immediate medical assistance.

5. LIMITATION OF LIABILITY
Reliance on any information provided by the App is solely at your own risk. The Developer is not responsible or liable for any advice, course of treatment, diagnosis or any other information, services or products that you obtain through the use of this App.
`,
  disclaimer_ru: `

МЕДИЦИНСКИЙ ОТКАЗ (DISCLAIMER)

1. НЕ ЯВЛЯЕТСЯ МЕДИЦИНСКИМ ИЗДЕЛИЕМ
**ДАННОЕ ПРИЛОЖЕНИЕ НЕ ЯВЛЯЕТСЯ МЕДИЦИНСКИМ ИЗДЕЛИЕМ И НЕ ПРЕДНАЗНАЧЕНО ДЛЯ ЗАМЕНЫ ПРОФЕССИОНАЛЬНОГО МЕДИЦИНСКОГО СУЖДЕНИЯ.**
Приложение Lupibu предоставляет информацию (нормы сна, рекомендации по режиму) **исключительно в информационных и образовательных целях**.

2. ОТСУТСТВИЕ ПРОФЕССИОНАЛЬНЫХ КОНСУЛЬТАЦИЙ
Контент, предоставляемый Приложением, включая текст, графику и рекомендации AI-ассистента, не предназначен для замены профессиональной медицинской консультации, диагностики или лечения. Всегда обращайтесь к врачу или другому квалифицированному специалисту с любыми вопросами о состоянии здоровья.

3. ТОЧНОСТЬ ДАННЫХ
Хотя мы ссылаемся на авторитетные источники (ВОЗ и др.), медицинские протоколы могут отличаться в зависимости от региона и меняться со временем. Мы не гарантируем, что информация является самым актуальным медицинским стандартом.

4. ЭКСТРЕННЫЕ СЛУЧАИ
**ЕСЛИ ВЫ СЧИТАЕТЕ, ЧТО У РЕБЕНКА ВОЗНИКЛА КРИТИЧЕСКАЯ СИТУАЦИЯ, НЕМЕДЛЕННО ВЫЗОВИТЕ ВРАЧА ИЛИ СКОРУЮ ПОМОЩЬ.** Не полагайтесь на Приложение для получения неотложной помощи.

5. ОГРАНИЧЕНИЕ ОТВЕТСТВЕННОСТИ
Использование любой информации, предоставленной Приложением, осуществляется исключительно на ваш страх и риск. Разработчик не несет ответственности за любые советы, курс лечения, диагноз или любую другую информацию, услуги или продукты, полученные с помощью этого Приложения.
`,
  disclaimer_kk: `

МЕДИЦИНАЛЫҚ ЖАУАПКЕРШІЛІКТЕН БАС ТАРТУ (DISCLAIMER)

1. МЕДИЦИНАЛЫҚ БҰЙЫМ ЕМЕС
**БҰЛ ҚОСЫМША МЕДИЦИНАЛЫҚ БҰЙЫМ БОЛЫП ТАБЫЛМАЙДЫ ЖӘНЕ КӘСІБИ МЕДИЦИНАЛЫҚ ПІКІРДІ АЛМАСТЫРУҒА АРНАЛМАҒАН.**
Lupibu қосымшасы ақпаратты (ұйқы нормалары, режим бойынша ұсыныстар) **тек ақпараттық және танымдық мақсаттарда** ұсынады.

2. КӘСІБИ КЕҢЕСТІҢ БОЛМАУЫ
Қосымша ұсынатын мазмұн (мәтін, графика, AI-көмекшінің ұсыныстары) кәсіби медициналық кеңесті, диагностиканы немесе емдеуді алмастыруға арналмаған. Денсаулық жағдайына қатысты сұрақтар бойынша әрқашан дәрігерге немесе басқа білікті маманға жүгініңіз.

3. ДЕРЕКТЕРДІҢ ДӘЛДІГІ
Біз беделді көздерге (ДДСҰ және т.б.) сілтеме жасасақ та, медициналық хаттамалар аймаққа байланысты өзгешеленуі және уақыт өте келе өзгеруі мүмкін. Біз ақпараттың ең өзекті медициналық стандарт екендігіне кепілдік бермейміз.

4. ШҰҒЫЛ ЖАҒДАЙЛАР
**ЕГЕР БАЛАҢЫЗ ШҰҒЫЛ ЖАҒДАЙДА ДЕП ОЙЛАСАҢЫЗ, ДЕРЕУ ДӘРІГЕРГЕ НЕМЕСЕ ЖЕДЕЛ ЖӘРДЕМГЕ ХАБАРЛАСЫҢЫЗ.** Шұғыл көмек алу үшін Қосымшаға сенбеңіз.

5. ЖАУАПКЕРШІЛІКТІ ШЕКТЕУ
Қосымша ұсынған кез келген ақпаратты пайдалану тек сіздің тәуекеліңізбен жүзеге асырылады. Әзірлеуші осы Қосымша арқылы алынған кеңестер, емдеу курсы, диагноз немесе кез келген басқа ақпарат, қызметтер немесе өнімдер үшін жауап бермейді.
`,
  data_consent_en: `

DATA PROCESSING CONSENT

Version 1.1 — 04.12.2026

1. CONSENT GRANT
I hereby grant my explicit consent to Individual Entrepreneur Sariyev (ИП Сариев), IIN 920527300136, Republic of Kazakhstan, the developer of the "Lupibu" application (hereinafter — the "Operator"), to collect, process and store my personal data and the personal data of my child, as described in this document. I confirm that I am the child's parent or legal guardian.

2. LEGAL BASIS
This consent is given pursuant to the Law of the Republic of Kazakhstan "On Personal Data and their Protection" and constitutes specific, informed, and unambiguous consent to the processing of personal data. It is valid until I withdraw it or delete my account.

**Health data.** I expressly consent to the processing of my child's health data that I enter in the App: symptoms, medications with the doses I enter, vaccinations and doctor visits.

**AI processing.** I expressly consent to the processing of my data by Google Gemini AI / Vertex AI (Google LLC) for the AI chat and voice input. With each question, the Operator sends to Google: the child's name, age and sex; the child's entries from the last 30 days with my notes on them; every health entry ever logged; my "About the child" note; the goals I chose at sign-up; the country set on my phone; and the latest messages of the conversation. The child's date of birth, photos and my contact details are not sent. Voice recordings are sent for transcription into the text of my chat message and are not stored after transcription. Google may process these requests in any of its regions, including the United States. AI outputs are informational only and do not replace medical advice.

3. CATEGORIES OF PERSONAL DATA
I authorize the processing of the following categories of data:

**Parent data:**
*   Name (obtained via Apple Sign-In)
*   Email address (obtained via Apple Sign-In; may be an Apple private relay address)
*   Apple ID identifier (for authentication)
*   Subscription status and purchase history (received from Apple through RevenueCat)
*   My promo codes; whose promo code I entered, and the start of my trial, my first payment, a refund or the end of my trial after entering it

**Child data:**
*   Name, date of birth, gender

**Activity data:**
*   Sleep entries (start time, end time, quality rating)
*   Feeding entries (type: breast/bottle/solid food, timestamps, notes)
*   Other entries: diaper changes, walks, doctor visits, medications, vaccination records, symptoms, massage, custom entries (timestamps, optional notes)
*   AI chat conversations (my messages, the answers, and the answers I save)

**Photo data:**
*   Photos attached to entries by the parent. A single photo can be attached to any entry. Photos are uploaded to and stored in Google Cloud Storage.

**Voice data:**
*   Voice recordings of the parent, used solely to transcribe them into the text of a message to the AI chat. Audio recordings are not stored; only the resulting text is retained.

**Technical data:**
*   Device type and operating system version
*   Crash reports and error logs
*   Push notification tokens
*   Usage analytics (screen views, feature interactions, the type of an entry created but not its content), linked to a pseudonymous user ID

4. PURPOSES OF PROCESSING
The data is processed for the following purposes:
*   Creating and maintaining a digital diary of the child's daily routines
*   Providing personalized sleep analytics and recommendations
*   AI chat for answering questions based on logged data, with voice input
*   Sending push notifications (sleep reminders, daily tips)
*   Managing the subscription and promo codes
*   Improving app stability and performance (crash analysis)
*   Analyzing usage patterns to improve the product

5. THIRD-PARTY DATA PROCESSORS
The Operator engages the following third parties for data processing:

| Processor | Purpose | Server Location |
|---|---|---|
| Google Cloud Platform | Database hosting, backend infrastructure, photo storage | European Union (Warsaw, Poland — \`europe-central2\`) |
| Firebase Authentication (Google) | User authentication | United States |
| Google Gemini AI / Vertex AI | AI chat, voice transcription | Any Google region, including the United States |
| PostHog | Product analytics | United States |
| Sentry | Crash reporting, error monitoring, sampled session replay (masked text and images) | European Union (Frankfurt, Germany) |
| RevenueCat | Subscription management, Apple Search Ads attribution | United States |
| Apple Push Notification service | Delivering push notifications | United States |
| Google Workspace (Gmail) | Emails from contact@lupibu.com | Global (Google infrastructure) |
| Telegram Bot API | In-app feedback delivery to support team | Global (Telegram infrastructure) |

Data is transmitted to these processors solely for the stated purposes and in compliance with applicable data protection agreements.

6. CROSS-BORDER DATA TRANSFER
I explicitly consent to the cross-border transfer of the above data outside the Republic of Kazakhstan: to Poland and Germany (European Union), to the United States, and through the global infrastructure of Google and Telegram, as specified in Section 5. I understand that some of these countries may not be recognized as ensuring adequate protection of personal data under the law of the Republic of Kazakhstan.

7. DATA RETENTION
Personal data is retained for the duration of account existence. When I delete my account, my data and my child's data are deleted from the Operator's servers within minutes of the request. AI chat messages are kept for at most 90 days, and only the newest 200 messages per child are kept; an answer I save is kept until I remove it. Analytics data and crash reports are kept by the processors for the periods stated in the Privacy Policy.

8. RIGHTS OF THE DATA SUBJECT
I have the right to:
*   Access my personal data held by the Operator
*   Request correction of inaccurate data
*   Withdraw this consent at any time
*   Request deletion of all my data

Withdrawal of consent is effected by deleting my account via the "Delete account" function in the App settings, or by writing to contact@lupibu.com. I understand that withdrawal of consent will result in the irreversible deletion of all data and the inability to continue using the App.

9. ELECTRONIC SIGNATURE
Signing in with Apple on the screen that states "By continuing, you agree to our Terms of Use and Data Processing Consent" constitutes my **Simple Electronic Signature** and has the same legal effect as a handwritten signature, in accordance with the Law of the Republic of Kazakhstan "On Electronic Document and Electronic Digital Signature."
`,
  data_consent_ru: `

СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ

Версия 1.1 — 04.12.2026

1. ПРЕДОСТАВЛЕНИЕ СОГЛАСИЯ
Настоящим я даю свое явное согласие ИП Сариеву (ИИН 920527300136, Республика Казахстан), разработчику приложения «Lupibu» (далее — «Оператор»), на сбор, обработку и хранение моих персональных данных и персональных данных моего ребенка в объеме, описанном в настоящем документе. Я подтверждаю, что являюсь родителем или законным представителем ребенка.

2. ПРАВОВЫЕ ОСНОВАНИЯ
Настоящее согласие дается в соответствии с Законом Республики Казахстан «О персональных данных и их защите» и является конкретным, информированным и сознательным согласием на обработку персональных данных. Согласие действует до его отзыва или удаления аккаунта.

**Данные о здоровье.** Я даю явное согласие на обработку данных о здоровье моего ребенка, которые я вношу в Приложение: симптомов, лекарств с указанными мной дозами, прививок и визитов к врачу.

**Обработка с помощью AI.** Я даю явное согласие на обработку моих данных сервисами Google Gemini AI / Vertex AI (Google LLC) для работы AI чата и голосового ввода. С каждым вопросом Оператор передает в Google: имя, возраст и пол ребенка; записи ребенка за последние 30 дней с моими заметками к ним; все записи о здоровье за все время; мою заметку «О ребенке»; цели, выбранные мной при регистрации; страну, указанную в настройках моего телефона; последние сообщения переписки. Дата рождения ребенка, фотографии и мои контактные данные не передаются. Голосовые записи передаются для расшифровки в текст моего сообщения в чат и не сохраняются после расшифровки. Google может обрабатывать эти запросы в любом из своих регионов, включая США. Ответы AI носят информационный характер и не заменяют медицинскую консультацию.

3. КАТЕГОРИИ ПЕРСОНАЛЬНЫХ ДАННЫХ
Я разрешаю обработку следующих категорий данных:

**Данные родителя:**
*   Имя (полученное через Apple Sign-In)
*   Адрес электронной почты (полученный через Apple Sign-In; может быть приватным релеем Apple)
*   Идентификатор Apple ID (для аутентификации)
*   Статус подписки и история покупок (получаемые от Apple через RevenueCat)
*   Мои промокоды; чей промокод я ввел, а также начало пробного периода, первая оплата, возврат или окончание пробного периода после его ввода

**Данные ребенка:**
*   Имя, дата рождения, пол

**Данные об активности:**
*   Записи о сне (время начала, время окончания, оценка качества)
*   Записи о кормлении (тип: грудное/бутылочка/прикорм, время, заметки)
*   Прочие записи: смена подгузника, прогулки, визиты к врачу, приём лекарств, вакцинация, симптомы, массаж, пользовательские записи (время, необязательные заметки)
*   Переписка в AI чате (мои сообщения, ответы и сохраненные мной ответы)

**Фотографии:**
*   Фотографии, прикрепляемые родителем к записям. К любой записи можно прикрепить одну фотографию. Фотографии загружаются и хранятся в Google Cloud Storage.

**Голосовые данные:**
*   Голосовые записи родителя, используемые исключительно для расшифровки в текст сообщения в AI чат. Аудиозаписи не сохраняются, хранится только полученный текст.

**Технические данные:**
*   Тип устройства и версия операционной системы
*   Отчеты о сбоях и журналы ошибок
*   Токены push-уведомлений
*   Аналитика использования (просмотры экранов, взаимодействие с функциями, тип созданной записи без ее содержания), связанная с псевдонимным идентификатором пользователя

4. ЦЕЛИ ОБРАБОТКИ
Данные обрабатываются для следующих целей:
*   Создание и ведение цифрового дневника режима дня ребенка
*   Предоставление персонализированной аналитики сна и рекомендаций
*   AI чат для ответов на вопросы на основе внесенных данных, с голосовым вводом
*   Отправка push-уведомлений (напоминания о сне, ежедневные советы)
*   Управление подпиской и промокодами
*   Повышение стабильности и производительности приложения (анализ сбоев)
*   Анализ паттернов использования для улучшения продукта

5. ТРЕТЬИ ЛИЦА — ОБРАБОТЧИКИ ДАННЫХ
Оператор привлекает следующих третьих лиц для обработки данных:

| Обработчик | Назначение | Расположение серверов |
|---|---|---|
| Google Cloud Platform | Хостинг базы данных, серверная инфраструктура, хранение фотографий | Европейский Союз (Варшава, Польша — \`europe-central2\`) |
| Firebase Authentication (Google) | Аутентификация пользователей | США |
| Google Gemini AI / Vertex AI | AI чат, расшифровка голоса | Любой регион Google, включая США |
| PostHog | Продуктовая аналитика | США |
| Sentry | Мониторинг сбоев и ошибок, выборочное воспроизведение сессий (с маскировкой текста и изображений) | Европейский Союз (Франкфурт, Германия) |
| RevenueCat | Управление подпиской, атрибуция Apple Search Ads | США |
| Apple Push Notification service | Доставка push-уведомлений | США |
| Google Workspace (Gmail) | Письма с адреса contact@lupibu.com | Глобально (инфраструктура Google) |
| Telegram Bot API | Доставка обратной связи из приложения в службу поддержки | Глобально (инфраструктура Telegram) |

Данные передаются указанным обработчикам исключительно для заявленных целей и в соответствии с действующими соглашениями о защите данных.

6. ТРАНСГРАНИЧНАЯ ПЕРЕДАЧА ДАННЫХ
Я выражаю явное согласие на трансграничную передачу указанных данных за пределы Республики Казахстан: в Польшу и Германию (Европейский Союз), в США, а также через глобальную инфраструктуру Google и Telegram, как указано в разделе 5. Я понимаю, что некоторые из этих стран могут не признаваться обеспечивающими защиту персональных данных по законодательству Республики Казахстан.

7. СРОКИ ХРАНЕНИЯ
Персональные данные хранятся в течение всего периода существования учетной записи. При удалении аккаунта мои данные и данные моего ребенка удаляются с серверов Оператора в течение нескольких минут после запроса. Сообщения AI чата хранятся не более 90 дней, и хранятся только 200 последних сообщений на ребенка; сохраненный мной ответ хранится, пока я его не удалю. Данные аналитики и отчеты о сбоях хранятся у обработчиков в сроки, указанные в Политике конфиденциальности.

8. ПРАВА СУБЪЕКТА ДАННЫХ
Я имею право:
*   Получить доступ к моим персональным данным, хранящимся у Оператора
*   Потребовать исправления неточных данных
*   Отозвать настоящее согласие в любой момент
*   Потребовать удаления всех моих данных

Отзыв согласия осуществляется путем удаления аккаунта через функцию «Удалить аккаунт» в настройках Приложения или письмом на contact@lupibu.com. Я понимаю, что отзыв согласия повлечет за собой безвозвратное удаление всех данных и невозможность дальнейшего использования Приложения.

9. ЭЛЕКТРОННАЯ ПОДПИСЬ
Вход через Apple на экране с текстом «Продолжая, Вы принимаете Пользовательское соглашение и Согласие на обработку данных» является моей **Простой электронной подписью** и имеет ту же юридическую силу, что и собственноручная подпись, в соответствии с Законом Республики Казахстан «Об электронном документе и электронной цифровой подписи».
`,
  data_consent_kk: `

ДЕРБЕС ДЕРЕКТЕРДІ ӨҢДЕУГЕ КЕЛІСІМ

Нұсқа 1.1 — 04.12.2026

1. КЕЛІСІМ БЕРУ
Осы арқылы мен «Lupibu» қосымшасының әзірлеушісі «Сариев» жеке кәсіпкеріне (ЖСН 920527300136, Қазақстан Республикасы; бұдан әрі — «Оператор») менің дербес деректерімді және баламның дербес деректерін осы құжатта сипатталған көлемде жинауға, өңдеуге және сақтауға нақты келісімімді беремін. Мен баланың ата-анасы немесе заңды өкілі екенімді растаймын.

2. ҚҰҚЫҚТЫҚ НЕГІЗДЕР
Бұл келісім Қазақстан Республикасының «Дербес деректер және оларды қорғау туралы» Заңына сәйкес беріледі және дербес деректерді өңдеуге нақты, хабардар етілген және саналы келісім болып табылады. Бұл келісім мен оны қайтарып алғанға немесе аккаунтымды жойғанға дейін күшінде болады.

**Денсаулық деректері.** Мен Қосымшаға енгізетін баламның денсаулығы туралы деректерді өңдеуге айқын келісімімді беремін: белгілер, мен көрсеткен мөлшерімен дәрілер, екпелер және дәрігерге бару.

**AI арқылы өңдеу.** Мен AI чат пен дауыстық енгізудің жұмысы үшін деректерімді Google Gemini AI / Vertex AI (Google LLC) арқылы өңдеуге айқын келісімімді беремін. Әр сұрақпен бірге Оператор Google-ға мыналарды жібереді: баланың аты, жасы және жынысы; баланың соңғы 30 күндегі жазбалары және оларға жазған ескертпелерім; денсаулық туралы барлық жазбалар; менің «Бала туралы» ескертпем; тіркелу кезінде таңдаған мақсаттарым; телефонымның баптауларында көрсетілген ел; сұхбаттың соңғы хабарламалары. Баланың туған күні, фотосуреттер және менің байланыс деректерім жіберілмейді. Дауыстық жазбалар чаттағы хабарламамның мәтініне айналдырылу үшін жіберіледі және транскрипциядан кейін сақталмайды. Google бұл сұрауларды өзінің кез келген аймағында, соның ішінде АҚШ-та өңдей алады. AI жауаптары тек ақпараттық сипатта және медициналық кеңесті алмастырмайды.

3. ДЕРБЕС ДЕРЕКТЕР САНАТТАРЫ
Мен деректердің келесі санаттарын өңдеуге рұқсат беремін:

**Ата-ана деректері:**
*   Аты (Apple Sign-In арқылы алынған)
*   Электрондық пошта мекенжайы (Apple Sign-In арқылы алынған; Apple жеке релейі болуы мүмкін)
*   Apple ID идентификаторы (аутентификация үшін)
*   Жазылым мәртебесі және сатып алу тарихы (Apple-ден RevenueCat арқылы алынады)
*   Менің промокодтарым; кімнің промокодын енгізгенім, сондай-ақ оны енгізгеннен кейінгі сынақ кезеңінің басталуы, алғашқы төлем, қаражатты қайтару немесе сынақ кезеңінің аяқталуы

**Бала деректері:**
*   Аты, туған күні, жынысы

**Белсенділік деректері:**
*   Ұйқы жазбалары (басталу уақыты, аяқталу уақыты, сапа бағасы)
*   Тамақтану жазбалары (түрі: емшек/бөтелке/қосымша тағам, уақыт, жазбалар)
*   Басқа жазбалар: жөргек ауыстыру, серуен, дәрігерге бару, дәрі қабылдау, вакцинация, белгілер, массаж, пайдаланушы жазбалары (уақыт, қосымша жазбалар)
*   AI чаттағы сұхбат (менің хабарламаларым, жауаптар және мен сақтаған жауаптар)

**Фотосуреттер:**
*   Ата-ана жазбаларға тіркейтін фотосуреттер. Кез келген жазбаға бір фотосурет тіркеуге болады. Фотосуреттер Google Cloud Storage-ға жүктеледі және онда сақталады.

**Дауыс деректері:**
*   Ата-ананың дауыстық жазбалары, тек AI чатқа жіберілетін хабарлама мәтініне транскрипциялау үшін пайдаланылады. Аудиожазбалар сақталмайды, тек алынған мәтін сақталады.

**Техникалық деректер:**
*   Құрылғы түрі және операциялық жүйе нұсқасы
*   Қателік есептері мен қате журналдары
*   Push-хабарлама токендері
*   Пайдалану аналитикасы (экран көрулері, функциялармен өзара әрекеттесу, жасалған жазбаның түрі, оның мазмұнынсыз), пайдаланушының бүркеншік идентификаторымен байланыстырылған

4. ӨҢДЕУ МАҚСАТТАРЫ
Деректер келесі мақсаттар үшін өңделеді:
*   Баланың күн тәртібінің сандық күнделігін жасау және жүргізу
*   Жекелендірілген ұйқы аналитикасы мен ұсыныстарды беру
*   Енгізілген деректер негізінде сұрақтарға жауап беретін, дауыстық енгізуі бар AI чат
*   Push-хабарламалар жіберу (ұйқы еске салғыштары, күнделікті кеңестер)
*   Жазылымды және промокодтарды басқару
*   Қосымшаның тұрақтылығы мен өнімділігін арттыру (қателіктерді талдау)
*   Өнімді жақсарту үшін пайдалану заңдылықтарын талдау

5. ҮШІНШІ ТАРАПТАР — ДЕРЕКТЕР ӨҢДЕУШІЛЕР
Оператор деректерді өңдеу үшін келесі үшінші тараптарды тартады:

| Өңдеуші | Мақсаты | Серверлер орналасқан жер |
|---|---|---|
| Google Cloud Platform | Деректер базасын хостинг, серверлік инфрақұрылым, фотосуреттерді сақтау | Еуропалық Одақ (Варшава, Польша — \`europe-central2\`) |
| Firebase Authentication (Google) | Пайдаланушыларды аутентификациялау | АҚШ |
| Google Gemini AI / Vertex AI | AI чат, дауысты транскрипциялау | Google-дың кез келген аймағы, соның ішінде АҚШ |
| PostHog | Өнімдік аналитика | АҚШ |
| Sentry | Қателіктер мен ақаулар мониторингі, іріктемелі сессия қайта ойнату (мәтін мен суреттер маскировкаланған) | Еуропалық Одақ (Франкфурт, Германия) |
| RevenueCat | Жазылымды басқару, Apple Search Ads атрибуциясы | АҚШ |
| Apple Push Notification service | Push-хабарламаларды жеткізу | АҚШ |
| Google Workspace (Gmail) | contact@lupibu.com мекенжайынан хаттар | Ғаламдық (Google инфрақұрылымы) |
| Telegram Bot API | Қосымшадан қолдау қызметіне кері байланыс жеткізу | Ғаламдық (Telegram инфрақұрылымы) |

Деректер аталған өңдеушілерге тек көрсетілген мақсаттар үшін және деректерді қорғау туралы қолданыстағы келісімдерге сәйкес беріледі.

6. ТРАНСШЕКАРАЛЫҚ ТАСЫМАЛДАУ
Мен жоғарыда аталған деректерді 5-бөлімде көрсетілгендей Қазақстан Республикасынан тыс жерге: Польша мен Германияға (Еуропалық Одақ), АҚШ-қа, сондай-ақ Google және Telegram ғаламдық инфрақұрылымы арқылы трансшекаралық беруге айқын келісімімді беремін. Бұл елдердің кейбірі Қазақстан Республикасының заңнамасы бойынша дербес деректердің қорғалуын қамтамасыз ететін ел ретінде танылмауы мүмкін екенін түсінемін.

7. САҚТАУ МЕРЗІМДЕРІ
Дербес деректер есептік жазба бар болған кезеңде сақталады. Аккаунт жойылған кезде менің деректерім мен баламның деректері сұраудан кейін бірнеше минут ішінде Оператордың серверлерінен жойылады. AI чат хабарламалары 90 күннен аспай сақталады, бір балаға соңғы 200 хабарлама ғана сақталады; мен сақтаған жауабым оны өзім жойғанға дейін сақталады. Аналитика деректері мен қателік есептері өңдеушілерде Құпиялылық саясатында көрсетілген мерзімдерде сақталады.

8. ДЕРЕКТЕР СУБЪЕКТІСІНІҢ ҚҰҚЫҚТАРЫ
Менің келесі құқықтарым бар:
*   Оператордағы менің дербес деректеріме қол жеткізу
*   Дұрыс емес деректерді түзетуді талап ету
*   Осы келісімді кез келген уақытта қайтарып алу
*   Барлық деректерімді жоюды талап ету

Келісімді қайтарып алу Қосымша баптауларындағы «Аккаунтты жою» функциясы арқылы немесе contact@lupibu.com мекенжайына хат жазу арқылы жүзеге асырылады. Мен келісімді қайтарып алу барлық деректердің қайтарымсыз жойылуына және Қосымшаны одан әрі пайдалану мүмкін еместігіне әкелетінін түсінемін.

9. ЭЛЕКТРОНДЫҚ ҚОЛТАҢБА
«Жалғастыра отырып, сіз Пайдалану шарттарын және Деректерді өңдеуге келісімді қабылдайсыз» деген мәтіні бар экранда Apple арқылы кіру менің **Қарапайым электрондық қолтаңбам** болып табылады және Қазақстан Республикасының «Электрондық құжат және электрондық цифрлық қолтаңба туралы» Заңына сәйкес қолымен қойылған қолтаңбамен бірдей заңды күшке ие.
`,
};
