import styles from "./TextField.module.css";

const TextField = ({
    label,
    type = "text",
    name,
    value,
    onChange,
    placeholder,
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

            <input
                className={`${styles.input} ${required && !value ? styles.inputRequired : ""
                    }`}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
            />
        </div>
    );
};

export default TextField;
