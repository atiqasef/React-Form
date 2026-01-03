import React, { useState } from 'react'
import ProductList from './ProductList'
import ProductTable from './ProductTable'

export default function ProductManagement() {
    const [products, setProducts] = useState([]);
    const handleAddProduct = (newProduct) => {
        const newProducts = [...products, newProduct]
            setProducts(newProducts);
    }
  return (
    <div>
        <ProductList handleAddProduct={handleAddProduct}></ProductList>
        <ProductTable products={products}></ProductTable>
    </div>
  )
}
