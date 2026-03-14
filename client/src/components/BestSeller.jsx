import React from 'react'
import ProductCard from './ProductCard'
import { useAppContext } from '../context/AppContext'

const BestSeller = () => {
    const { products } = useAppContext();

    return (
        <div className='mt-16'>
            <p className='text-2xl md:text-3xl font-medium'>Best Sellers</p>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-4'>
                {products
                    .filter(product => product.inStock)   // only in-stock products
                    .slice(0, 5)                           // first 5 items
                    .map((product, index) => (             // correct arrow syntax
                        <ProductCard key={index} product={product} />
                    ))
                }
            </div>
        </div>
    )
}

export default BestSeller
