import React from 'react'
import logo from "../assets/amazon_logo.png"
const Footer = () => {
  return (
    <footer>
      <img src={logo} alt="" width={100} />
      <p>1994-{new Date().getFullYear()}, Amazon.com, Inc. or its affiliates</p>
    </footer>
  )
}

export default Footer
