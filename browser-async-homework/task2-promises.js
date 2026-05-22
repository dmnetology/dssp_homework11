/*
  Задание 2. Работа с Promise.

  Нужно:
  1. Создать функцию fetchData(url), возвращающую Promise.
  2. Сделать задержку 2 секунды.
  3. Первый запрос должен получить список пользователей.
  4. Второй шаг должен вывести информацию о первом пользователе.
  5. Добавить обработку ошибок через .catch().
*/

/*
  Функция fetchData принимает url и возвращает Promise.

  Внутри:
  - setTimeout создаёт искусственную задержку 2 секунды;
  - fetch делает реальный HTTP-запрос;
  - response.json() преобразует ответ сервера в JavaScript-объект.
*/
function fetchData(url) {
  return new Promise((resolve, reject) => {
    console.log(`Начинаем запрос к адресу: ${url}`);
    console.log('Ждём 2 секунды...');

    setTimeout(() => {
      fetch(url)
        .then((response) => {
          /*
            response.ok показывает, успешный ли HTTP-ответ.

            Например:
            200 OK — true
            404 Not Found — false
            500 Server Error — false
          */
          if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
          }

          return response.json();
        })
        .then((data) => {
          /*
            Если данные успешно получены, вызываем resolve.
            Это значит, что Promise завершился успешно.
          */
          resolve(data);
        })
        .catch((error) => {
          /*
            Если произошла ошибка, вызываем reject.
            Это значит, что Promise завершился с ошибкой.
          */
          reject(error);
        });
    }, 2000);
  });
}

/*
  URL тестового API.
  Этот адрес возвращает массив пользователей.
*/
const usersUrl = 'https://jsonplaceholder.typicode.com/users';

/*
  Цепочка Promise:

  1. fetchData(usersUrl) получает список пользователей.
  2. Первый .then принимает этот список.
  3. Внутри .then берём первого пользователя.
  4. Второй .then выводит подробную информацию.
  5. .catch ловит любые ошибки из всей цепочки.
*/
fetchData(usersUrl)
  .then((users) => {
    console.log('Список пользователей получен:');
    console.log(users);

    /*
      Проверяем, что API действительно вернул массив
      и в нём есть хотя бы один пользователь.
    */
    if (!Array.isArray(users) || users.length === 0) {
      throw new Error('Список пользователей пустой или имеет неверный формат');
    }

    /*
      Возвращаем первого пользователя.
      То, что мы вернём из .then, попадёт в следующий .then.
    */
    return users[0];
  })
  .then((firstUser) => {
    console.log('Информация о первом пользователе:');
    console.log(`ID: ${firstUser.id}`);
    console.log(`Имя: ${firstUser.name}`);
    console.log(`Username: ${firstUser.username}`);
    console.log(`Email: ${firstUser.email}`);
    console.log(`Телефон: ${firstUser.phone}`);
    console.log(`Сайт: ${firstUser.website}`);
    console.log(`Город: ${firstUser.address.city}`);
    console.log(`Компания: ${firstUser.company.name}`);
  })
  .catch((error) => {
    /*
      catch обработает:
      - ошибки сети;
      - ошибки HTTP;
      - ошибки, которые мы сами выбросили через throw new Error();
      - ошибки внутри then.
    */
    console.error('Произошла ошибка:');
    console.error(error.message);
  });