/*
  Задание 3. Работа с async/await.

  Нужно:
  1. Переписать код из задания 2 с использованием async/await.
  2. Использовать try...catch для обработки ошибок.
  3. Реализовать функцию delay(ms), которая добавляет задержку между запросами.
*/

/*
  Функция delay возвращает Promise,
  который выполнится через указанное количество миллисекунд.

  Например:
  delay(2000) — задержка 2 секунды.
*/
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/*
  Асинхронная функция fetchData.

  Ключевое слово async означает,
  что функция всегда возвращает Promise.

  await заставляет JavaScript дождаться выполнения Promise,
  но при этом не блокирует весь браузер.
*/
async function fetchData(url) {
  console.log(`Начинаем запрос к адресу: ${url}`);

  const response = await fetch(url);

  /*
    Проверяем успешность HTTP-ответа.
  */
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  /*
    response.json() тоже возвращает Promise,
    поэтому используем await.
  */
  const data = await response.json();

  return data;
}

/*
  Основная функция программы.
  В ней удобно использовать await.
*/
async function main() {
  const usersUrl = 'https://jsonplaceholder.typicode.com/users';

  try {
    console.log('Перед первым запросом ждём 2 секунды...');
    await delay(2000);

    /*
      Первый запрос:
      получаем список пользователей.
    */
    const users = await fetchData(usersUrl);

    console.log('Список пользователей получен:');
    console.log(users);

    if (!Array.isArray(users) || users.length === 0) {
      throw new Error('Список пользователей пустой или имеет неверный формат');
    }

    console.log('Перед обработкой первого пользователя ждём ещё 2 секунды...');
    await delay(2000);

    /*
      Второй шаг:
      на основе данных первого запроса
      выводим информацию о первом пользователе.
    */
    const firstUser = users[0];

    console.log('Информация о первом пользователе:');
    console.log(`ID: ${firstUser.id}`);
    console.log(`Имя: ${firstUser.name}`);
    console.log(`Username: ${firstUser.username}`);
    console.log(`Email: ${firstUser.email}`);
    console.log(`Телефон: ${firstUser.phone}`);
    console.log(`Сайт: ${firstUser.website}`);
    console.log(`Город: ${firstUser.address.city}`);
    console.log(`Компания: ${firstUser.company.name}`);
  } catch (error) {
    /*
      Если ошибка произойдёт в любом месте внутри try,
      управление перейдёт сюда.
    */
    console.error('Произошла ошибка:');
    console.error(error.message);
  }
}

/*
  Запускаем основную функцию.
*/
main();