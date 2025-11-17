function NavigationMenu({ mode, setMode, isMenuOpen, setIsMenuOpen }) {
  return (
    <div className="nav__burger">
      <ul className={`nav__burger-menu ${isMenuOpen ? 'nav__burger-menu--open' : ''}`}>
        <li className="nav__burger-item">
          <button className="nav__burger-link" onClick={() => setMode('clock')}>
            <img loading="lazy" src="/clock.svg" alt="clock" />
          </button>
        </li>
        <li className="nav__burger-item">
          <button className="nav__burger-link" onClick={() => setMode('alarm')}>
            <img loading="lazy" src="/alarm.svg" alt="alarm" />
          </button>
        </li>
        <li className="nav__burger-item">
          <button className="nav__burger-link" onClick={() => setMode('stopwatch')}>
            <img loading="lazy" src="/stopwatch.svg" alt="stopwatch" />
          </button>
        </li>
        <li className="nav__burger-item">
          <button className="nav__burger-link" onClick={() => setMode('timer')}>
            <img loading="lazy" src="/timer.svg" alt="timer" />
          </button>
        </li>
      </ul>
      <button
        className='nav__burger-btn'
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <img loading="lazy" src="/menu.svg" alt="burger button" />
      </button>
    </div>
  )
}

export default NavigationMenu