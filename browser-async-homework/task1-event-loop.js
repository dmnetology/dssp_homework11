/*
  Задание 1. Демонстрация работы Event Loop.

  В JavaScript есть несколько типов задач:

  1. Синхронный код
     Выполняется сразу, строка за строкой.

  2. Макрозадачи / Task Queue
     Например: setTimeout, setInterval, события DOM.
     Они попадают в очередь макрозадач.

  3. Микрозадачи / Microtask Queue
     Например: Promise.then, queueMicrotask, async/await после await.
     Микрозадачи имеют приоритет выше, чем макрозадачи.

  Важное правило:
  Сначала выполняется весь синхронный код.
  Потом выполняются все микрозадачи.
  Потом выполняется первая макрозадача.
*/

console.log('1. Синхронный код 1');

setTimeout(() => {
  console.log('4. setTimeout 1');

  /*
    Этот Promise создаётся внутри setTimeout.

    Когда выполнится callback setTimeout, then попадёт в очередь микрозадач.
    После завершения текущей макрозадачи Event Loop сразу выполнит эту микрозадачу.
  */
  Promise.resolve().then(() => {
    console.log('5. Promise внутри setTimeout');
  });
}, 0);

Promise.resolve().then(() => {
  console.log('3. Promise 1');

  /*
    Этот setTimeout создаётся внутри Promise.then.

    Он попадёт в очередь макрозадач.
    Но выполнится позже, потому что сначала должны завершиться все микрозадачи.
  */
  setTimeout(() => {
    console.log('6. setTimeout внутри Promise');
  }, 0);
});

console.log('2. Синхронный код 2');

/*
  Ожидаемый порядок вывода (Call Stack → Microtask Queue → Task Queue):

  1. Синхронный код 1
  2. Синхронный код 2
  3. Promise 1
  4. setTimeout 1
  5. Promise внутри setTimeout
  6. setTimeout внутри Promise

  Почему именно так:

  1. console.log('1...') выполняется сразу.
  2. setTimeout отправляется в очередь макрозадач, но пока не выполняется.
  3. Promise.resolve().then(...) отправляет then в очередь микрозадач.
  4. console.log('2...') выполняется сразу.
  5. Синхронный код закончился.
  6. Event Loop выполняет микрозадачу Promise.then:
     выводится '3. Promise 1'.
  7. Внутри Promise создаётся ещё один setTimeout,
     он отправляется в очередь макрозадач.
  8. Микрозадачи закончились.
  9. Event Loop берёт первую макрозадачу:
     выполняется setTimeout 1, выводится '4. setTimeout 1'.
  10. Внутри setTimeout создаётся Promise.then,
      он попадает в очередь микрозадач.
  11. После завершения макрозадачи Event Loop сразу выполняет микрозадачи:
      выводится '5. Promise внутри setTimeout'.
  12. Потом выполняется следующая макрозадача:
      выводится '6. setTimeout внутри Promise'.
*/
