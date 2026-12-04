import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ApiProvider } from './Context/ApiProvider';

{/* Import Screen */ }
import Home from './Screens/Home';
import Layout from './Components/Layout';

function Screens() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ApiProvider>
        <Screens />
      </ApiProvider>
    </BrowserRouter>
  )
}