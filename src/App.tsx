
import './App.css'
import TwoColumnLayout from './components/layout/TwoColumnLayout'
import { BundleProvider } from './context/BundleContext'

function App() {

  return (
    <>
      <BundleProvider>
        <TwoColumnLayout />

      </BundleProvider>
    </>
  )
}

export default App
