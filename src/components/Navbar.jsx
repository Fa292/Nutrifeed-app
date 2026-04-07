import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <section className="fixed inset-x-0 top-0 z-500 flex items-center justify-between p-4 bg-white">
      <div className="flex items-center gap-3">
        <img className="h-5 w-auto" src="/assets/logo.png" alt="Logo" />
        <Link to="/" className="text-xl font-headline font-bold text-primary hover:text-primaryContainer transition-colors">
          Nutrifeed
        </Link>
      </div>

      <ul className="hidden md:flex items-center gap-8 list-none">
        <li>
          <Link to="/" className="text-onSurface hover:text-primary font-body font-medium transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link to="/calculator" className="text-onSurface hover:text-primary font-body font-medium transition-colors">
            Calculator
          </Link>
        </li>
        <li>
          <Link to="/savings" className="text-onSurface hover:text-primary font-body font-medium transition-colors">
            Savings
          </Link>
        </li>
        <li>
          <Link to="/insights" className="text-onSurface hover:text-primary font-body font-medium transition-colors">
            Insights
          </Link>
        </li>
      </ul>

      <button
        type="button"
        className="bg-[#012d1d] text-white px-6 py-2 rounded-xl font-body font-medium transition-colors duration-200 min-h-10 cursor-pointer hover:bg-[#1b4332]"
      >
        Get Started
      </button>
    </section>
  )
}

export default Navbar