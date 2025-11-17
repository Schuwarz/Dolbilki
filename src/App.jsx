// импорт хука состояния из React
import { useState } from 'react'
import NavigationMenu from './NavigationMenu'
import Stopwatch from './Stopwatch'
import './App.css'



function App() {
  // создаём переменную "mode", которая отвечает за текущий выбранный режим
  const [mode, setMode] = useState('stopwatch')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="wrapper">
      <nav className="nav">
        <div className="container nav__container">
          <a href="#" className="nav__logo">DoLbiLki</a>

          <NavigationMenu
            mode={mode}
            setMode={setMode}
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
          />

        </div>
      </nav>

      <main className="main">
        <div className="container main__container">
          {/* В зависимости от режима, показываем нужный компонент */}
          {mode === 'stopwatch' && <Stopwatch />}
          {/* Пока других компонентов нет — выводим заглушку */}
          {mode !== 'stopwatch' && <p>Раздел в разработке...</p>}
        </div>
      </main>
    </div>
  )
}

export default App
