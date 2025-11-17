import { useState, useRef } from "react"

function Stopwatch() {

  // Переменная time которой мы задали состояние 0 (в секундах)
  const [time, setTime] = useState(0)
  // Переменная isRunning указывает запущен ли секундомер, мы задали состояние выключен
  const [isRunning, setIsRunning] = useState(false)
  // создаем переменную intervalRef для хранения id счетчика, чтобы потом к нему обращатся и не использовать глобальные переменные
  const intervalRef = useRef(null)

  // Стрелочная функция счетчика, которая добавляет +1 секунду
  const updateTime = () => {
    // prevTime параметр в который реакт передает текущее значение time
    setTime(prevTime => prevTime + 1)
  }

  // Проверяем не запущен ли секундомер и запускаем его 1 раз
  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true)
      intervalRef.current = setInterval(updateTime, 1000)
    }
  }

  // Ставим секундомер на паузу и очищаем ID счетчика
  const handlePause = () => {
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }

  // Ставим секундомер на паузу
  const handleReset = () => {
    setIsRunning(false)
    clearInterval(intervalRef.current)
    setTime(0)
  }

  // Логика форматирования времени
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <section className="stopwatch">
      <div className="container stopwatch__container">

        <div className="stopwatch__buttons-upside">

          <button
            className="stopwatch__button stopwatch__button-stop"
            onClick={handlePause}
            disabled={!isRunning}>
            <p className="stopwatch__text stopwatch__text-stop">Стоп</p>
          </button>

          <button
            className="stopwatch__button stopwatch__button-start"
            onClick={handleStart}
            disabled={isRunning}>
            <p className="stopwatch__text stopwatch__text-start">Старт</p>
          </button>

        </div>

        <div className="stopwatch__circle">
          <div className="stopwatch__display">
            {/* Время обновляется автоматически! */}
            {formatTime(time)}
          </div>
        </div>

        <div className="stopwatch__buttons-bottom">
          <button
            className="stopwatch__button stopwatch__button-reset"
            onClick={handleReset}>
            <p className="stopwatch__text stopwatch__text-reset">Сброс</p>
          </button>

          <button className="stopwatch__button stopwatch__button-options"><p className="stopwatch__text stopwatch__text-options">Настройки</p></button>
        </div>

      </div>
    </section>
  )
}

export default Stopwatch