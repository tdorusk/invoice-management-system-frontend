"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const Navlink = () => {
    const [open, setOpen] = useState(false);

  return (
    <>
        <button
          onClick={() => setOpen(!open)}
          className='inline-flex items-center p-2 justify-center text-sm text-gray-500 rounded-md md:hidden hover:bg-gray-100'
        >
            {!open ? (
              <Menu className="h-6 w-6" />
            ) : (
              <X className="h-6 w-6" />
            )}
        </button>
    </>
  )
}

export default Navlink
