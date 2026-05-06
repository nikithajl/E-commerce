import { Link, useNavigate } from "react-router-dom"
import { useGetProductsQuery } from "../../hooks/productHooks"
import { Helmet } from "react-helmet-async"
import LoadingBox from "../../components/LoadingBox"
import { ApiError } from "../../types/ApiError"
import MessageBox from "../../components/MessageBox"
import { formatCurrency, getError } from "../../utils"
import { Button, Col, Row } from "react-bootstrap"
import apiClient from "../../apiClient"



export default function ProductListPage() {
    const navigate = useNavigate()
    const { data: products, isLoading, error } = useGetProductsQuery()
    const fetchData = async (slug: string) => {
        try {
            await apiClient.delete(`api/products/slug/${slug}`);
            window.location.reload()
          } catch (error) {
            console.error('Error deleting resource:', error);
          }
    }
    const handleDelete = (slug: string) => {
        fetchData(slug);
    }

    return (
        <div>
            <Helmet>
                <title>Product List</title>
            </Helmet>
            <Row>
                <Col md={10}>
                    <h1>Product List</h1>
                </Col>
                <Col md={2}>
                    <Link to="/admin/createproduct">
                        <Button id="color">Create Product</Button>
                    </Link>
                </Col>
            </Row>
            {isLoading ? (
                <LoadingBox></LoadingBox>
            )   : error ? (
                <MessageBox variant="danger">{getError(error as ApiError)}</MessageBox>
            )   : (
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>IMAGE</th>
                            <th>NAME</th>
                            <th>PRICE</th>
                            <th>ACTIONS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products!.map((product) => (
                            <tr key={product._id}>
                                <td>{product._id}</td>
                                <td>{product.image.substring(0, 10)}</td>
                                <td>{product.name}</td>
                                <td>{formatCurrency(product.price)}</td>
                                <td>
                                    <Button id="color" type="button" onClick={() => {navigate(`/product/${product.slug}`)}}>Details</Button>
                                </td>
                                <td>
                                    <Button id="color" type="button" onClick={() => handleDelete(product.slug) }>Delete</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}
