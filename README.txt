KAPPU WEBSITE - README
======================

A student web development final project: a website for Kappu, a specialty
coffee spot in HSR Layout, Bengaluru (by Brew Lore).
This is NOT the official Kappu website. Orders are requests sent by email.

HOW TO OPEN
-----------
1. Keep all files in this folder together (index.html, style.css,
   script.js and the images folder).
2. Double-click index.html. It opens in your browser.
   You need internet for the Google Fonts (Cormorant Garamond and DM Sans).

FILES
-----
index.html   All the content: navigation, home, story, menu, gallery,
             contact, checkout and the cart/pop-ups.
style.css    All the styling. Mobile first, then 768px, 1000px, 1200px.
script.js    Menu data, cart, checkout, validation, pop-ups, scroll reveal.
images/      logo.png (symbol only), logo-full.jpg (symbol + name),
             latte-art.jpg, cafe-interior.jpg, cafe-counter.jpg,
             coffee-shelf.jpg (beans and brewing gear, used as decor)

THINGS STILL TO CONFIRM WITH THE OWNER
--------------------------------------
- Drink prices come from the Kappu menu screenshots provided for this
  project. Check them against the Zomato listing before submitting.
  To change a price, open script.js, find the drink in the menuItems
  array and edit price (Hot or single price) and icedPrice (Iced).
- Payment methods (checkout shows [PAYMENT METHOD TO CONFIRM]).
- Delivery charges (checkout says "to be confirmed by Kappu").
- Opening hours 8:15 AM - 9:45 PM (taken from the Zomato listing).
- Cold brew names: the site uses the café menu names (Cranberry, Orange
  and Barrel-Aged). Zomato lists "CJ Cold Brew" and "OJ Cold Brew".

REPLACE THESE PHOTOS WITH BIGGER ORIGINALS
------------------------------------------
cafe-interior.jpg and cafe-counter.jpg are very small, so they look soft
when enlarged. Keep the same file names when you replace them.

LIMITS OF THIS PROJECT
----------------------
- The cart lives in the page's memory only (no storage is allowed in the
  course), so refreshing the page empties the cart.
- There is no payment gateway, database or automatic order system.
  Orders and messages open the visitor's email app with the text filled in.
