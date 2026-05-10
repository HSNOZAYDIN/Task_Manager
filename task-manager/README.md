# TaskFlow — React + Vite Task Manager

## Kurulum

```bash
npm install
npm run dev
```

## Proje Yapısı

```
src/
├── components/
│   ├── useTaskStore.js   # CRUD hook
│   ├── TaskCard.jsx
│   ├── TaskForm.jsx
│   ├── FilterBar.jsx
│   └── StatCard.jsx
├── pages/
│   └── HomePage.jsx
├── interfaces/
│   └── Task.js
```

## CRUD İşlemleri

- **Ekle** — "Yeni Görev" butonu
- **Listele** — Ana sayfa, arama + filtre
- **Güncelle** — Kalem ikonu
- **Sil** — Çöp kutusu ikonu

## Teknolojiler

React 18 + Vite + Tailwind CSS 3

## Netlify Deploy

```bash
npm run build
# dist/ klasörünü Netlify'a yükle
```
