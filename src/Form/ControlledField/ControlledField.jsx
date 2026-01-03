import React, { useState } from 'react'

export default function ControlledField() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = (e) => {
            e.preventDefault();
            console.log('Form Submitted');
    }
    const handleOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);
        if( password.length < 6){
            setError('password must be 6 character');
        }
        else{
            setError('');
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder='Name' id="" /> <br />
            <input type="email" name="email" placeholder='Email' id="" /> <br />
            <input type="password" name="password" onChange={handleOnChange} defaultValue={password} placeholder='Password' id="" /> <br />
            <input type="submit" value="Submit" />
        </form>
        <p><small style={{color: 'red'}}>{error}</small></p>
    </div>
  )
}
