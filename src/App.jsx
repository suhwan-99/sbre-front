import { Route, Routes } from 'react-router-dom';
import './App.css'
import Header from './header';
import Login from './login';
import Signup from './SIgnup';
import Write from './Write';
import { useEffect, useState } from 'react';
import axiosInstance from './axiosinstance';
import BoardList from './BoardList';
import axios from 'axios';
import BoardDetail from './BoardDetial';
function App() {

  const [auth, setAuth] = useState(false);
  const [userInfo, setUserInfo] = useState();
  useEffect(() => {
    if(sessionStorage.getItem('jwt'))
      setAuth(true)
  }, [])

  useEffect(() => {
    if(auth) {
      axiosInstance.get('/userinfo')
      .then(response => {
        setUserInfo(response.data);
      })
      .catch(error => {
        console.log(error)
      },[auth])
    }
  })
  return (
    <>
    <Header auth={auth} setAuth={setAuth} userInfo={userInfo} setUserInfo={setUserInfo} />
    <button onClick={() => {
      axiosInstance.get('/test')
      .then(response => {
        console.log(response.data)
      })
      .catch(error => {
        console.log(error);
      })
    }}>테스트</button>
      <h1>리액트 페이지</h1>

    
     <Routes>
        <Route path='/write' element={<Write userInfo={userInfo}/>} />
        <Route path='/' element={<BoardList />} />
        <Route path='/login' element={<Login setAuth={setAuth} />} />
        <Route path='/signup' element={<Signup /> }  />
        <Route path='/board/:id' element={<BoardDetail />} />
     </Routes>
    </>
  )
}

export default App
