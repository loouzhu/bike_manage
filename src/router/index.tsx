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
    path: '/user',
    element: lazyElement(() => import('@/pages/user')),
    children:[
      {
        path:'my-bicycles',
        element: lazyElement(() => import('@/pages/user/myBicycles')),
      },
      {
        path:'ride-record',
        element: lazyElement(() => import('@/pages/user/rideRecord')),
      },
      {
        path:'ride-start',
        element: lazyElement(() => import('@/pages/user/rideStart')),
      },
      {
        index: true,
        element: <Navigate to="my-bicycles" replace />
      }
    ]
  },
  {
    path:'*',
    element:<Navigate to="/auth/login" replace />,
  }
]);

export default router;