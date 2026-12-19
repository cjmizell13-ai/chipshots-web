"use client";

import Link from "next/link";
import { business, reservationsLive } from "@/lib/site";
import { trackReserveClick } from "@/lib/analytics";
import { useBooking } from "@/components/BookingProvider";

const item =
  "flex min-h-12 flex-1 items-center justify-center px-2 text-center text-[0.7rem] font-medium uppercase leading-tight tracking-[0.12em] transition-colors";

/**
 * Phone-only quick actions, fixed to the bottom of the screen: reserve a
 * table, see the menu, book a bay. Sits under the mobile menu (z-50) and the
 * modals. The spacer keeps the bar from covering the end of the footer.
 */
export default function MobileActionBar() {
  const { open } = useBooking();

  return (
    <>
      <div
        aria-hidden
        className="h-12 bg-green-deep pb-[env(safe-area-inset-bottom)] box-content md:hidden"
      />
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/15 bg-green-deep pb-[env(safe-area-inset-bottom)] text-cream md:hidden"
      >
        <div className="flex items-stretch divide-x divide-cream/15">
          {reservationsLive && (
            <a
              href={business.reservations}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackReserveClick("mobile_bar")}
              className={`${item} bg-gold text-green-deep`}
            >
              Reserve a Table
            </a>
          )}
          <Link href="/food-drink" className={`${item} hover:bg-cream/10`}>
            Menu
          </Link>
          <button type="button" onClick={open} className={`${item} hover:bg-cream/10`}>
            Book a Bay
          </button>
        </div>
      </nav>
    </>
  );
}
