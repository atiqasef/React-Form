import React from 'react'

export default function Form() {
    const handleSubmit = (e) => {
            e.preventDefault();
            console.log('submit button clicked', e.target.name.value);
            console.log('submit button clicked', e.target.email.value);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Type your name' name='name' />
        <br />
        <input type="email" placeholder='Type your mail' name='email' />
        <br />
        <input type="submit" />
        </form>
    </div>
  )
}
