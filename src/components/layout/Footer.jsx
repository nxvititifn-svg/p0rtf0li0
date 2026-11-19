import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" className="site-footer bg-white border-t-2 border-slate-200 py-8 text-center mt-auto">
      <div className="container mx-auto px-4">
        <p className="footer-copy text-slate-500 text-sm mb-2">
          &copy; 2026 დიტო მერებაშვილი. ყველა უფლება დაცულია.
        </p>
        <p className="footer-links flex flex-wrap items-center justify-center gap-4 mb-3">
          <Link to="/" className="footer-link text-slate-700 font-semibold hover:text-blue-600">მთავარი</Link>
          <Link to="/about" className="footer-link text-slate-700 font-semibold hover:text-blue-600">ჩემს შესახებ</Link>
          <Link to="/projects" className="footer-link text-slate-700 font-semibold hover:text-blue-600">პროექტები</Link>
          <Link to="/team" className="footer-link text-slate-700 font-semibold hover:text-blue-600">თანამშრომლები</Link>
          <Link to="/comments" className="footer-link text-slate-700 font-semibold hover:text-blue-600">კომენტარები</Link>
          <Link to="/contact" className="footer-link text-slate-700 font-semibold hover:text-blue-600">კონტაქტი</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link text-slate-700 font-semibold hover:text-blue-600">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link text-slate-700 font-semibold hover:text-blue-600">LinkedIn</a>
        </p>
        <p>
          <a href="#header" className="footer-back-to-top inline-flex items-center gap-1.5 text-blue-600 text-sm font-semibold px-3 py-1 bg-blue-50 rounded-full border border-blue-200 hover:bg-blue-600 hover:text-white transition-all">
            ↑ ზევით დაბრუნება
          </a>
        </p>
      </div>
    </footer>
  );
}
