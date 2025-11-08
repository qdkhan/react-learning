import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Phone } from './Phone'
import { Television } from './Television'

export const Products = () => {
  return (
    <>
       
            <div>Products Page</div>
            <nav>
                <Link to="phone" element={<Phone />}>Phone</Link> | 
                <Link to="television" element={<Television />}> Television </Link>
            </nav>
        <Outlet />
    </>
    
  )
}
