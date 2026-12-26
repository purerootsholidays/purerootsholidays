import { InquiryButton } from "./InquiryButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-mist">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks variant="desktop" />
        </nav>
        <InquiryButton className="btn btn-primary hidden lg:inline-flex" />
        <MobileMenu />
      </div>
    </header>
  );
}
