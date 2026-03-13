import React from 'react';

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <img className="w-[50%]" src="https://picsum.photos/700?random" alt="" />

      <main>{children}</main>
    </div>
  );
}

export default AuthLayout;
