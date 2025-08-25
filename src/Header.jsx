import { Link } from "react-router-dom";

const Header = ({auth, setAuth, userInfo, setUserInfo}) => {
  const logout = () => {
    sessionStorage.removeItem('jwt');
    setAuth(false);
    setUserInfo('');
  }
  return (
    <>
    <div>
      {userInfo && <p> {userInfo.username}환영</p>}
      {
        auth ? <Link to='' onClick={logout}>로그아웃</Link>
            : <Link to='/login'>로그인</Link> 
      }
      <Link to='/write'>글 작성</Link>
      <Link to='/signup'>회원가입</Link>
      
    </div>
    </>
  )
}

export default Header;