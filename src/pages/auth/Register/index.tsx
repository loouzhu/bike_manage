import React from 'react';
import type { FormProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import './index.less'
import { Button, Form, Input, message } from 'antd';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
  confirmPassword?: string;
};

export default function Register() {
  const navigate = useNavigate();

  const handleGoLogin = ()=>{
    navigate('@/auth/login')
  }

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    message.success('注册成功！');
    navigate('/auth/login');
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div className='register'>
      <div className='title'>注册账号</div>
      <Form
      name="basic"
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
      >
        <Form.Item<FieldType>
        label="用户名"
        name="username"
        rules={[{ required: true, message: '请输入用户名' }]}
      >
        <Input placeholder='请输入用户名'/>
        </Form.Item>

        <Form.Item<FieldType>
        label="密码"
        name="password"
        rules={[{ required: true, message: '请输入密码' }]}
      >
        <Input.Password placeholder='请输入密码'/>
        </Form.Item>

        <Form.Item<FieldType>
        label="确认密码"
        name="confirmPassword"
        rules={[{ required: true, message: '请再次输入密码' }]}
      >
        <Input.Password placeholder='请再次输入密码'/>
        </Form.Item>

        <Form.Item label={null} style={{marginBottom:0}}>
          <Button type="primary" htmlType="submit" className='loginBtn'>
            注册
          </Button>
        </Form.Item>
        <div className='goLogin' onClick={handleGoLogin}>已有账号？前往登录{'>'}</div>
      </Form>
    </div>
  );
}
