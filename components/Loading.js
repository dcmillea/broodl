import React from 'react'

export default function Loading() {
  return (
    <div className='flex flex-col flex-1 justify-center items-center'>
      <i className="fa-solid fa-spinner animate-spin text-4xl sm:text-5xl text-slate-800"></i>
      <p className='text-4xl text-slate-800'>Loading...</p>
    </div>
  )
}
