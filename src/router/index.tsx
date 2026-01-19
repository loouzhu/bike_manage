import {lazy,Suspense} from 'react';
import {createBrowserRouter,Navigate} from 'react-router-dom';

const lazyElement = (
  factory: () => Promise<{ default: React.FC<{children?: React.ReactNode}> }>,
  props?:{ children?: React.ReactNode },
) => {
  const Element = lazy(()=>factory());
  return (
    <Suspense>
      <Element {...props} />
    </Suspense>
  )
};

const router = createBrowserRouter([
  {
    path:'/auth',
    element: lazyElement(() => import('@/pages/auth')),
    children:[
      {
        path: 'login',
        element: lazyElement(() => import('@/pages/auth/Login')),
      },
      {
        path:'register',
        element: lazyElement(() => import('@/pages/auth/Register')),
      },
      {
        index:true,
        element:<Navigate to="login" replace />,
      }
    ]
  },
  {
    path: '/startRide',
    element: lazyElement(() => import('@/pages/startRide')),
  },
  {
    path:'*',
    element:<Navigate to="/auth/login" replace />,
  }
]);

export default router;