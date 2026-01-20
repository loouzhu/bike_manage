import React,{useEffect} from 'react'
import { Outlet, useNavigate} from 'react-router-dom'
import './index.less'

export default function Auth() {

  const navigate = useNavigate();
  
  useEffect(() => {
    navigate('login');
  },[]);

  return (
    <div className='auth'>
      <header>
        <div className='title'>Biker</div>
        <div className='tip'>自行车管理系统</div>
      </header>
      <div className='authContent'>
        <Outlet />
      </div>
    </div>
  )
}
