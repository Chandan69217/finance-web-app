import styles from "./Button.module.css";

const Button = ({
    text,
    onClick,
    type = "button",
    disabled = false,
    variant = "primary",
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${styles.btn} ${styles[variant]}`}
        >
            {text}
        </button>
    );
};

export default Button;