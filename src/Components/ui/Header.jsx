
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";

const LINKS = [
    { path: "/", name: "Home" },
    { path: "/video", name: "Video" },
    { path: "/music", name: "Music" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const linkStyle = ({ isActive }) =>
        `font-body text-sm font-medium transition ${isActive
            ? "text-light-secondary"
            : "text-light-on-surface-variant hover:text-light-on-surface"
        }`;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-light-outline-variant bg-light-background/95 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">

                {/* Brand */}
                <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3"
                >
                    <div className="rounded-xl bg-light-primary p-2.5 text-light-on-primary">
                        <Download size={20} />
                    </div>

                    <div>
                        <h1 className="font-headline text-lg font-bold leading-none text-light-on-background sm:text-xl">
                            YT Downloader
                        </h1>
                        <p className="mt-1 hidden font-mono text-[10px] tracking-wider text-light-on-surface-variant sm:block">
                            MEDIA TOOLKIT
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {LINKS.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            className={linkStyle}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    className="rounded-lg p-2 text-light-on-surface transition hover:bg-light-surface-container md:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-light-outline-variant bg-light-background px-5 py-4 md:hidden">
                    <div className="mx-auto flex max-w-6xl flex-col gap-1">
                        {LINKS.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === "/"}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-3 font-body text-sm font-medium transition ${isActive
                                        ? "bg-light-secondary-container text-light-on-secondary-container"
                                        : "text-light-on-surface-variant hover:bg-light-surface-container"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
