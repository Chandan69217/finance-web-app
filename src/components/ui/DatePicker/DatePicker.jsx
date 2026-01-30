import styles from "./DatePicker.module.css";

const DatePicker = ({
    label,
    name,
    value,
    onChange,
    required = false,
}) => {
    return (
        <div className={styles.field}>
            {label && (
                <label className={styles.label}>
                    {label}
                    {required && <span className={styles.required}>*</span>}
                </label>
            )}

            <input
                type="date"
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className={styles.input}
            />
        </div>
    );
};

export default DatePicker;
