# 🌿 متجر نبتة | Nabta Natural Store

واجهة متجر إلكتروني عربي (`RTL`) للمنتجات الطبيعية للعناية بالبشرة، مبنية باستخدام **HTML5** و**CSS3** و**JavaScript (Vanilla)** بدون أي أطر عمل أو مكتبات واجهة، مع تصفية للمنتجات، سلة تسوق دائمة، ونموذج تأكيد طلب يحفظ سجل الطلبات محلياً.

🔗 **المعاينة المباشرة:** `https://djtouasmae.github.io/nabta-store/`

## 📸 لقطات الشاشة

| الحاسوب | الجوال |
|---|---|
| ![Desktop](./screenshots/desktop.PNG) | ![Mobile](./screenshots/mobile.PNG) |

## ✨ المميزات

- **تصفية المنتجات:** فلترة فورية حسب الفئة (الكل، زيوت، صابون، كريم، سيروم) مع حالة فارغة عند عدم وجود نتائج.
- **سلة تسوق دائمة:** إضافة المنتجات، تعديل الكميات، حذف العناصر، وحساب المجموع والعداد تلقائياً مع حفظ الحالة في `localStorage` (`nabta-cart`).
- **تدفق تأكيد الطلب:** نافذة `<dialog>` لجمع اسم العميل ورقم الهاتف، والتحقق من المدخلات، وحفظ لقطة الطلب (العميل، المنتجات، المجموع، والتاريخ) في `localStorage` (`nabta-orders`) قبل تفريغ السلة.
- **قائمة جوال متجاوبة:** فتح وإغلاق عبر سمات الوصول (`aria-expanded`, `aria-controls`) وإغلاق تلقائي عند اختيار رابط.
- **بناء آمن للواجهة:** إنشاء بطاقات المنتجات وعناصر السلة عبر `DocumentFragment` و`createElement` لتقليل إعادة الرسم وتفادي حقن النصوص.
- **دعم PWA أساسي:** ملف `manifest.webmanifest` وأيقونات `WebP`.

## 🛠️ التقنيات المستخدمة

- **HTML5:** بنية دلالية (`header`, `section`, `footer`, `address`, `dialog`).
- **CSS3:** Grid وFlexbox ومتغيرات CSS و`clamp()` وMedia Queries للتابلت والجوال.
- **JavaScript (ES6+):** تفويض الأحداث (Event Delegation)، إدارة الحالة، معالجة أخطاء التخزين المحلي (`try/catch`)، وتحديث DOM.
- **الخطوط والأيقونات:** خط `Tajawal` من Google Fonts، أيقونات Ionicons وFont Awesome.

## 📁 هيكل المشروع

```text
nabta-store/
├── index.html
├── manifest.webmanifest
├── README.md
├── css/
│   ├── general.css
│   ├── style.css
│   └── media_query.css
├── js/
│   └── script.js
├── images/
└── screenshots/