# Портфолио — Даниил Крысанов

Личный сайт-портфолио frontend-разработчика. React + Vite + TypeScript + Tailwind CSS.

🔗 [Демо на GitHub Pages](https://biomorinnio.github.io/portfolio/)

## Стек

- **React 18**, **TypeScript**, **Vite**
- **Tailwind CSS v4** — вся вёрстка на utility-классах, тема через CSS-переменные (`@theme`)
- **lucide-react** — иконки
- **lenis** — плавный скролл + кастомный скроллбар
- Светлая/тёмная тема с сохранением выбора в `localStorage`

## Разработка

```bash
npm install
npm run dev       # dev-сервер на http://localhost:5173
npm run build     # прод-сборка в dist/
npm run preview   # локальный просмотр прод-сборки
```

## Структура

```
src/
  components/   # секции сайта (Header, Hero, Projects, Stack, Contact, ...)
  hooks/        # useReveal — scroll-reveal анимации секций
  styles.css    # Tailwind + design tokens (@theme) + light/dark палитра
public/
  images/       # скриншоты проектов и фото (WebP)
  resume-*.pdf  # резюме RU/EN
```

## Деплой

Автоматический через GitHub Actions при пуше в `main` — см. `.github/workflows/deploy.yml`.
`vite.config.ts` сам определяет `base` для GitHub Pages (project page vs user page), ручной правки не требует.
