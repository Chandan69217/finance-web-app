// import styles from "./profile.module.css";

// function Profile() {

//     return (
//         <div className="sb2-2" >

//             <div className={styles.profileContainer}>
//             <div className={styles.profileCard}>

//                 {/* Profile Header */}
//                 <div className={styles.profileHeader}>
//                     <img
//                         src="/images/user.png"
//                         alt="User"
//                         className={styles.profileAvatar}
//                     />
//                     <h2>Chandan Sharma</h2>
//                     <p className={styles.role}>Administrator</p>
//                 </div>

//                 {/* Profile Info */}
//                 <div className={styles.profileInfo}>
//                     <div className={styles.infoRow}>
//                         <i className="fa fa-envelope"></i>
//                         <span>chandan@gmail.com</span>
//                     </div>

//                     <div className={styles.infoRow}>
//                         <i className="fa fa-phone"></i>
//                         <span>+91 98765 43210</span>
//                     </div>

//                     <div className={styles.infoRow}>
//                         <i className="fa fa-map-marker"></i>
//                         <span>India</span>
//                     </div>

//                     <div className={styles.infoRow}>
//                         <i className="fa fa-user"></i>
//                         <span>
//                             Status: <b className={styles.active}>Active</b>
//                         </span>
//                     </div>
//                 </div>

//                 {/* Actions */}
//                 <div className={styles.profileActions}>
//                     <button className={`${styles.btn} ${styles.edit}`}>
//                         <i className="fa fa-pencil"></i> Edit Profile
//                     </button>

//                     <button className={`${styles.btn} ${styles.logout}`}>
//                         <i className="fa fa-sign-out"></i> Logout
//                     </button>
//                 </div>

//             </div>
//         </div>
//         </div>
//     );
// }

// export default Profile;


import styles from "./profile.module.css";

function ProfileDetails() {
    return (
        <div className="sb2-2">

            <div className="ad-hom-box ">

                {/* Header */}
                <div className={styles.header}>

                    <img src="\images\placeholder.jpg" alt="Profile" className={styles.avatar} />

                    <div className={styles.basicInfo}>
                        <h2>Chandan Sharma</h2>
                        <p>Email ID: Chandansharam69217@gmail.com</p>
                        <p>Member ID: <b>NP102345</b></p>
                        <p>Status: <b>Active</b></p>
                    </div>
                </div>

                {/* Body */}
                <div className={styles.body}>

                    {/* Personal Details */}
                    <div className={styles.sectionTitle}>Personal Details</div>
                    <div className={styles.grid}>
                        <div className={styles.item}>
                            <div className={styles.label}>Gender</div>
                            <div className={styles.value}>Male</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>Date of Birth</div>
                            <div className={styles.value}>12 Aug 1998</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>Marital Status</div>
                            <div className={styles.value}>Single</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>Mobile</div>
                            <div className={styles.value}>+91 98765 43210</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>PAN Number</div>
                            <div className={styles.value}>ABCDE1234F</div>
                        </div>
                    </div>

                    {/* Sponsor Details */}
                    <div className={styles.sectionTitle} style={{ marginTop: 30 }}>
                        Sponsor Details
                    </div>
                    <div className={styles.grid}>
                        <div className={styles.item}>
                            <div className={styles.label}>Sponsor ID</div>
                            <div className={styles.value}>SP889900</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>Sponsor Name</div>
                            <div className={styles.value}>Rahul Verma</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.label}>Position</div>
                            <div className={styles.value}>Right</div>
                        </div>
                    </div>

                    {/* Address */}
                    <div className={styles.sectionTitle} style={{ marginTop: 30 }}>
                        Address
                    </div>
                    <div className={styles.addressBox}>
                        <div className={styles.value}>
                            House No 12, MG Road, Near City Mall, Bengaluru, Karnataka - 560001
                        </div>
                    </div>

                </div>
            </div>
       
        </div>
    );
}

export default ProfileDetails;

