import express , { Request, Response} from 'express'
import cloudinary from '../cloudinary/cloudinary';
import asyncHandler from 'express-async-handler'
import { Product, ProductModel } from '../models/productModel'

export const productRouter = express.Router()
productRouter.get(
    '/',
    asyncHandler(async (req: Request, res: Response) => {
        const products = await ProductModel.find()
        res.json(products)
    })
)

productRouter.get(
    '/slug/:slug',
    asyncHandler(async (req: Request, res: Response) => {
        const product = await ProductModel.findOne({slug: req.params.slug})
        if (product) {
            res.json(product)
        } else {
            res.status(404).json({ message: 'Product Not Found'})
        }
    })
)

/*productRouter.delete(
    '/slug/:slug', 
    asyncHandler (async (req: Request, res: Response ) => {
    const slug = req.params.slug;
  
    try {
      const deletedProduct = await ProductModel.findOneAndDelete({slug})
  
      if (!deletedProduct) {
        return res.status(404).json({ error: 'Product not found' })
      }
      else {
      res.json({ message: 'Product deleted successfully', deletedProduct })
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ error: 'An error occurred while deleting the product' });
    }
  }));*/
  

productRouter.post(
    '/',
    asyncHandler(async (req: Request, res: Response) => {

        const {image} = req.body
        const uploadedImage = await cloudinary.uploader.upload(image,
        { 
            upload_preset: 'unsigned_uploads'
        }, 
        function(error, result) {
            if(error) {
                console.log(error); 
            }
            console.log(result)});
            try {
                res.status(200).json(uploadedImage)
            }
            catch (err){
                console.log(err)
            }    

        const product = await ProductModel.create({
          name: req.body.name,
          slug: req.body.slug,
          image: uploadedImage.public_id,
          brand: req.body.brand,
          category: req.body.category,
          description: req.body.description,
          price: req.body.price,
          countStock: req.body.countStock,
          rating: req.body.rating,
          numReviews: req.body.numReviews,
        } as Product)

        res.json({
          _id: product._id,
          name: product.name,
          slug: product.slug,
          image: uploadedImage,
          brand: product.brand,
          category: product.category,
          description: product.description,
          price: product.price,
          countStock: product.countStock,
          rating: product.rating,
          numReviews: product.numReviews,
        })
      })
);