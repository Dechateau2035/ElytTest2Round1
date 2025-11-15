import React from "react";

function DoneButton({ children = "Done", className = "", ...props }) {
    return (
        <button
            {...props}
            className={
                "w-full h-12 rounded-button bg-buttonYellow text-[#4a3c09] " +
                "text-sm font-medium tracking-wide shadow-soft " +
                "transition-colors transition-shadow duration-150 " +
                "hover:bg-buttonYellowHover " + // variante hover
                "active:bg-buttonYellowActive active:shadow-none " + // variante active
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-buttonYellow/60 " +
                "disabled:opacity-60 disabled:cursor-not-allowed " +
                className
            }
        >
            {children}
        </button>
    );
}

export default DoneButton;