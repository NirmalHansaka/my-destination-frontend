// constants/navigation.ts  ← stays as .ts, no JSX needed
import {
    HomeIcon,
    MapPinIcon,
    StarIcon,
    BookmarkIcon,
    Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { NavItem } from "@/types/navigation";

export const NAV_ITEMS: NavItem[] = [
    { label: "Dashboard",    href: "/dashboard",              icon: HomeIcon },
    { label: "Destinations", href: "/dashboard/destinations", icon: MapPinIcon },
    { label: "Favorites",    href: "/dashboard/favorites",    icon: StarIcon },
    { label: "Saved",        href: "/dashboard/saved",        icon: BookmarkIcon },
    { label: "Settings",     href: "/dashboard/settings",     icon: Cog6ToothIcon },
];