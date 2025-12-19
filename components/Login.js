'use client';

import React, { useState } from 'react'
import { Fugaz_One } from 'next/font/google';
import Button from './Button';
import { useAuth } from '@/context/AuthContext';

const fugaz = Fugaz_One({ subsets: ['latin'], weight: ['400'] });

export default function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [errorSigningIn, setErrorSigningIn] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);

  const { signup, login } = useAuth();

  async function handleSubmit() {
    if(!email || !password || password.length < 6) {
      setErrorSigningIn(true);
      return;
    }

    setAuthenticating(true);
    try {
      if(isRegister) {
        console.log("signing up new user...");
        await signup(email, password);
      } else {
        console.log('Logging in existing user...');
        await login(email, password);
      }
    } catch (error) {
      console.log(error.message);
      setErrorSigningIn(true);
    } finally {
      setAuthenticating(false);
    }
  }

  return (
    <div className='flex flex-col flex-1 justify-center items-center gap-4'>
      <h3 className={'text-4xl sm:text-5xl md:text-6xl ' + fugaz.className}>{isRegister ? 'Register' : 'Log in'}</h3>
      <p>You&#39;re one step away!</p>
      
      {errorSigningIn && !authenticating && (
        <p style={{color: 'red'}}>Invalid username or password</p>
      )}

      <input value={email} onChange={(e) => setEmail(e.target.value)} className='w-full max-w-100 mx-auto px-3 py-2 sm:py-3 border border-solid border-indigo-400 rounded-full outline-none duration-200 hover:border-indigo-600 focus:border-indigo-600' placeholder='Email' type='email'/>
      <input value={password} onChange={(e) => setPassword(e.target.value)} className='w-full max-w-100 mx-auto px-3 py-2 sm:py-3 border border-solid border-indigo-400 rounded-full outline-none duration-200 hover:border-indigo-600 focus:border-indigo-600' placeholder='Password' type='password'/>
      <div className='max-w-100 w-full mx-auto'> 
        <Button clickHandler={handleSubmit} text={authenticating ? 'Submitting' : 'Submit'} full/>
      </div>
      <p className='text-center'>{isRegister ? 'Already have an account? ' : 'Don\'t have an account? '}<button onClick={() => setIsRegister(!isRegister)}className='text-indigo-600 cursor-pointer'>{isRegister ? ' Login' : ' Sign up'}</button></p>
    </div>
  )
}
