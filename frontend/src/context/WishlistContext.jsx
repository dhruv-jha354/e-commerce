import React, { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }
  }, []);

  const saveWishlist = (newWishlist) => {
    setWishlist(newWishlist);
    localStorage.setItem("wishlist", JSON.stringify(newWishlist));
  };

  const toggleWishlist = (product) => {
    const existing = wishlist.find((item) => item._id === product._id);
    if (existing) {
      saveWishlist(wishlist.filter((item) => item._id !== product._id));
      toast.info("Removed from wishlist");
    } else {
      saveWishlist([...wishlist, product]);
      toast.success("Added to wishlist ❤️");
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  const getWishlistCount = () => {
    return wishlist.length;
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isInWishlist, getWishlistCount }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
