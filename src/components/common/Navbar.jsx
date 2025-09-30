import React from 'react';
import { PAGES } from '../../data/constants';
import { CoffeeIcon, ShoppingCartIcon } from '../ui/Icons';

const Navbar = ({ currentPage, setPage, cartCount, setIsModalOpen }) => (
    <header className={`fixed top-0 left-0 right-0 z-40 bg-stone-800 shadow-2xl transition duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24">
            <button 
                onClick={() => setPage('home')}
                className={`text-3xl font-serif font-extrabold text-white flex items-center tracking-wider transition duration-300 hover:text-yellow-500`}
            >
                <CoffeeIcon className={`w-8 h-8 text-yellow-500 mr-2 transform rotate-0 hover:rotate-6 transition duration-300`}/>
                Pause & Pour Kh
            </button>
            <nav className="hidden lg:flex space-x-10">
                {Object.entries(PAGES).map(([key, item]) => (
                    <button
                        key={key}
                        onClick={() => setPage(key)}
                        className={`font-medium transition duration-150 flex items-center text-lg py-2 
                            ${currentPage === key 
                                ? `text-yellow-500 border-b-2 border-yellow-500`
                                : 'text-gray-200 hover:text-white border-b-2 border-transparent hover:border-white/50'
                            }
                        `}
                    >
                        {item.name}
                    </button>
                ))}
            </nav>
            <button 
                onClick={() => setIsModalOpen(true)}
                className={`relative p-3 bg-yellow-500 text-stone-800 rounded-full shadow-xl hover:bg-amber-600 transition duration-150 transform hover:scale-110`}
            >
                <ShoppingCartIcon className="w-6 h-6 stroke-[3]"/>
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 block h-6 w-6 rounded-full ring-2 ring-white bg-red-600 text-xs font-bold text-white flex items-center justify-center -translate-y-1 translate-x-1 animate-pulse">
                        {cartCount}
                    </span>
                )}
            </button>
        </div>
    </header>
);

export default Navbar;