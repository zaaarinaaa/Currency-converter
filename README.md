# Currency-converter

Веб-страница для перевода суммы из одной валюты в другую по актуальному курсу, включая сом (KGS).

## Возможности

- ввод суммы и выбор двух валют: USD, EUR, KGS, KZT, RUB, CNY, TRY, GBP
- результат с точностью до двух знаков
- сообщение об ошибке, если курс получить не удалось

## Технологии

HTML, CSS, JavaScript (`fetch`, `async/await`).

## API

ExchangeRate-API, открытый доступ, ключ не нужен: `https://open.er-api.com/v6/latest/{валюта}`.
Метод GET, ответ в формате JSON. Курсы лежат в поле `rates`.

Расчёт в коде:

```javascript
const data = await getJSON("https://open.er-api.com/v6/latest/" + from);
const total = amount * data.rates[to];
```

Условие использования бесплатного доступа: ссылка на источник курсов. Она есть на странице.

## Как запустить

1. Скачайте или клонируйте репозиторий.
2. Откройте файл `index.html` в браузере (двойной клик). Установка и сервер не нужны.
3. Нужен интернет: данные загружаются из API.

## Структура проекта

```
currency-app/
├── index.html   # разметка страницы
├── style.css    # оформление (в том числе телефонная версия)
└── script.js    # логика и запросы к API
```

## Адаптивность

Страница подстраивается под телефон (ширина до 600 px). Макеты компьютерной и мобильной версий сделаны в Figma: https://www.figma.com/design/ktfrxb2rELeSn1j6j7eDYu/Untitled?node-id=0-1&p=f&t=ymJzjm10gwAoOdrj-0

## Демо

Сайт: https://zaaarinaaa.github.io/Currency-converter/

## Автор

Зарина Разгуляева, группа SCA-25B, IT&Business College, Ala-Too International University.
