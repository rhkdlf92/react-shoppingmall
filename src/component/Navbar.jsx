import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
//import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons' //faUser카멜케이스로 써주면 됨/ 면은 solid/ 선은 regular로
import { faSearch } from '@fortawesome/free-solid-svg-icons'; //search 아이콘만 solid로 써야 선으로 나옴 이것만 예외
import { useNavigate } from 'react-router-dom';

const Navbar = ({ authenicate, setAuthenicate }) => {
  const menuList = [
    '여성',
    'Divided',
    '남성',
    '신생아/유아',
    '아동',
    'H&M Home',
    'Sale',
    '지속가능성'
  ];

const navigate = useNavigate();

const goHome = () => {
  navigate('/');
}
const goToLogin = () => {
  navigate('/login');
};

const logoutUser = () => {
  setAuthenicate(false); //로그아웃 처리!
  navigate('/login')
}

const search = (event) => {
  //console.log('key press');
  if(event.key === "Enter"){
    //console.log('we click this key', event.key)
    //입력한 검색어를 읽어와서 url을 바꿔준다
    let keyword = event.target.value; //자바스크립트는 그냥 value 이지만 react는 target.value
    //console.log('keyword', keyword);
    navigate(`/?q=${keyword}`);;//?q=검색어 ->이것이 되어야 서치가 가능함 -> 이것이 쿼리(q)

  }
};

  return (
    <div>
      <div className='login-button' onClick={authenicate ? logoutUser : goToLogin}>
        <FontAwesomeIcon icon={faUser} />
        <div className='login'>{authenicate ? "로그아웃" : "로그인"}</div>
      </div>
      <div className='nav-section'>
        <img
          width={200}
          src="https://www.hm.com/entrance/assets/bundle/img/HM-Share-Image.jpg" 
          onClick={goHome}
          style={{cursor:"pointer"}}
          />
      </div>
      <div className='menu-area'>
        <ul className='menu-list'>
          {menuList.map(menu => ( /* map매서드 */
            <li>{menu}</li>
          ))}
        </ul>
        <div className='top-right'>
          <FontAwesomeIcon icon={faSearch} />
          <input type="text" onKeyPress={(event)=>search(event)} className='input-box' placeholder='상품 검색' />
        </div>
      </div>
    </div>
  )
}

export default Navbar;
