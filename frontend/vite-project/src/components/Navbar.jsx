import React from 'react'
import { Link } from 'react-router'
const Navbar = () => {
  return (
    <div className='flex items-center justify-between'>

            <h1 className='text-3xl font-bold text-primary font-mono tracking-tight'>Note Manager</h1>
            <div className='flex items-center gap-4'>   
                <Link to={'/create'} className='btn btn-primary'><span>New Note</span></Link>
            </div>
    </div>
  )
}

export default Navbar