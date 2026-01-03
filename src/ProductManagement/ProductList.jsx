import React, { useState } from 'react'

export default function ProductList({ handleAddProduct }) {
    const [error, setError] = useState('');
    const productSubmit = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;

        if (name.length === 0) {
            setError('Please provide a name');
            return;
        }
        else if (price.length === 0) {
            setError('Price is required');
            return;
        }
        
        else if (price < 0) {
            setError('Price can not be negative');
            return;
        }
        else {
            setError('');

        }


        const newProduct = {
            name,
            price,
            quantity
        };
        handleAddProduct(newProduct);



    }
    return (
        <div>
            <form onSubmit={productSubmit}>
                <input type="text" name="name" placeholder='Name' id="" /> <br />
                <input type="text" name="price" placeholder='Price' id="" /><br />
                <input type="text" name="quantity" placeholder='Quantity' id="" /> <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{ color: 'red' }}><small>{error}</small></p>
        </div>
    )
}
