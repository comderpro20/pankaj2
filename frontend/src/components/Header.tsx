"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import { CircleUserRound, ShoppingCart } from 'lucide-react';
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2"><span className="font-bold">VidStream</span></Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            {user ? (
              <>
                <Link href="/cart">
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {itemCount > 0 && (
                      <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-red-100 bg-red-600 rounded-full">
                        {itemCount}
                      </span>
                    )}
                  </Button>
                </Link>
                <span className="text-sm font-medium hidden sm:inline">Hi, {user.username}</span>
                <Button onClick={logout} variant="ghost">Log Out</Button>
              </>
            ) : (
              <>
                <Link href="/login"><Button variant="ghost">Log In</Button></Link>
                <Link href="/signup"><Button>Sign Up</Button></Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}