import React from 'react';

import Link from 'next/link';

function Navbar() {
  return (
    <nav className="bg-blue-500 text-white py-7">
      <div className="container mx-auto max-w-350 flex items-center justify-between">
        <Link href={'/'}>Logo</Link>

        <div className="flex items-center gap-10">
          <Link href={'/about'}>About</Link>
          <Link href={'/contact'}>Contact</Link>
          <Link href={'/products'}>Product</Link>
          <Link href={'/user'}>User</Link>
          <Link href={'/admin/dashboard'}>admin</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
