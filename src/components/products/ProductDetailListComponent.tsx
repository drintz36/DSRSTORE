'use client'
import React, { useEffect, useState } from 'react'
import ProductComponent, { CardType } from './ProductComponent';
import ProductDetailComponent from './ProductDetailComponent';

type ProductIdType = {
    id : number
}

export default function ProductDetailListComponent({id}: ProductIdType) {
    const [products, setProduct] = useState<CardType>();

    useEffect(() => {
        async function fetchingData() {
            const response = await fetch(`https://fakestoreapi.com/products/${id}`);
            const products = await response.json();
            setProduct(products);
        }
        fetchingData();
    },[id])
  return (
    <ProductDetailComponent title={products?.title as string} image={products?.image as string} description={products?.description as string} price={products?.price as number}/>
  )
}