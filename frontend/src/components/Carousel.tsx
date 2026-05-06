import Carousel from 'react-bootstrap/Carousel'

export default function Slider() {
  return (
    <Carousel>
      <Carousel.Item>
        <div className="d-flex align-items-center justify-content-center bg-dark text-white" style={{ height: '240px' }}>
          <div>
            <h3>Featured Products</h3>
            <p>Discover the latest electronics and kits.</p>
          </div>
        </div>
      </Carousel.Item>
      <Carousel.Item>
        <div className="d-flex align-items-center justify-content-center bg-secondary text-white" style={{ height: '240px' }}>
          <div>
            <h3>Fast Checkout</h3>
            <p>Shop with Stripe checkout.</p>
          </div>
        </div>
      </Carousel.Item>
      <Carousel.Item>
        <div className="d-flex align-items-center justify-content-center bg-black text-white" style={{ height: '240px' }}>
          <div>
            <h3>Admin Controls</h3>
            <p>Manage product listings and catalog updates.</p>
          </div>
        </div>
      </Carousel.Item>
    </Carousel>
  )
}
