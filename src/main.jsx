import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/Styles/index.css'
import 'react-loading-skeleton/dist/skeleton.css'
import './i18n'
import App from './app/App.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';
import { store } from './hooks/redux/store.js';

const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <Toaster />
        <App />
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
)
