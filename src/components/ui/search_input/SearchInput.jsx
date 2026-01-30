
import { useEffect, useState } from "react";
import styles from "./SearchInput.module.css";

const SearchInput = ({
    value,
    onChange,
    placeholder = "Search users...",
    delay = 300,
}) => {
    const [input, setInput] = useState(value);

    // Debounce logic
    useEffect(() => {
        const handler = setTimeout(() => {
            onChange(input);
        }, delay);

        return () => clearTimeout(handler);
    }, [input, delay, onChange]);

    // Sync external reset
    useEffect(() => {
        setInput(value);
    }, [value]);

    const clearSearch = () => {
        setInput("");
        onChange("");
    };

    return (
        <div className={styles.wrapper}>
            <span className={styles.icon}><i className={`fa fa-search ${styles.icon}`} /></span>

            <input
                type="text"
                value={input}
                placeholder={placeholder}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && clearSearch()}
                className={styles.input}
            />

            {input && (
                <button
                    className={styles.clearBtn}
                    onClick={clearSearch}
                    aria-label="Clear search"
                >
                    ✕
                </button>
            )}
        </div>
    );
};

export default SearchInput;