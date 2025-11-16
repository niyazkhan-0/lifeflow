import { AllRoutes } from './routes/AllRoutes'
import './App.css'
import { Footer, Header, ScrollToTop } from './components'

function App() {

  return (
    <div className='dark:bg-gray-900'>
      <ScrollToTop/>
      <Header />
      <AllRoutes />
      <Footer />
    </div>
  )
}

export default App
