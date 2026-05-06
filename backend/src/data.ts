import bcrypt from 'bcryptjs'
import { User } from './models/userModel'
import {Product} from './models/productModel'

export const sampleProducts:Product[]=[
    {
        name: 'Rasp',
        slug: 'rasp',
        category: 'Kit',
        image: '../images/rasp.png',
        brand: 'Nexforce',
        price: 668,
        countStock: 10,
        description: ' ',
        rating: 3.3,
        numReviews: 10,
    },

    {
        name: 'Robot Car Kit',
        slug: 'robot-car-kit',
        category: 'Kit',
        image: '../images/Robot car kit.jpg',
        brand: 'Nexforce',
        price: 319,
        countStock: 14,
        description: ' ',
        rating: 3.5,
        numReviews: 17,  
    },

    {
        name: 'Weather Station',
        slug: 'weather-station',
        category: 'Kit',
        image: '../images/weather station.png',
        brand: 'Nexforce',
        price: 499,
        countStock: 9,
        description: ' ',
        rating: 2.7,
        numReviews: 10,   
    },

    {
        name: 'Home Automation Kit',
        slug: 'home-automation-kit',
        category: 'Kit',
        image: '../images/home automation kit.jpeg',
        brand: 'Nexforce',
        price: 499,
        countStock: 12,
        description: ' ',
        rating: 3.3,
        numReviews: 15,
    }
]

export const sampleUsers: User[] = [
    {
        name: 'Joe',
        email: 'admin@example.com',
        password: bcrypt.hashSync('123456'),
        isAdmin: true,
    },
    {
        name: 'John',
        email: 'user@example.com',
        password: bcrypt.hashSync('123456'),
        isAdmin: false,
    },
]