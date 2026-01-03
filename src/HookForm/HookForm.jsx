import React from 'react'
import useInputField from '../useInputField/useInputField';

export default function HookForm() {
    const [name, nameOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');
    const [password, passwordOnChagne] = useInputField('');
    const handleSubmit = (e) => {
            e.preventDefault();
            console.log('Submit', name, email, password);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" defaultValue={name} onChange={nameOnChange} placeholder='Name' /> <br />
            <input type="email" onChange={emailOnChange} name=""  /> <br />
            <input type="password" onChange={passwordOnChagne} name="" /> <br />
            <input type="submit" value="Submit" />
        </form>
    </div>
  )
}
