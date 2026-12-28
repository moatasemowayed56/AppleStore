# Apple Devices – Angular 19 — Stage 4 / שלב 4

This is the original Apple Store Angular project (AppleStore-New.zip) with Stage 4 added.
No Express server or dashboard is required.

## Run in VS Code

Open the AppleStore folder (the one with angular.json and package.json).

```bash
npm ci
npm start -- --open
```

Home: http://localhost:4200
Catalog: http://localhost:4200/catalog

Bootstrap 5.3.3 and product photos are stored locally in src/assets.

## שלב 4

- `app.routes.ts` – הנתיב /catalog מוביל ל-CatalogComponent.
- `catalog` – קומפוננטת אב המציגה שתי תתי-קומפוננטות בשורה עם Bootstrap.
- `categories` – תפריט הקטגוריות משמאל, משתמש ב-`*ngFor` ושולח את שם הקטגוריה באמצעות `@Output` ו-`EventEmitter<string>`.
- `products` – מציגה את המוצרים מימין. מקבלת את הקטגוריה כמחרוזת באמצעות `@Input` ומסננת את מערך המוצרים המקומי.
- בתחילה מופיעים כל המוצרים. לחיצה על קטגוריה מסננת את המוצרים. לחיצה על All products מציגה שוב את כולם.
- נעשה שימוש ב-Bootstrap בלבד בקומפוננטות החדשות. אין שליחה של מערכים בין קומפוננטות.
- הקומפוננטות הקודמות Home, About, Navbar, Footer ו-ProductDetails נשמרו.

Cart and Login are not implemented (unchanged from the original project).
Presentation-Preview.html is the original static HTML design reference only, not the Angular app.
Student email and partner details are the original placeholders.
