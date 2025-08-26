import { NavLink, Outlet } from 'react-router-dom';
import './App.css';

function App() {

  let count = 0;
  const showMessage = () => {
    window.onShow(`第${++count}次提示`)
  }
  return (
    <>
      <nav>
        <NavLink to="/component">Component</NavLink>
        <NavLink to="/useState">useState</NavLink>
        <NavLink to="/useEffect">useEffect</NavLink>
      </nav>
      <main id='root-main'>
        <Outlet />
        <hr />
        <button onClick={() => showMessage()}>消息提示</button>
      </main>
    </>
  )
}

export default App
