# Лабораторная работа № 7 — Анализ зависимостей (SCA)

**Выполнил:** Джараян Арег. **Уровень:** базовый, вариант № 4 (JavaScript / Node.js, npm audit, JSON).

Цель: проверить стороннюю зависимость на известные уязвимости. Основная версия `lodash 4.17.21` — исправленная; пример `examples/vulnerable/package.json` содержит специально устаревшую `lodash 4.17.15`, только для демонстрации.

## GitHub Actions

Рабочий процесс `.github/workflows/sca.yml` запускается при push, pull request, еженедельно и вручную.

- Обычный запуск проверяет исправленную зависимость и должен завершиться успешно, если npm audit не выявит HIGH/CRITICAL уязвимостей.
- Для учебного отказа откройте **Actions → Lab 7 - SCA dependency audit → Run workflow** и установите `vulnerable_demo = true`. Должен сработать Quality Gate при подтверждённых HIGH/CRITICAL уязвимостях.
- JSON-отчёт доступен в артефакте `sca-audit-report`. Инструмент анализирует сведения из текущей базы advisories npm, поэтому результат может меняться с течением времени.

## Локальные команды

```bash
npm install --package-lock-only --ignore-scripts --no-audit
npm audit --json > reports/audit-report.json
node scripts/check-audit.js reports/audit-report.json
node --test
```

`npm audit` может возвращать ненулевой код даже при MODERATE, а специально написанный `check-audit.js` применяет политику лабораторной — блокировка только при HIGH/CRITICAL. Для демонстрационного сканирования: `npm install --package-lock-only --ignore-scripts --no-audit --prefix examples/vulnerable`, затем `npm audit --prefix examples/vulnerable --json > reports/audit-report.json`.
