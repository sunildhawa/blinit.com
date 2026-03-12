export default function Footer() {
  return (
    <footer className="bg-gray-100 text-slate-700 mt-10">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Brand & About */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-swoo-teal">Swoo Tech Mart</h3>
          <p className="text-sm text-slate-600">
            Quality products, fastest delivery, and 24/7 customer support.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="font-bold mb-2">Shop</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-swoo-teal">All Products</a></li>
            <li><a href="#" className="hover:text-swoo-teal">Deals</a></li>
            <li><a href="#" className="hover:text-swoo-teal">New Arrivals</a></li>
            <li><a href="#" className="hover:text-swoo-teal">Best Sellers</a></li>
          </ul>
        </div>

        {/* Help & Support */}
        <div>
          <h4 className="font-bold mb-2">Help</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-swoo-teal">Customer Service</a></li>
            <li><a href="#" className="hover:text-swoo-teal">Shipping</a></li>
            <li><a href="#" className="hover:text-swoo-teal">Returns</a></li>
            <li><a href="#" className="hover:text-swoo-teal">FAQs</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="font-bold mb-2">Contact Us</h4>
          <p className="text-sm text-slate-600">support@swootechmart.com</p>
          <p className="text-sm text-slate-600">+1 234 567 890</p>
          <div className="flex gap-3 mt-2 text-lg">
            <a href="#" className="hover:text-swoo-teal">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="hover:text-swoo-teal">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-swoo-teal">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-200 text-center text-sm py-4 text-slate-600">
        © {new Date().getFullYear()} Swoo Tech Mart. All rights reserved.
      </div>
    </footer>
  );
}
