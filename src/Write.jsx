import { useState } from "react";
import axiosInstance from "./axiosinstance";
import { useNavigate } from "react-router-dom";

const write = ({userInfo}) => {
  const [board, setBoard] = useState({
    title: '',
    content: '',
    writer: {username : userInfo.username}
  })
  const navigate = useNavigate();

  const onChangeHandler = (e) => {
    setBoard({
      ...board,
      [e.target.name]: e.target.value
    })
  }
  

  return (
    <>
      <div>
        title: <input type="text" name="title" onChange={onChangeHandler} /> <br />
        content: <textarea name="content" onChange={onChangeHandler} /> <br />
        <button onClick={() => {
          axiosInstance.post('/board', board)
          .then(response => {
            alert(response.data)
            navigate('/')
          })
          .catch(error => {
            console.log(error);
          })
        }}>글 작성</button>
      </div>
    </>
  )
}
export default write;