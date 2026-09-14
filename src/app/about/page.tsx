import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: 'About',
  description: "This page is mentioned about mission, vision, and teamwork of the whole platform performance.",
  keywords:"About DSRSTORE, Mision DSRSTORE, Vision DSRSTORE, Team DSRSTORE",
  openGraph:{
    title: 'About',
     description: "This page is mentioned about mission, vision, and teamwork of the whole platform performance.",
    images:['storeThumbnail.png']
  }
};

export default function AboutPage() {
  return (
    <div>About page</div>
  )
}
