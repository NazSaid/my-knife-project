import React, { useContext } from "react";
import { Avatar, Button, Checkbox, Flex, Form, Input } from "antd";
import { message } from 'antd';
import '../styles/login.css'
import axios from "axios";
import { AuthContext } from "../Contexts/AuthContext";

function Login() {
  const [messageApi, contextHolder] = message.useMessage();
  const {toHome} = useContext(AuthContext)
  const onFinish = (values) => {
    axios.post('https://19be046648f51061.mokky.dev/auth', values).then(res => {
      if(res.status === 201){
        localStorage.setItem('token', res.data.token)
        setHome()
      }
    }).catch(err => {
      if(err.status === 401){
         messageApi.open({
      type: 'error',
      content: 'This is worng password!',
    });
      }
    })
    
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };
  function handleClick(){
        toHome()
    }
  return (
    <>
    {contextHolder}
   
    <div className="login">
     
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 20 }}
        style={{ maxWidth:600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        className="form-login"
      >
         <Flex justify="end" className="logout-button">
      <Button  color="danger"  onClick={handleClick} variant="outlined">
             Go back
            </Button>
            </Flex>
        <Form.Item
          label="Username"
          name="username"
        
          rules={[{ required: true, message: "Please input your username!" }]}
          
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit" >
            Submit
          </Button>
        </Form.Item>
      </Form>
     
    </div>
    </>
    
  );
}

export default Login;
