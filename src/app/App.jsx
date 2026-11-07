import { RouterProvider } from 'react-router-dom';
import '../assets/Styles/App.css'
import { router } from './router/Router';
import { TopLoader } from '../components/common/topLoader/TopLoader';

const App = () => {
  return (
    <>
      <TopLoader />
      <RouterProvider router={router}/>
    </>
  )
}

export default App;