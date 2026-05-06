import {Row,Col,Carousel} from 'react-bootstrap'
import MessageBox from '../components/MessageBox'
import { ApiError } from '../types/ApiError'
import { getError } from '../utils'
import ProductItem from '../components/Productitem'
import { Helmet } from 'react-helmet-async'
import { useGetProductsQuery } from '../hooks/productHooks'
import {Cloudinary} from "@cloudinary/url-gen";
import {AdvancedImage} from '@cloudinary/react';
import LoadingPage from './LoadingPage'
import { useEffect, useState } from 'react'


export default function HomePage() {
  const { data: products, isLoading, error } = useGetProductsQuery()
  const cld = new Cloudinary({cloud: {cloudName: 'dp25htvix'}});
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    const delay = setTimeout(() => {
      setShowLoading(false);
    }, 2000);
    return () => clearTimeout(delay);
  }, []);

  if(isLoading || showLoading )
    {
      return (<LoadingPage/>) 
    }


  return (
     error ? (
    <MessageBox variant="danger">{getError(error as ApiError)}</MessageBox>
  ) : (
    <div>
      <Row>
        <Helmet>
          <title>NexForce</title>
        </Helmet>
        <div className="container-spacing">
          <Carousel style={{ backgroundColor: 'black', border: '2px solid white', borderRadius: '12px' }}>
            {products!.map((product) => (
              <Carousel.Item key={product.slug}>
                <AdvancedImage className="carousel-image" cldImg={cld.image(product.image)} width={258} height={250}/>
                <Carousel.Caption>
                  <h2 className="carousel-caption" style={{ color: 'white', fontFamily: 'popins' }}>{product.name}</h2>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
        {products!.map((product) => (
          <Col key={product.slug} sm={6} md={4} lg={3}>
            <ProductItem product={product} />
          </Col>
        ))}
      </Row>
    </div>
  ))
}
