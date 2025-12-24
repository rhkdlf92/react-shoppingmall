//1. 전체 상품 페이지, 로그인, 상품 상세 페이지
//1-1. 네비게이션 바 만들기
//2. 전체 상품 페이지 에서는 전페 상품을 볼 수 있다.
//3. 로그인 버튼을 누르면 로그인 페이지가 나온다.
//4. 상품 디테일을 눌렀으나, 로그인이 안되어있을 경우 로그인 페이지가 먼저 나온다.
//5. 로그인이 되어있을 경우에는 상품 디테일 페이지를 볼 수 있다.
//6. 로그아웃 버튼을 클릭하면 로그아웃이 된다.
//7. 로그아웃이 되면 상품 디테일 페이지를 볼 수 없다. 다시 로그인페이지가 보인다.
//8. 로그인과 로그아웃이 토글되어야한다.
//9. 상품을 검색할 수 있다.
//구글에 my json server

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'; /* react bootstrap */
import { useEffect, useState  } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductAll from './page/ProductAll';
import ProductDetail from './page/ProductDetail';
import Login from './page/Login';
import Navbar from './component/Navbar';
import PrivateRoute from './route/PrivateRoute';


function App() {
  const [authenicate, setAuthenicate] = useState(false);
  //true이면 로그인이 됨, false이면 로그인이 안됨
  //로그인 버튼을 누르면 authenicate의 값이 true로 바뀌도록 만들어야함

  useEffect(()=>{
    //console.log('aaa',authenicate);
  },[authenicate]); //값이 바뀔때마다


  return (
    <div>
      <Navbar authenicate={authenicate} setAuthenicate={setAuthenicate}/>
      <Routes>
        <Route path="/" element={<ProductAll/>}/>
        <Route path="/login" element={<Login setAuthenicate={setAuthenicate}/>}/>
        <Route path="/product/:id" element={<PrivateRoute authenicate={authenicate}/>}/>
      </Routes>
    </div>
  )
}

export default App;
/* 
react 라우터 설치(구글 react router 검색 -> 클릭 후 doc installation은 최신 버전만있음)
npm install react-router-dom (한단계 낮은 버전 설치)

main.jsx에 import하고 App을 BrowserRoute로 감싸줌
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)


*/