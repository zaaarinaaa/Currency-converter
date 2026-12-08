const $ = (s) => document.querySelector(s);

// Запрос к API с проверкой ошибок
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
  return res.json();
}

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
    const total = amount * data.rates[to];
    $("#result").textContent = `${amount} ${from} = ${total.toFixed(2)} ${to}`;
    $("#status").textContent = "";
  } catch {
    $("#status").textContent = "Не удалось получить курс";
  }
});
