import { useEffect, useState } from "react";
import axiosInstance from "./axiosinstance";
import { Link } from "react-router-dom";

const BoardList = ()  => {
  const [boardList, setBoardList] = useState();

  useEffect(() => {
    axiosInstance.get('/board')
    .then(response => {
      setBoardList(response.data)
    })
    .catch(error => {
      console.log(error)
    })
  }, [])
  if(!boardList) {
    return <h1>등록된 게시글이 없음</h1>
  }
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
          </tr>
        </thead>
        <tbody>
          {
            boardList.map((board, i) => {
              return (
                <tr key={i}>
                  <td>{board.id}</td>
                  <td>
                    <Link to={`/board/${board.id}`}>
                      {board.title}
                    </Link>
                    </td>
                  <td>{board.writer.username}</td>
                </tr>

              )
            })
          }
        </tbody>
      </table>
    </>
  )
}

export default BoardList;