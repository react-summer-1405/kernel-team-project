import { RouterProvider } from 'react-router-dom';
import '../assets/Styles/App.css'
import { getItem } from '../hooks/local-storage';
import { privateRouter, publicRouter } from './router/Router';

const App = () => {

  const token = getItem("token");

  return (
    <RouterProvider router={token ? privateRouter : publicRouter}/>
  )
}

export default App;