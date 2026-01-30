import { useState } from "react";
import styles from "./AddUser.module.css";
import TextField from "../../components/ui/text_filed/TextField"
import DatePicker from "../../components/ui/DatePicker/DatePicker";
import Dropdown from "../../components/ui/dropdown/Dropdown";
import Button from "../../components/ui/button/Button";


const AddUser = () => {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        gender: "",
        marital_status: "",
        dob: "",
        sponsor_id: "",
        sponsor_name: "",
        member_id: "",
        status: "Active",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <div className="sb2-2">
            <div className={styles.card}>
                <h3 className={styles.title}>Add New User</h3>

                <form onSubmit={handleSubmit} className={styles.formGrid}>
                    <TextField
                        label="Full Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        label="Phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        label="Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <DatePicker
                        label="Date of Birth"
                        name="dob"
                        value={form.dob}
                        onChange={handleChange}
                        required
                    />

                    <Dropdown
                        label="Gender"
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        required
                        options={[
                            { label: "Male", value: "Male" },
                            { label: "Female", value: "Female" },
                            { label: "Other", value: "Other" },
                        ]}
                    />

                    <Dropdown
                        label="Marital Status"
                        name="marital_status"
                        value={form.marital_status}
                        onChange={handleChange}
                        options={[
                            { label: "Single", value: "Single" },
                            { label: "Married", value: "Married" },
                        ]}
                    />

                    <TextField
                        label="Sponsor ID"
                        name="sponsor_id"
                        value={form.sponsor_id}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Sponsor Name"
                        name="sponsor_name"
                        value={form.sponsor_name}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Member ID"
                        name="member_id"
                        value={form.member_id}
                        onChange={handleChange}
                        required
                    />

                    <Dropdown
                        label="Status"
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        options={[
                            { label: "Active", value: "Active" },
                            { label: "Inactive", value: "Inactive" },
                        ]}
                    />

                
                    <div className={styles.actions}>
                        <Button 
                        text={'Save User'}
                        type="submit"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddUser;
