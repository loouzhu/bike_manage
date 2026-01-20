import React from 'react'
import { ReactComponent as MyBike } from '@/assets/svg/bike.svg'
import { ReactComponent as RideRecord } from '@/assets/svg/record.svg'
import {ReactComponent as StartRide} from '@/assets/svg/road.svg'
import TabOptionsType  from '@/type/user'

export const TabOptions: TabOptionsType[]  = [
  {
    id: 0,
    icon: <MyBike width={24} height={24}/>,
    name: '我的自行车',
    key:'my-bikes',
  },
  {
    id: 1,
    icon: <RideRecord width={24} height={24}/>,
    name: '骑行记录',
    key:'ride-records',
  },
  {
    id: 2,
    icon: <StartRide width={24} height={24}/>,
    name: '开始骑行',
    key:'start-ride',
  }
]