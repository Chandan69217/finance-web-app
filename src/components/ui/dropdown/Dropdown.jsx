import styles from "./Dropdown.module.css";

const Dropdown = ({
    label,
    name,
    value,
    onChange,
    options = [],
    required = false,
}) => {
    return (
        <div className={styles.field}>
            {label && (
                <label className={styles.label}>
                    {label}
                    {required && <span className={styles.required}> *</span>}
                </label>
            )}

            <select
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className={styles.select}
            >
                <option value="">Select {label}</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Dropdown;
