AGENTS.md

Project

animal-shelter, приложение для приюта животных

Technology Stack

React 19
TypeScript
Vite
JSON для начальных данных
localStorage для сохранения изменений

Commands

`npm run dev` - запуск проекта
`npm run build` - сборка проекта
`npm run lint` - проверка кода
`npm run preview` - просмотр сборки

Project Structure

`src/components/` - общие компоненты
`src/pages/` - страницы приложения
`src/data/` - работа с данными
`src/utils/` - вспомогательные функции
`public/data/` - JSON-файлы
`public/images/` - фотографии животных
`specs/` - документация проекта

Development Rules

1. Использовать TypeScript. Не использовать `any`
2. Не создавать backend и серверную базу данных
3. Начальные данные животных хранить в JSON
4. Изменения и заявки сохранять в localStorage
5. Не добавлять функции, которых нет в спецификации
6. Не изменять требования без предварительного изменения `specs/spec.md`
7. Не устанавливать дополнительные библиотеки без необходимости

Definition of Done

Задача считается выполненной, когда:

Реализовано указанное требование
Код соответствует структуре проекта
Нет ошибок TypeScript
`npm run build` выполняется успешно
Проверены основные сценарии
Обновлены задачи и JOURNAL.md