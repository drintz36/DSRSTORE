import ProductDetailComponent from '@/components/products/ProductDetailComponent';
import React from 'react'
import ProductDetailListComponent from '@/components/products/ProductDetailListComponent'

import type { Metadata, ResolvingMetadata } from 'next'
 
type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}
 
export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { id } = await params
 
  // fetch data
  const product = await fetch(`${process.env.FAKE_STORE_API_URL}/products/${id}`)
  .then((res) => res.json())
 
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
