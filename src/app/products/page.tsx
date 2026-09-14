import ProductComponent from '@/components/products/ProductComponent'
import ProductListComponent from '@/components/products/ProductListComponent'
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: 'Products',
  description: "DSRSTORE Product Page will mentioned about listing popular product, arrival and modern clothes for men, women, and kids",
  keywords:"Sell, clothing, T-Shirt for men, T-shirt for women, discount products, free shiping, payment, credit card.",
  openGraph:{
    title: 'Products',
    description: "DSRSTORE Product Page will mentioned about listing popular product, arrival and modern clothes for men, women, and kids",
    images:['storeThumbnail.png']
  }
};

export default function ProductPage() {
  return (
    <section>
      <ProductListComponent/>
    </section>
  )
}
