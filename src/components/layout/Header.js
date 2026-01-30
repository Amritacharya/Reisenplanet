"use client";

import Link from 'next/link';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { Bars3Icon } from '@heroicons/react/24/outline';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Destination', href: '/destination' },
  { name: 'Trekking', href: '/trekking' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  return (
    <header className="bg-white sticky top-0 z-50 py-3">
      <nav className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-15">
        <div className="flex h-16 items-center justify-between">

          <div className="flex items-center">
            <Link href="/">
              <img
                src="/images/logo.svg"
                alt="Planet Treks Pvt. Ltd - Trekking and Travel Agency"
                className="h-15 w-auto"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-abel text-lg text-gray-800 hover:text-primary transition duration-300 hover:underline underline-offset-4"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-secondary hover:bg-primary text-white font-abel text-lg font-medium px-8 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              Book Now →
            </Link>
          </div>

          <div className="md:hidden">
            <Menu as="div" className="relative">
              <MenuButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary">
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-7 w-7" aria-hidden="true" />
              </MenuButton>

              <MenuItems
                transition
                anchor="bottom end"
                className="mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
              >
                <div className="py-2">
                  {navItems.map((item) => (
                    <MenuItem key={item.name}>
                      <Link
                        href={item.href}
                        className="font-adamina block px-6 py-3 text-base text-gray-800 data-[focus]:bg-primary data-[focus]:text-white"
                      >
                        {item.name}
                      </Link>
                    </MenuItem>
                  ))}
                  <MenuItem>
                    <Link
                      href="/contact"
                      className="font-abel block px-6 py-3 mt-2 mx-4 text-base text-white bg-primary rounded-full text-center data-[focus]:bg-primary"
                    >
                      Book Now →
                    </Link>
                  </MenuItem>
                </div>
              </MenuItems>
            </Menu>
          </div>

        </div>
      </nav>
    </header>
  );
}