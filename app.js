const http = require("http");
const fs = require("fs");
const { getProductCount } = require("./utils"); // Не забываем про наш модуль из Задания 7

// 1. Читаем данные из JSON-файла
const data = fs.readFileSync("./data/products.json", "utf-8");
const products = JSON.parse(data);

// Выводим в консоль при запуске (для проверки)
console.log("Количество товаров: ", getProductCount(products));

// 2. Создаем сервер
const server = http.createServer((req, res) => {
  
  // 3. Если запрос GET и адрес /api/products — отдаем JSON
  if (req.method === "GET" && req.url === "/api/products") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(products));
    return;
  }

  // 4. Для всех остальных маршрутов — отдаем ошибку 404
  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(
    JSON.stringify({
      error: "Маршрут не найден"
    })
  );
});

// 5. Запускаем сервер
const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Server started on port ${port}`);
});