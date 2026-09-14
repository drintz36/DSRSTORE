'use client'
import React, { useEffect, useState } from 'react'
import ProductComponent, { CardType } from './ProductComponent';


export default function ProductListComponent() {
    const [products, setProduct] = useState<CardType[]>([]);

    useEffect(() => {
        async function fetchingData() {
            const response = await fetch('https://fakestoreapi.com/products');
            const products = await response.json();
            setProduct(products);
        }
        fetchingData();
    },[])
  return (
    <div className='grid grid-cols-4'>
        {
            products.map((item, _) => (
                <ProductComponent key={_} title={item.title} image={item.image} description={item.description} price={item.price} id={item.id}/>
            ))
        }
    </div>
  )
}
  