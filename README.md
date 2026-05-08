# CommerceFlow

A modern ecommerce storefront built with **Next.js**, **TypeScript**, and **Tailwind CSS**, designed to deliver a premium shopping experience with a polished frontend and an admin-style dashboard.

## Overview

CommerceFlow is a portfolio-grade ecommerce project focused on clean UI, responsive design, and realistic storefront flows. It includes product browsing, search, wishlist, cart, checkout, success flow, and an admin dashboard for product insights.

## Highlights

- Premium ecommerce homepage
- Product listing page with filters
- Single product detail page
- Inline live search dropdown
- Full search page
- Wishlist / favorites
- Cart functionality
- Checkout flow
- Success page
- Admin dashboard with insights and charts
- Mobile responsive navigation and layouts

## Tech Stack

- **Next.js 16**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React**
- **Fake Store API**
- **localStorage** for cart and wishlist persistence

## Features

### Storefront
- Elegant homepage with category-driven sections
- Product listing with search and category filtering
- Product detail page with pricing and highlights
- Wishlist management
- Cart with quantity controls
- Checkout form and order summary
- Success / confirmation page

### Search
- Navbar live search dropdown
- Dedicated search page
- Search with default products and pagination-like browsing flow

### Admin Dashboard
- Product statistics
- Category distribution
- Stock distribution
- Top rated products
- Premium sidebar layout
- Responsive dashboard sections

### Responsive Experience
- Mobile-friendly homepage
- Responsive products page
- Responsive product detail page
- Responsive cart and checkout
- Mobile wishlist and success pages
- Mobile admin layout
- Mobile drawer navigation

## Project Structure

```bash
src/
  app/
    admin/
    cart/
    checkout/
    products/
      [id]/
    search/
    success/
    wishlist/
  components/
    layout/
    storefront/
  lib/
  types/

## Getting Started

## Clone the repository
git clone https://github.com/Basit95/commerce-flow.git
cd commerce-flow

## Install dependencies
npm install

## Run development server
npm run dev

## Build for production
npm run build

## Start production server
npm run start

## Configuration
Remote Images

Make sure next.config.ts allows these image domains:

fakestoreapi.com
images.unsplash.com
cdn.dummyjson.com
Demo Data

This project uses Fake Store API for product data.
Some fields such as discount, brand, and multi-image gallery are adapted for storefront presentation.

Current Functionality
Cart
Add to cart
Increase / decrease quantity
Remove items
Clear cart
Persist cart in localStorage
Wishlist
Add to wishlist
Remove from wishlist
Clear wishlist
Navbar wishlist count
Search
Search from navbar
Live dropdown results
Search page results
Browse products by category
Checkout
Shipping details form
Order summary
Mock checkout submission
Success page after order placement
Admin
Total products
Categories count
Low stock items
Average price
Stock and category insights
Top categories and quick actions
Deployment Notes

## Before deployment, verify:

npm run build passes successfully
all internal links work
all image domains are configured
cart and wishlist work in browser
mobile menu works correctly
checkout flow completes without issues

## Recommended deployment flow:

Deploy to UAT / staging
Complete QA testing
Fix issues if found
Push to production
Future Improvements
Real authentication
Backend and database integration
Real payment gateway
Order history
User profile area
Coupon system
Product reviews
Admin CRUD for products
Advanced filtering and sorting
Author

## Basit Ahmed

GitHub: Basit95
