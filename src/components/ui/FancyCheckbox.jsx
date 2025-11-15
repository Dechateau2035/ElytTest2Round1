import React from "react";

function FancyCheckbox({ checked, onChange, disabled, ariaLabel }) {
    return (
        <label className="inline-flex items-center justify-center group">
            {/* input réel, invisible mais accessible */}
            <input
                type="checkbox"
                className="peer sr-only"
                checked={checked}
                disabled={disabled}
                aria-label={ariaLabel}
                onChange={(e) => onChange(e.target.checked)}
            />

            {/* carré 25x25 */}
            <span
                className={
                    "flex items-center justify-center " +
                    "w-[25px] h-[25px] " +              // 25x25px
                    "rounded-[6px] border border-borderSoft bg-white " +
                    "shadow-soft transition-colors transition-shadow duration-150 " +
                    // UNCHECKED hover / pressed (variant2 / 3)
                    "group-hover:bg-[#f7f7fb] " +
                    "group-active:bg-[#ececf4] group-active:shadow-none " +
                    // CHECKED states (variant5/6/7/8/9)
                    "peer-checked:bg-checkboxBlue peer-checked:border-checkboxBlue " +
                    "peer-checked:group-active:bg-checkboxBlueHover " +
                    // disabled
                    "peer-disabled:opacity-40 peer-disabled:cursor-not-allowed"
                }
            >
                {/* icône de check */}
                <svg
                    viewBox="0 0 16 16"
                    className={
                        "h-[15px] w-[15px] stroke-[2.4] " +
                        "transition-opacity duration-150 " +
                        "text-checkboxBlue " +
                        // UNCHECKED : par défaut invisible
                        "opacity-0 " +
                        // UNCHECKED hover / active -> check visible (variant2/3)
                        "group-hover:opacity-100 group-active:opacity-100 " +
                        // CHECKED default (variant5/9) : visible en blanc
                        "peer-checked:text-white peer-checked:opacity-100 " +
                        // CHECKED hover / active (variant6/7) : check disparaît
                        "peer-checked:group-hover:opacity-0 " +
                        "peer-checked:group-active:opacity-0"
                    }
                >
                    <polyline
                        points="3.5 8.5 6.7 11.5 12.5 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
        </label>
    );
}

export default FancyCheckbox;