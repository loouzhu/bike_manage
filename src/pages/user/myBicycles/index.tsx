import React from 'react'
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Card, Button } from 'antd';
//import ImgUrl from '@/assets/example.png'
import './index.less'


export default function MyBicycles() {
  const { Meta } = Card;

  return (
    <div className="my-bicycles">
      <div className='top-title'>
        <div style={{display:'flex', alignItems:'center'}}>
          <div className='blueTag' />
          <span>我的自行车</span>
        </div>
        <Button className="btn">添加自行车</Button>
      </div>
      <div className="bicycle-list">
        <Card
          style={{ width: '100%' }}
          // cover={
          //   <img
          //     style={{objectFit:'cover', width:'100%',height:'50%'}}
          //     draggable={false}
          //     alt="example"
          //     src={ImgUrl}
          //   />
          // }
          actions={[
            <EditOutlined key="edit" />,
            <DeleteOutlined key="ellipsis" />,
          ]}
        >
          <Meta
            title="自行车001"
            description="This is the description"
          />
        </Card>
      </div>
    </div>
  )
}
