import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  let {id} = useParams();
  const [product, setProduct] = useState(null);

  const getProductDetail = async () => {
    let url = `https://my-json-server.typicode.com/rhkdlf92/react-shoppingmall/products/${id}`;
    //let url = `http://localhost:5000/products/${id}`;
    let response = await fetch (url);
    let data = await response.json();
    //console.log(data);
    setProduct(data);
  };

  useEffect(()=> {
    getProductDetail();
  },[]);

  return (
    <Container className='detail-container'>
      <Row>
        {/* 왼쪽: 상품 이미지 */}
        <Col md={6} className='datail-img-area'>
          <img src={product?.img} alt=""  className='datail-img'/>
        </Col>

        {/* 오른쪽 : 상품 정보 */}
        <Col md={6} className='detail-info-area'>
          <div className='datail-title'>{product?.title}</div>
          <div className='datail-price'>{product?.price}</div>
          <div className='datail-choice'>
            {product?.choice ? "Premium Selection" : "Conscrious choice"}
          </div>

          {/* 사이즈선택 */}
          <select className='detail-size-select'>
            <option>사이즈 선택</option>
            {product?.size?.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <button className='datail-add-btn'>추가</button>
        </Col>
      </Row>
    </Container>
  )
};

export default ProductDetail;
