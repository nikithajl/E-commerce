import { useContext, useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Store } from "../Store"
import { useSignupMutation } from "../hooks/userHooks"
import { toast } from "react-toastify"
import { getError } from "../utils"
import { ApiError } from "../types/ApiError"
import { Button, Container, Form } from "react-bootstrap"
import { Helmet } from "react-helmet-async"


export default function SignupPage() {
    const navigate = useNavigate()
    const { search } = useLocation()
    const redirectInUrl = new URLSearchParams(search).get('redirect')
    const redirect = redirectInUrl ? redirectInUrl : '/'

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const { state, dispatch } = useContext(Store)
    const { userInfo } = state

    useEffect(() => {
        if (userInfo) {
            navigate(redirect)
        }
    }, [navigate, redirect, userInfo])

    const { mutateAsync: signup } = useSignupMutation()

    const submitHandler = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            toast.error('Password does not match')
            return
        }
        try {
            const data = await signup ({
                name,
                email,
                password,
            })
            dispatch({ type: 'USER_SIGNIN', payload: data})
            localStorage.setItem('userInfo', JSON.stringify(data))
            navigate(redirect)
        }
        catch (err) {
            toast.error(getError(err as ApiError))
        }
    }

    return (
        <Container  style={{marginTop:'100px'}} className="small-container">
            <Helmet>
                <title>Sign Up</title>
            </Helmet>
            <h1  style={{color:'white'}} className="my-3">Sign Up</h1>
            <Form onSubmit={submitHandler}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label style={{color:'white'}}>Name</Form.Label>
                    <Form.Control 
                        required
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="email">
                    <Form.Label style={{color:'white'}}>Email</Form.Label>
                    <Form.Control 
                        type="email" 
                        required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="password">
                    <Form.Label style={{color:'white'}}>Password</Form.Label>
                    <Form.Control 
                        type="password" 
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="confirmPassword">
                    <Form.Label style={{color:'white'}}>Confirm Password</Form.Label>
                    <Form.Control 
                        type="password" 
                        required
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </Form.Group>
                <div className="mb-3">
                    <Button style={{backgroundColor:'white',color:'black',border:'none'}} type="submit">Sign Up</Button>
                </div>
                <div style={{color:'white'}} className="mb-3">
                    Already have an account? {' '}
                    <Link to={`/signin?redirect=${redirect}`}>Sign In</Link>
                </div>
            </Form>
        </Container>
    )
}



