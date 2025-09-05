import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home.jsx'
import { Provider } from 'react-redux'
import store from './store.js'
import ViewEdit from './ViewEdit.jsx'

const router = createBrowserRouter([
  {path:"/",element:<Home/>},
  {path:"/view/:id",element:<ViewEdit mode="view"/>},
  {path:"/edit/:id",element:<ViewEdit mode="edit"/>}
])
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)
