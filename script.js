const $ = (s) => document.querySelector(s);

// ===== Светлая / тёмная тема =====
function setTheme(name) {
  document.documentElement.dataset.theme = name;            // ставим <html data-theme="dark">
  $("#theme").textContent = name === "dark" ? "☀️ Светлая" : "🌙 Тёмная";
  localStorage.setItem("theme", name);                      // запоминаем выбор в браузере
}
const savedTheme = localStorage.getItem("theme");           // что выбрали в прошлый раз
const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;  // тёмная ли тема в системе
setTheme(savedTheme || (systemDark ? "dark" : "light"));
$("#theme").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

// Запрос к API с проверкой ошибок
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
  return res.json();
}

// ===== История конвертаций (последние 5, хранится в браузере) =====
let log = JSON.parse(localStorage.getItem("log") || "[]");

function renderLog() {
  $("#log").innerHTML = "";                                 // очищаем список
  log.forEach((text) => {
    const li = document.createElement("li");                // создаём пункт списка
    li.textContent = text;
    $("#log").append(li);
  });
  $("#logBox").hidden = log.length === 0;                   // если история пуста, блок скрыт
}
renderLog();

$("#clear").addEventListener("click", () => {
  log = [];
  localStorage.removeItem("log");
  renderLog();
});

// ===== Поменять валюты местами =====
$("#swap").addEventListener("click", () => {
  const from = $("#from").value;
  $("#from").value = $("#to").value;
  $("#to").value = from;
  $("#form").requestSubmit();                               // сразу пересчитываем
});

// ===== Конвертация =====
$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const amount = Number($("#amount").value);
  const from = $("#from").value;
  const to = $("#to").value;
  $("#result").textContent = "";
  $("#status").textContent = "Загрузка…";
  try {
    const data = await getJSON("https://open.er-api.com/v6/latest/" + from);
    if (data.result !== "success") throw new Error();
    const total = (amount * data.rates[to]).toFixed(2);
    $("#result").textContent = `${amount} ${from} =\n${total} ${to}`;
    $("#status").textContent = "";
    log.unshift(`${amount} ${from} → ${total} ${to}`);      // новая запись в начало
    log = log.slice(0, 5);                                  // оставляем только 5 последних
    localStorage.setItem("log", JSON.stringify(log));
    renderLog();
  } catch {
    $("#status").textContent = "Не удалось получить курс";
  }
});
