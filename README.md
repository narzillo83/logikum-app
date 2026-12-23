# Логикум — Telegram Mini App

Готовый проект на **Vite + React + Tailwind + Lucide** для публикации математического тренажёра **«Логикум»** (4–5 классы) как Telegram Mini App.

## Быстрая публикация (Vercel / Cloudflare Pages / Netlify)
1. Распакуйте архив и загрузите папку в новый репозиторий на **GitHub**.
2. Подключите репозиторий к **Vercel** (или **Cloudflare Pages** / **Netlify**).
   - Build command: `npm run build`
   - Output directory: `dist`
3. Получите готовую `https://` ссылку на сайт.
4. Откройте **@BotFather** в Telegram:
   - Создайте бота: `/newbot`
   - Откройте **Bot Settings → Menu Button → Configure menu button**
   - Вставьте вашу `https://` ссылку и название кнопки (например, `Открыть Логикум`).

## Локальный запуск (для проверки)
```bash
npm install
npm run dev
```

## Локальная сборка
```bash
npm run build
```
Готовые файлы появятся в папке `dist/`.
