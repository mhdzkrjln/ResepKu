import {
    Footer,
    FooterCopyright,
    FooterDivider,
    FooterIcon,
    FooterLink,
    FooterLinkGroup,
    FooterTitle,
} from "flowbite-react";
import { LuUtensilsCrossed } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function FooterComponent() {
    return (
        <Footer container>
            <div className="w-full">
                <div className="w-full flex justify-between">
                    <div className="container mx-auto flex items-center" style={{ fontFamily: "'Playfair Display', serif" }}>
                        <div className="flex gap-2 items-center">
                            <LuUtensilsCrossed className="h-8 w-8 text-foreground" />
                            <h3 className="text-3xl font-bold text-foreground">ResepKu</h3>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6 sm:mt-4 sm:grid-cols-3 sm:gap-6">
                        <div>
                            <FooterTitle title="Navigasi" />
                            <Link to={"/"}>
                                <FooterLinkGroup col>
                                    <FooterLink >Beranda</FooterLink>
                                </FooterLinkGroup>
                            </Link>
                        </div>
                        <div>
                            <FooterTitle title="Sumber" />
                            <FooterLinkGroup col>
                                <FooterLink>Data berasal dari TheMealDB</FooterLink>
                            </FooterLinkGroup>
                        </div>

                    </div>
                </div>
                <FooterDivider />
                <div className="w-full flex items-center justify-between">
                    <FooterCopyright href="#" by="ResepKu" year={2026} />
                    <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
                        <p className="text-sm font-medium text-gray-500">Project Kelompok 12</p>
                    </div>
                </div>
            </div>
        </Footer>
    );
}
