import ProductDetailComponent from '@/components/products/ProductDetailComponent';
import React from 'react'
import ProductDetailListComponent from '@/components/products/ProductDetailListComponent'

import type { Metadata, ResolvingMetadata } from 'next'
 
type Props = {
  params: Promise<{ id: string }>
}
 
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { id } = await params
 
  // fetch data
  const response = await fetch(`${process.env.FAKE_STORE_API_URL}/products/${id}`)
 
  if(!response.ok){
    return {
      title: 'Product Not Found',
    };
  }

  const product = await response.json();
  
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []
 
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [`${product.image}`, ...previousImages],
    },
  }
}

export default async function DetailProductPage({params} : {params: Promise<{id: string}>}) {
    const {id} = await params;
  return (
    <ProductDetailListComponent id={Number(id)}/>
  )
}
