import React from 'react'
import {TabOptionsType} from '@/type/user'

// 阿里巴巴图标库SVG Icon组件
const AliIcon = ({ name, size = 24 }: { name: string; size?: number }) => (
  <svg
    className="icon"
    style={{
      width: size,
      height: size,
    }}
    aria-hidden="true"
  >
    <use xlinkHref={`#${name}`} />
  </svg>
)

export const TabOptions: TabOptionsType[] = [
  {
    id: 0,
    icon: <AliIcon name="icon-bike" size={24} />,
    name: '我的自行车',
    key: 'my-bicycles',
  },
  {
    id: 1,
    icon: <AliIcon name="icon-application-record" size={24} />,
    name: '骑行记录',
    key: 'ride-record',
  },
  {
    id: 2,
    icon: <AliIcon name="icon-road" size={24} />,
    name: '开始骑行',
    key: 'ride-start',
  }
]