import React from "react";
import styles from "./IdentityCard.module.css";

const IdentityCard = () => {
    const handlePrint = () => {
        window.print();
    };

    return (

        <div className="sb2-2">

        <div className={styles.wrapper}>
            {/* ID Card */}
            <div className={styles.card} id="print-card">
                <h2 className={styles.title}>IDENTITY CARD</h2>

                <div className={styles.topSection}>
                    <div className={styles.avatar}>
                        <span>👤</span>
                    </div>

                    <div className={styles.basicInfo}>
                        <p><strong>Name:</strong> Chandan Test</p>
                        <p><strong>Member ID:</strong> NERUPL100012</p>
                        <p><strong>Mobile:</strong> 8969893457</p>
                    </div>
                </div>

                <hr className={styles.divider} />

                <div className={styles.details}>
                    <p><strong>Gender:</strong> Male</p>
                    <p><strong>State:</strong> Bihar</p>
                    <p><strong>District:</strong> Aurangabad</p>
                </div>

                <div className={styles.contact}>
                    <p><strong>Email:</strong> chandansharma69217@gmail.com</p>
                    <p><strong>Website:</strong> www.neuralpool.in</p>
                </div>

                <div className={styles.address}>
                    1st Floor, Madhu Heritage, Tribhuvan Mor, Vijay Singh Yadav Path,
                    Patna - 801503
                </div>
            </div>

            {/* Print Button */}
            <button className={styles.printBtn} onClick={handlePrint}>
                🖨 Print ID Card
            </button>
        </div>
        </div>
    );
};

export default IdentityCard;