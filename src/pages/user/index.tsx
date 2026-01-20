import React,{ useMemo } from 'react'
import {TabOptions} from '@/constant'
import {useNavigate,useLocation} from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import {message} from 'antd'
import { TabBar } from 'antd-mobile'
import './index.less' 

export default function User() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleExit = ()=>{
    navigate('/auth/login')
    message.success('退出登录成功！')
  }

  const handleChangeBar = (key:string ) =>{
    navigate(`/user/${key}`)
  }

  const selectedKey = useMemo(() => {
    const path = location.pathname
    if (path.includes('my-bicycles')) return 'my-bicycles'
    if (path.includes('ride-record')) return 'ride-record'
    if (path.includes('ride-start')) return 'ride-start'
    return 'my-bicycles'
  }, [location.pathname])

  return (
    <div className="userDashboard">
      <div className="app-top">
          <div className="loginOut" onClick={handleExit}>退出登录</div>
      </div>
      <div style={{flex:1, padding:'20px 0'}}>
        <Outlet />
      </div>
      <div className='tabBar'>
        <TabBar activeKey={selectedKey}>
          {
            TabOptions.map((tab)=>(
              <TabBar.Item 
                icon = {tab.icon}
                key={tab.key}
                title={tab.name}
                onClick={()=>handleChangeBar(tab.key)}
              />
            ))
          }
        </TabBar>
      </div>
    </div>
  )
}
