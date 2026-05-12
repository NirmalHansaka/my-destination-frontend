"use client";

import {
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Avatar,
    Button,
} from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

export default function Navbar() {
    
    
    return (
        <nav className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/70 backdrop-blur-lg">
            <header className="flex h-16 items-center justify-between px-6">

                {/* Left */}
                <p className="font-semibold text-gray-600 text-sm">My Destination</p>

                {/* Right */}
                <div className="flex items-center gap-2">

                    {/* Notifications */}
                    <Button isIconOnly variant="ghost" aria-label="Notifications">
                        <BellIcon className="w-5 h-5" />
                    </Button>

                    {/* Avatar Dropdown */}
                    {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
                    {/*@ts-expect-error*/}
                    <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                            <button className="cursor-pointer rounded-full outline-none">
                                <Avatar size="sm">
                                    <Avatar.Fallback>
                                        {getInitials("John Doe")}
                                    </Avatar.Fallback>
                                </Avatar>
                            </button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="User menu">
                            <DropdownItem key="profile">Profile</DropdownItem>
                            <DropdownItem key="settings">Settings</DropdownItem>
                            <DropdownItem
                                key="logout"
                                className="text-danger"
                            >
                                Log Out
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>

                </div>
            </header>
        </nav>
    );
}