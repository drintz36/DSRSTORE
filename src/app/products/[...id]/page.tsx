import ProductDetailComponent from '@/components/products/ProductDetailComponent';
import React from 'react'
import ProductDetailListComponent from '@/components/products/ProductDetailListComponent'

export default async function DetailProductPage({params} : {params: Promise<{id: number}>}) {
    const {id} = await params;
  return (
    <ProductDetailListComponent id={id}/>
  )
}
