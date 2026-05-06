import { useState } from "react"
import { toast } from "react-toastify"
import { getError } from "../../utils"
import { ApiError } from "../../types/ApiError"
import { Button, Container, Form } from "react-bootstrap"
import { Helmet } from "react-helmet-async"
import { useCreateProductMutation } from "../../hooks/productHooks"

 
export default function CreateProductPage() {

    function previewFiles(file: File | null) {
        if (!file) {
            return
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onloadend = () => {
            setImage(reader.result as string);
        }
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const input = e.target as HTMLInputElement
        const selectedFile: File | null = input.files ? input.files[0] : null
        previewFiles(selectedFile)
    }
      

    const { mutateAsync: createproduct } = useCreateProductMutation()

    const [name, setName] = useState('')
    const [slug, setSlug] = useState('')
    const [category, setCategory] = useState('')
    const [image, setImage] = useState('')
    const [brand, setBrand] = useState('')
    const [price, setPrice] = useState(0)
    const [countStock, setCountStock] = useState(0)
    const [description, setDescription] = useState('')
    const [rating, setRating] = useState(0)
    const [numReviews, setNumReviews] = useState(0)

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createproduct ({
                name,
                slug,
                category,
                image,
                brand,   
                price,
                countStock,       
                description,
                rating,
                numReviews,
            })
            toast.success('Product Created Successfully')
        }
        catch (err) {
            toast.error(getError(err as ApiError))
        }
    }

    return (
        <Container className="small-container">
            <Helmet>
                <title>Create Product</title>
            </Helmet>
            <h1 className="my-3">Create Product</h1>
            <Form onSubmit={submitHandler}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Product Name</Form.Label>
                    <Form.Control 
                        type="text"
                        required
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="slug">
                    <Form.Label>Product Slug</Form.Label>
                    <Form.Control 
                        type="text" 
                        required
                        onChange={(e) => setSlug(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="category">
                    <Form.Label>Product Category</Form.Label>
                    <Form.Control 
                        type="text" 
                        required
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="image">
                    <Form.Label>Product Image</Form.Label>
                    <Form.Control 
                        type="file"
                        accept="image/*"
                        required
                        onChange={handleChange}
                    /> 
                    <img src={image} alt="" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="brand">
                    <Form.Label>Product Brand</Form.Label>
                    <Form.Control 
                        type="text" 
                        required
                        onChange={(e) => setBrand(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="price">
                    <Form.Label>Product Price</Form.Label>
                    <Form.Control 
                        type="number" 
                        required
                        onChange={(e) => setPrice(parseInt(e.target.value))}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="countStock">
                    <Form.Label>Product Stock</Form.Label>
                    <Form.Control 
                        type="number" 
                        required
                        onChange={(e) => setCountStock(parseInt(e.target.value))}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="description">
                    <Form.Label>Product Description</Form.Label>
                    <Form.Control 
                        type="textarea" 
                        
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="rating">
                    <Form.Label>Product Rating</Form.Label>
                    <Form.Control 
                        type="floating" 
                        required
                        onChange={(e) => setRating(parseInt(e.target.value))}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="numReviews">
                    <Form.Label>Product Reviews</Form.Label>
                    <Form.Control 
                        type="number" 
                        required
                        onChange={(e) => setNumReviews(parseInt(e.target.value))}
                    />
                </Form.Group>
                <div className="mb-3">
                    <Button id="color" type="submit">Submit</Button>
                </div>
            </Form>
        </Container>
    )
}


