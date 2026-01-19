import React from 'react';
import type { FormProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Button, Checkbox, Form, Input, message } from 'antd';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
  confirmPassword?: string;
};

export default function Register() {
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    messageApi.success('注册成功！');
    navigate('/auth/login');
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div>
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

        <Form.Item label={null}>
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            width: '100%',
            textAlign:'center' 
          }}
        >
          {contextHolder}
          <Button type="primary" htmlType="submit">
            注册
          </Button>
          <Form.Item<FieldType> 
            name="remember" 
            valuePropName="checked" 
            label={null}
            style={{ 
              marginBottom: 0,
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Checkbox>记住我</Checkbox>
          </Form.Item>
        </div>
        </Form.Item>
      </Form>
    </div>
  );
}
