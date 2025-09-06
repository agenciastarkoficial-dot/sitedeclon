
import React from 'react';
import Logo from './Logo';

const Header = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <header className="w-full max-w-7xl mx-auto py-4 px-6 md:px-8 flex justify-center">
        <Logo />
      </header>
    </div>
  );
};

export default Header;
