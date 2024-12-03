import './App.css';
import Card from './components/Card/index'
function App() {
  return (
      <>
        <Card />
        <button onClick={() => window.onShow()}>Click me</button>
    </>
  )
}

export default App
