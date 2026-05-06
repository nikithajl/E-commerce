import { Nav, NavDropdown, Navbar} from "react-bootstrap";
import NavbarToggle from "react-bootstrap/esm/NavbarToggle";
import { LinkContainer } from "react-router-bootstrap";
import { Link  } from "react-router-dom";
import { ToastContainer } from "react-toastify";

export default function LandingPage() {

    return(
        <div className="d-flex flex-column vh-100 lp-bg">
            <ToastContainer position="bottom-center" limit={1} />
            <header>
                <Navbar className="d-flex flex-column align-items-stretch p-2 pb-0 mb-3 lp-nav-bg" expand="lg">
                    <div className="d-flex justify-content-between align-items-center">
                        <img className="lp-img" src="../../public/images/nexforce1.png" alt=""
                            width="110"
                            height="70"
                        />
                        <Navbar.Brand className="lp-nav-brand">NEXFORCE</Navbar.Brand>
                        <Nav className="w-100 justify-content-end">
                            <Navbar className="d-flex justify-content-between p-2 pb-0 mb-3">
                                <Link to="/nexforce" className="nav-link lp-header-link d-none d-md-block d-lg-block">HOME</Link>
                                <Link to="/shop" className="nav-link  lp-header-link d-none d-md-block d-lg-block">SHOP</Link>
                                <Link to="/contact" className="nav-link lp-header-link d-none d-md-block d-lg-block">CONTACT</Link>
                            </Navbar> 
                            <NavbarToggle>
                                <NavDropdown title="">
                                    <LinkContainer to="/">
                                        <NavDropdown.Item>HOME</NavDropdown.Item>
                                    </LinkContainer>
                                    <NavDropdown.Divider/>
                                    <LinkContainer to="/orderhistory">
                                        <NavDropdown.Item>SHOP</NavDropdown.Item>
                                    </LinkContainer>
                                    <NavDropdown.Divider/>
                                    <LinkContainer to="/orderhistory">
                                        <NavDropdown.Item>CONTACT</NavDropdown.Item>
                                    </LinkContainer>
                                </NavDropdown>
                            </NavbarToggle>   
                        </Nav>
                        
                    </div>
                </Navbar>
            </header>
            <main>
                <div className="lp-electronics">ELECTRONICS</div>
                <img className="lp-imgs" src="../../public/images/fig 1 aur.png"
                    height="650"
                    width="650"
                />    
                <div className="lp-cont">CONTENT</div>
                <button className="lp-button">SHOP NOW</button>
            </main>
        </div>
    )
}