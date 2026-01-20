import React from 'react'
import { TabOptions } from '@/constant'
import {useNavigate} from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import {message} from 'antd'
import { TabBar } from 'antd-mobile'
import './index.less' 

export default function User() {
  const navigate = useNavigate()

  const handleExit = ()=>{
    navigate('/auth/login')
    message.success('退出登录成功！')
  }

  return (
    <div className="userDashboard">
      <div className="app-top">
          <div className="loginOut" onClick={handleExit}>退出登录</div>
      </div> 
      <Outlet />
      <div className='tabBar'>
        <TabBar>
          {
            TabOptions.map((tab)=>(
              <TabBar.Item 
                icon = {tab.icon}
                key={tab.key}
                title={tab.name}
              />
            ))
          }
        </TabBar>
      </div>
    </div>
  )
}
