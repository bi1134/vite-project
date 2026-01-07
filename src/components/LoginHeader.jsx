import logo from '../assets/logo.png';

export default function LoginHeader({ onLoginClick }) {
  return (
    <header>
      <img src={logo} alt="HKRman Logo" className="logo" style={{ height: '60px', width: 'auto' }} />
      <nav className="navigation">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
        <button className="btnLogin-popup" onClick={onLoginClick}>
          Login
        </button>
      </nav>
    </header>
  );
}
