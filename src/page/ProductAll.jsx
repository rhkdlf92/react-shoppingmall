import React, { useEffect, useState } from 'react';
import ProductCard from '../component/ProductCard';
import { Container, Row, Col } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';


const ProductAll = () => {
  const [productList, setProductList] = useState([]);
  const [query, setQuery] = useSearchParams();

  const getProducts = async () => {
    let searchQuery = query.get('q') || '';
    console.log('쿼리값은?', searchQuery);

    let url = `https://my-json-server.typicode.com/rhkdlf92/react-shoppingmall/products?q=${searchQuery}`;
    //let url = `http://localhost:5000/products?q=${searchQuery}`;
    let response = await fetch(url);
    let data = await response.json();
    //console.log(data);
    setProductList(data);
  };

  //useEffect(()=>{},[])
  useEffect(()=>{
    getProducts()
  },[query]); //쿼리가 있을 때만 let url = `http://localhost:5000/products?q=${searchQuery}`; url동작하고 아니면 원래대로


  return (
    <div>
      <Container>
        <Row>
          {productList.map((menu) => (
            <Col lg={3}>
              <ProductCard item={menu} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
};

export default ProductAll;

/* 
npm i json-server@0.17.4 설치

npx json-server --watch db.json --port 5000
서버 주소 생김 -> http://localhost:5000/products
*/