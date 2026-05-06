import React, { useState } from 'react'
import { Button, Form, FormControl, InputGroup } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useGetProductsQuery } from '../hooks/productHooks'
import { toast } from "react-toastify"

export default function SearchBox() {
  const navigate = useNavigate()
  const { data: products } = useGetProductsQuery()
  const [query, setQuery] = useState('')

  const submitHandler = (e: React.SyntheticEvent) => {
    e.preventDefault()
    const lower = query.toLowerCase()
    const result = lower.replace(/\b\w/g, (match) => match.toUpperCase())
    if (products && products.length > 0) {
      const searchProduct = products.find(product => product.name === result)
      if (searchProduct)
      {
        navigate(`/product/${searchProduct.slug}`)
      }
      else
      {
        toast.dark('Sorry!.No product Found.')
      }
    }
    else 
    {
      toast.dark('Sorry!.No product Found.')
    }
  }

  return (
    <Form id="search" className="flex-grow-1 d-flex me-auto" onSubmit={submitHandler}>
      <InputGroup>
        <FormControl
          type="text"
          
          placeholder="Search Nexforce"
          onChange={(e) => setQuery(e.target.value)}
        ></FormControl>
        <Button type="submit" id="btn-color">
          <i className="fas fa-search"></i>
        </Button>
      </InputGroup>
    </Form>
  )
}
