
import CartComponent from './Components/CartComponent'
import GrandTotal from './Components/GrandTotal'
import CartProvider from './Components/Context/CartContext'
import './App.css'

function App() {

  return (
    <>
      <div className='container'>
        <div className='text-center fs-1 p-3 shadow-sm rounded bg-body-secondary'>React useContext Task</div>
        <CartProvider>
          <CartComponent />
          <GrandTotal />
        </CartProvider>
      </div><br /><br /><br />
    </>
  )
}

export default App