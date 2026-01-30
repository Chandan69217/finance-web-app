import React, { useState } from "react";
import styles from "./ChangePassword.module.css";
import TextField from "../ui/text_filed/TextField"
import Button from "../ui/button/Button"

const ChangePassword = () => {
    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.newPassword !== form.confirmPassword) {
            setError("New password and confirm password do not match");
            return;
        }

        setError("");
        alert("Password changed successfully!");
    };

    return (
        <div className="sb2-2">

        <div className={styles.wrapper}>
            <form className={styles.card} onSubmit={handleSubmit}>
                <h2 className={styles.title}>Change Password</h2>

                <TextField
                    label="Current Password"
                    type="password"
                    name="currentPassword"
                    value={form.currentPassword}
                    onChange={handleChange}
                    required
                />

                <TextField
                    label="New Password"
                    type="password"
                    name="newPassword"
                    value={form.newPassword}
                    onChange={handleChange}
                    required
                />

                <TextField
                    label="Confirm New Password"
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                />

                {error && <p className={styles.error}>{error}</p>}

                <Button
                    type="submit"
                    text="Update Password"
                    variant="primary"
                />
            </form>
        </div>
        </div>
    );
};

export default ChangePassword;