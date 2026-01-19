import React from 'react'
import { TabOptions } from '@/constant'
import { Outlet } from 'react-router-dom'
import {Button} from 'antd'

export default function User() {
  return (
    <div className="userDashboard">
        <div className="app-top">
            <Button className="loginOut">退出登录</Button>
        </div> 
        <div className="user-tabs">
          {
            TabOptions.map((tab)=>(
              <Button key={tab.id} className="tabBtn">{tab.name}</Button>
            ))
          }
        </div>
        <Outlet />
    </div>
  )
}
