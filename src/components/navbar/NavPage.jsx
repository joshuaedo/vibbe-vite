import { HamburgerEnabledIcon } from "../image/Image.jsx";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NavPage({ toggleNavPage }) {
  return (
    <motion.div
      className="nav_background fixed inset-0 z-50"
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
    >
      <div className="relative h-full">
        <HamburgerEnabledIcon toggleNavPage={toggleNavPage} />
        <div className="grid h-full grid-cols-1 place-content-center space-y-4 pl-5 pt-12 text-4xl font-bold">
          <Link className="nav-link" to="/" onClick={toggleNavPage}>
            Home
          </Link>
          <a className="nav-link" href="#tokenomics" onClick={toggleNavPage}>
            Docs
          </a>
          <a className="nav-link" href="#genesis" onClick={toggleNavPage}>
            Explore
          </a>
          <a className="nav-link" href="#community" onClick={toggleNavPage}>
            Community
          </a>
          <button className="nav-link text-left" onClick={toggleNavPage}>
            Connect wallet
          </button>
        </div>
      </div>
    </motion.div>
  );
}
