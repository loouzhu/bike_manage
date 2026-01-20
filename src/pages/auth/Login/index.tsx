import React from 'react';
import type { FormProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import './index.less'
import { Button, Form, Input, message } from 'antd';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};


export default function Login() {
  const navigate = useNavigate();

  const handleGoRegister = () => {
    navigate('/auth/register')
  }
  
  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    navigate('/user/my-bicycles');
    message.success('登录成功！');
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  return (
    <div className='login'>
      <div className='title'>登陆账号</div>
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
          <Input  placeholder='请输入用户名'/>
        </Form.Item>

        <Form.Item<FieldType>
          label="密码"
          name="password"
          rules={[{ required: true, message: '请输入密码' }]}
        >
          <Input.Password placeholder='请输入密码'/>
        </Form.Item>

        <Form.Item label={null} style={{marginBottom: 0}}>
          <Button type="primary" htmlType="submit" className='loginBtn'>
              登录
          </Button>
        </Form.Item>
      </Form>
      <div className='goRegister' onClick={handleGoRegister}>没有账号？前往注册{'>'}</div>
    </div>
  );
}
