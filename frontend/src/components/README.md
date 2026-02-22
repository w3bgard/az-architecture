# Components

این پوشه شامل کامپوننت‌های HTML قابل استفاده مجدد است که به صورت دینامیک در صفحات مختلف لود می‌شوند.

## فایل‌ها

### main-menu.html

منوی اصلی (header) سایت با ساختار ساده:

- **Left Section**: Discover | Blog
- **Center**: Logo (لینک به Home)
- **Right Section**: Profile | About Us

ویژگی‌ها:

- Glass morphism effect
- Theme-aware logo (dark/light)
- Sticky positioning at top
- Responsive layout
- i18n support

### mobile-menu.html

Navigation bar پایینی برای موبایل با آیکون‌ها:

- Home
- Discover
- Blog
- Profile
- About Us

ویژگی‌ها:

- فقط در صفحات کوچک‌تر از 768px نمایش داده می‌شود
- Touch-optimized (48px+ touch targets)
- Active state highlighting
- Bottom sticky positioning

### footer.html

Footer سایت در پایین صفحه با اطلاعات copyright و MVP status.

ویژگی‌ها:

- Glass morphism effect
- Minimal design
- i18n support

### home.html

محتوای صفحه اصلی (Home page) شامل:

- Hero section با لوگو و tagline

### team.html

صفحه نمایش اعضای تیم با grid layout.

## Utility Controls

دکمه‌های کنترلی که در گوشه‌های صفحه قرار دارند:

- **Search** (Top-Left): دکمه جستجوی سراسری - با کلیک روی آن یک input field برای جستجو نمایش داده می‌شود
- **Theme Toggle** (Top-Right): تغییر تم روشن/تاریک
- **Fullscreen** (Bottom-Right): حالت تمام صفحه
- **Language** (Bottom-Left): تغییر زبان (FA/EN)

این دکمه‌ها در `index.html` تعریف شده‌اند و در تمام صفحات نمایش داده می‌شوند.

هر دکمه دارای:

- متن توضیحی کنار دکمه (مانند "search", "Dark|Light", "FullScreen", "EN|FA")
- عملکرد JavaScript جداگانه (`search.js`, `theme.js`, `fullscreen.js`, `language.js`)
- پشتیبانی از i18n و accessibility (aria-label)
- استایل‌های responsive و RTL-aware

برای جزئیات بیشتر، [ADR-0007: Global Search Utility Control](../../../Docs/engineering/decisions/ADR-0007-global-search-utility-control.md) را ببینید.

## استفاده

این کامپوننت‌ها توسط `menu.js` و `router.js` به صورت دینامیک لود می‌شوند:

```javascript
// مثال: Load main menu
fetch("../src/components/main-menu.html")
  .then((response) => response.text())
  .then((data) => {
    // Insert into DOM
  });
```

## Navigation Architecture

**یادآوری مهم**: سیستم navigation یک‌سطحی است.

- ❌ **Sub-menu سیستم** حذف شده است
- ✅ **Main menu** به عنوان تنها navigation سطح بالا
- ✅ **In-page navigation** برای subsection ها (tabs, sidebars, etc.)
- ✅ **Mobile navigation** با bottom bar

برای جزئیات بیشتر، [ADR-0004: Navigation System Simplification](../../../Docs/engineering/decisions/ADR-0004-navigation-simplification.md) را ببینید.

## قوانین

1. همه متن‌ها باید از `data-i18n` استفاده کنند
2. همه عناصر تعاملی باید `aria-label` داشته باشند
3. تصاویر باید `alt` text مناسب داشته باشند
4. از ES6 modules استفاده کنید
5. Responsive design را رعایت کنید

## مستندات مرتبط

- [Frontend README](../../README.md)
- [Styles README](../styles/README.md)
- [Engineering Architecture](../../../Docs/engineering/architecture.md)

---

_آخرین بروزرسانی: 2025-10-05_
