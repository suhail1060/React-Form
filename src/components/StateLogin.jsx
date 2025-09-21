import { useState } from 'react';
import Input from './Input';
import {isEmail, isNotEmpty, hasMinLength} from '../util/validation.js';
import useInput from '../hooks/useInput.js';

export default function Login() {
  const {
    value:emailValue,
    handleInputChange:handleEmailChange,
    handleInputBlur:handleEmailBlur,
    hasError:emailhasError
  }=useInput('', (value)=>isEmail(value) && isNotEmpty(value));

  const {
    value:passwordValue,
    handleInputChange:handlePasswordChange,
    handleInputBlur:handlePasswordBlur,
    hasError:passwordHasError
  }=useInput('',(value)=>hasMinLength(value,6));

  function handleSubmit(event) {
    event.preventDefault();
    if(emailhasError || passwordHasError){
      return;
    }
    console.log(emailValue, passwordValue);
    
  }

  

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
        id="email"
        label="email"
        type="email"
        name="email"
        onBlur={handleEmailBlur}
        onChange={handleEmailChange}
        value={emailValue}
        error={emailhasError && 'Please enter a valid email.'}
        />

        <Input
        id="password"
        label="password"
        name="password"
        type="password"
        onBlur={handlePasswordBlur}
        onChange={handlePasswordChange}
        value={passwordValue}
        error={passwordHasError && 'Please enter a valid password'}
        />
        {/* <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" onBlur={() => { handleBlur('email') }} value={enteredValues.email} onChange={(event) => { handleInputChange('email', event.target.value) }} />
          <div className="control-error">{invalidEmail && <p>Please enter a valid email</p>}</div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={enteredValues.password} onChange={(event) => { handleInputChange('password', event.target.value) }} />
        </div>*/}
      </div> 

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button" >Login</button>
      </p>
    </form>
  );
}
