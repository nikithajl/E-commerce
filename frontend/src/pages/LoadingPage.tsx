import { Container } from "react-bootstrap";

export default function LoadingBox() {
    return (
      <Container className="loader-container">
        <h1 className="logo">
          <span>NexF    </span>
          <span className="cuboid">
            <span className="cuboid-face cuboid-face-front"></span>
            <span className="cuboid-face cuboid-face-back"></span>
            <span className="cuboid-face cuboid-face-top"></span>
            <span className="cuboid-face cuboid-face-bottom"></span>
            <span className="cuboid-face cuboid-face-left"></span>
            <span className="cuboid-face cuboid-face-right"></span>
          </span>
          <span>            rce</span>
        </h1>
      </Container>
    )
  }