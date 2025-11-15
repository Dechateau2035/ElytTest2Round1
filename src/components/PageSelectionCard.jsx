import React, { useState } from "react";
import FancyCheckbox from "./ui/FancyCheckbox";
import DoneButton from "./ui/DoneButton";

const PAGES = ["Page 1", "Page 2", "Page 3", "Page 4"];

function PageSelectionCard() {
    const [pageStates, setPageStates] = useState(
        Array(PAGES.length).fill(false)
    );

    const allChecked = pageStates.every(Boolean);

    const handleAllChange = (value) => {
        setPageStates(Array(PAGES.length).fill(value));
    };

    const handlePageChange = (index, value) => {
        setPageStates((prev) => {
            const next = [...prev];
            next[index] = value;
            return next;
        });
    };

    return (
        <div className="w-[420px] rounded-card bg-cardBg shadow-card px-10 pt-8 pb-6">
            {/* All pages */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-base font-medium text-[#3b3b3b]">
                    All pages
                </span>
                <FancyCheckbox
                    checked={allChecked}
                    onChange={handleAllChange}
                    ariaLabel="Select all pages"
                />
            </div>

            <hr className="border-t border-borderSoft mb-4" />

            {/* Page 1–4 */}
            <div className="space-y-5 mb-4">
                {PAGES.map((label, index) => (
                    <div key={label} className="flex items-center justify-between">
                        <span className="text-base text-[#555555]">{label}</span>
                        <FancyCheckbox
                            checked={pageStates[index]}
                            onChange={(value) => handlePageChange(index, value)}
                            ariaLabel={label}
                        />
                    </div>
                ))}
            </div>

            <hr className="border-t border-borderSoft mt-2 mb-6" />

            <DoneButton />
        </div>
    );
}

export default PageSelectionCard;