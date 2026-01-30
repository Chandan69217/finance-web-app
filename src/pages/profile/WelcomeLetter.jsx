import React from "react";
import styles from "./WelcomeLetter.module.css";

const WelcomeLetter = () => {
    return (
        <div className="sb2-2">

            <div className={styles.letterCard }>
                {/* Header */}
                <div className={styles.companyHeader}>
                    <h1>NEURALPOOL FINANCE INFRASTRUCTURE PVT. LTD.</h1>
                    <p>
                        1st Floor, Madhu Heritage, Tribhuvan Mor, Vijay Singh Yadav Path,
                        Patna - 801503
                    </p>
                    <p>
                        Website: www.neuralpool.in | Email: info@tipl.one
                    </p>
                </div>

                {/* Body */}
                <div className={styles.letterBody}>
                    <h2 className={styles.congrats}>Congrats!</h2>

                    <p className={styles.userInfo}>
                        <strong>Chandan Test</strong><br />
                        Aurangabad, Bihar<br />
                        Mobile No: 8969893457
                    </p>

                    <p className={styles.message}>
                        On joining hands with <strong>NEURALPOOL FINANCE INFRASTRUCTURE PVT. LTD.</strong>,
                        you have taken a wise decision towards development and fulfillment
                        of your life's prosperity and dreams.
                    </p>

                    <h3 className={styles.sectionTitle}>Membership Details</h3>
                    <hr />

                    <div className={styles.detailsGrid}>
                        <Detail label="Member ID" value="NERUPL100012" />
                        <Detail label="Sponsor ID" value="NERUPL100008" />
                        <Detail label="Sponsor Name" value="GUDIYA KUMARI" />
                        <Detail label="Position" value="Left" />
                        <Detail label="Status" value="Active" />
                        <Detail label="Date of Joining" value="14 January 2026" />
                    </div>

                    <p className={styles.note}>
                        <strong>Note:</strong> Being our member, you accept all terms and
                        conditions of membership and will abide by the same as a member.
                        Your efforts will lead you to success. We wish you a great future
                        ahead.
                    </p>
                </div>

                {/* Footer Buttons */}
                <div className={styles.actionButtons}>
                    <button className={`${styles.btn} ${styles.primary}`}>
                        🖨 Print Letter
                    </button>
                    {/* <button className={`${styles.btn} ${styles.secondary}`}>
                        📄 Share as PDF
                    </button> */}
                </div>
            </div>
     
        </div>
    );
};

const Detail = ({ label, value }) => (
    <div className={styles.detailRow}>
        <span className={styles.label}>{label}:</span>
        <span className={styles.value}>{value}</span>
    </div>
);

export default WelcomeLetter;