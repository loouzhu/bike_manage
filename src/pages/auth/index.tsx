import React,{useEffect} from 'react'
import { Outlet, useNavigate,useLocation } from 'react-router-dom'
import './index.less'

export default function Auth() {

  const navigate = useNavigate();
  const location = useLocation();
  const active = location.pathname.includes('login') ? 'login' : 'register';

  const handleChangeAuth = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const target = e.target as HTMLSpanElement;
    const key = target.dataset.key;
    if (key) {
      navigate(key);
    }
  }
  
  useEffect(() => {
    navigate('login');
  },[]);

  return (
    <div className='auth'>
      <h1>自行车管理应用</h1>
      <div className='options' onClick={handleChangeAuth}>
        <span data-key="login" className={active === 'login' ? 'active' : ''}>登录</span>
        <span data-key="register" className={active === 'register' ? 'active' : ''}>注册</span>
      </div>
      <div className='authContent'>
        <Outlet />
      </div>
    </div>
  )
}
