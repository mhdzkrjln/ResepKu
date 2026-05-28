import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { LuUtensilsCrossed } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function NavbarComponent() {
    return (
        <div>
            <Navbar fluid rounded>
                <div className="container mx-auto flex items-center justify-between w-full" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <Link to={"/"}>
                        <NavbarBrand className="gap-2">
                            <LuUtensilsCrossed className="h-5 w-5 text-foreground" />
                            <span className="text-xl font-semibold">ResepKu</span>
                        </NavbarBrand>
                    </Link>
                    <NavbarToggle />
                    <NavbarCollapse>
                        <Link to={"/"}>
                            <NavbarLink className="text-xl font-medium">
                                Beranda
                            </NavbarLink>
                        </Link>
                    </NavbarCollapse>
                </div>
            </Navbar>
        </div>
    )
}