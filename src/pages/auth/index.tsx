import React,{useState} from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import './index.less'

export default function Auth() {

  const [active,setActive] = useState('login')
  const navigate = useNavigate();

  const handleChangeAuth = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const target = e.target as HTMLSpanElement;
    const key = target.dataset.key;
    if (key) {
      navigate(key);
      setActive(key);
    }
  }

  return (
    <div className='auth'>
      <h1>自行车管理应用</h1>
      <div className='options' onClick={handleChangeAuth}>
        <span data-key="login" className={active==='login' ? 'active' : ''}>登录</span>
        <span data-key="register" className={active==='register' ? 'active' : ''}>注册</span>
      </div>
      <div className='authContent'>
        <Outlet />
      </div>
    </div>
  )
}
