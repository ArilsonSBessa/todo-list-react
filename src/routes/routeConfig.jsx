import { PublicLayout } from '../components/PublicLayout' 
import { CadastroPage } from '../pages/CadastroPage' 
import { LandingPage } from '../pages/LandingPage' 
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'

const routeConfig = [ 
  { 
    element: <PublicLayout />, 
    children: [ 
      { path: '/login', element: <LoginPage /> },
      { path: '/cadastro', element: <CadastroPage /> }, 
      { path: '*', element: <NotFoundPage /> },
      { path: '/', element: <LandingPage /> }, 
    ], 
  }, 
] 
  
export { routeConfig }