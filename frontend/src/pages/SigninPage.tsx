import { useContext, useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Store } from "../Store"
import { useSigninMutation } from "../hooks/userHooks"
import { toast } from "react-toastify"
import { getError } from "../utils"
import { ApiError } from "../types/ApiError"
import { Button, Container, Form } from "react-bootstrap"
import { Helmet } from "react-helmet-async"
import LoadingPage from "./LoadingPage"


export default function SigninPage() {
    const navigate = useNavigate()
    const { search } = useLocation()
    const redirectInUrl = new URLSearchParams(search).get('redirect')
    const redirect = redirectInUrl ? redirectInUrl : '/'

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { state, dispatch } = useContext(Store)
    const { userInfo } = state

    const { mutateAsync: signin, isLoading } = useSigninMutation()

    const submitHandler = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        try {
            const data = await signin ({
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
 
    useEffect(() => {
        if (userInfo) {
            navigate(redirect)
        }
    }, [navigate, redirect, userInfo])

    if (isLoading) {
        return(
            <LoadingPage />
        )
    }

    return (
        <Container style={{marginTop:'100px'}} className="small-container">
            <Helmet>
                <title>Sign In</title>
            </Helmet>
            <h1 style={{color:'white'}} className="my-3">Sign In</h1>
            <Form onSubmit={submitHandler}>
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
                <div className="mb-3">
                    <Button style={{backgroundColor:'white',color:'black',border:'none'}} disabled={isLoading} type="submit">Sign In</Button>
                </div>
                <div style={{color:'white'}} className="mb-3">
                    New customer? {' '}
                    <Link to={`/signup?redirect=${redirect}`}>Create your account</Link>
                </div>
            </Form>
        </Container>
    )
}