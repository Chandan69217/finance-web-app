import React, { useState } from "react";
import styles from "./UsersList.module.css";
import SearchInput from "../../components/ui/search_input/SearchInput";


const usersData = [
    {
        id: 1,
        name: "Marsha Hogan",
        phone: "+01 3214 6522",
        email: "marsha@dummy.com",
        gender: "Female",
        sponsor_id: "SPN1001",
        sponsor_name: "John Smith",
        member_id: "MBR0001",
        status: "Active",
    },
    {
        id: 2,
        name: "John Smith",
        phone: "+01 7845 9632",
        email: "john@dummy.com",
        gender: "Male",
        sponsor_id: "SPN1000",
        sponsor_name: "Admin Root",
        member_id: "MBR0002",
        status: "Active",
    },
    {
        id: 3,
        name: "Amit Kumar",
        phone: "+91 89698 93457",
        email: "amit@dummy.com",
        gender: "Male",
        sponsor_id: "SPN1002",
        sponsor_name: "Marsha Hogan",
        member_id: "MBR0003",
        status: "Inactive",
    },
    {
        id: 4,
        name: "Neha Sharma",
        phone: "+91 98765 43210",
        email: "neha@dummy.com",
        gender: "Female",
        sponsor_id: "SPN1001",
        sponsor_name: "John Smith",
        member_id: "MBR0004",
        status: "Active",
    },
];



import { FaEye, FaEdit } from "react-icons/fa";


const UsersList = () => {
    const [search, setSearch] = useState("");

    const filteredUsers = usersData.filter((user) =>
        `${user.name} ${user.email} ${user.phone} ${user.gender} ${user.sponsor_name}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleView = (user) => {
        console.log("View user:", user);
        // navigate(`/dashboard/users/${user.id}`)
    };

    const handleEdit = (user) => {
        console.log("Edit user:", user);
        // navigate(`/dashboard/users/edit/${user.id}`)
    };

    return (
        <div className="sb2-2">
            {/* Header */}
            <div className={styles.header}>
                <h3 className={styles.title}>All Users</h3>

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Search by name, email, phone, sponsor"
                />
            </div>

            {/* Table */}
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Gender</th>
                            <th>Sponsor ID</th>
                            <th>Sponsor Name</th>
                            <th>Status</th>
                            <th className={styles.actionsCol}>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan="8" className={styles.noData}>
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <strong>{user.name}</strong>
                                        <br />
                                        <small className={styles.memberId}>
                                            {user.member_id}
                                        </small>
                                    </td>

                                    <td>{user.phone}</td>
                                    <td>{user.email}</td>
                                    <td>{user.gender}</td>
                                    <td>{user.sponsor_id}</td>
                                    <td>{user.sponsor_name}</td>

                                    <td>
                                        <span
                                            className={`${styles.status} ${user.status === "Active"
                                                    ? styles.active
                                                    : styles.inactive
                                                }`}
                                        >
                                            {user.status}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td className={styles.actions}>
                                        <button
                                            className={`${styles.iconBtn} ${styles.view}`}
                                            onClick={() => handleView(user)}
                                            title="View"
                                        >
                                            <FaEye />
                                        </button>

                                        <button
                                            className={`${styles.iconBtn} ${styles.edit}`}
                                            onClick={() => handleEdit(user)}
                                            title="Edit"
                                        >
                                            <FaEdit />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersList;



// const UsersList = () => {
//     const [search, setSearch] = useState("");

//     const filteredUsers = usersData.filter((user) =>
//         `${user.name} ${user.email} ${user.phone} ${user.country}`
//             .toLowerCase()
//             .includes(search.toLowerCase())
//     );

//     return (
//         <div className="sb2-2">
//             <div className={styles.header}>
//                 <h3 className={styles.title}>All Users</h3>

//                 <SearchInput
//                     value={search}
//                     onChange={setSearch}
//                     placeholder="Search by name, email, phone or country"
//                 />
//             </div>

//             <div className={styles.tableWrapper}>
//                 <table className={styles.table}>
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Phone</th>
//                             <th>Email</th>
//                             <th>Gender</th>
//                             <th>Sponsor ID</th>
//                             <th>Sponsor Name</th>
//                             <th>Status</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {filteredUsers.length === 0 ? (
//                             <tr>
//                                 <td colSpan="8" className={styles.noData}>
//                                     No users found
//                                 </td>
//                             </tr>
//                         ) : (
//                             filteredUsers.map((user) => (
//                                 <tr key={user.id}>
//                                     <td>
//                                         <strong>{user.name}</strong>
//                                         <br />
//                                         <small>{user.location}</small>
//                                     </td>
//                                     <td>{user.phone}</td>
//                                     <td>{user.email}</td>
//                                     <td>{user.country}</td>
//                                     <td><span className={styles.blue}>{user.listings}</span></td>
//                                     <td><span className={styles.red}>{user.enquiry}</span></td>
//                                     <td><span className={styles.green}>{user.bookings}</span></td>
//                                     <td><span className={styles.cyan}>{user.reviews}</span></td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default UsersList;

// const UsersList = () => {
//     const [search, setSearch] = useState("");

//     const filteredUsers = usersData.filter((user) =>
//         `${user.name} ${user.email} ${user.phone} ${user.country}`
//             .toLowerCase()
//             .includes(search.toLowerCase())
//     );

//     return (
//         <div className="sb2-2">
//             <h2 className={styles.title}>All Users</h2>

//             {/* Search */}
//             <input
//                 type="text"
//                 placeholder="Search by name, email, phone or country..."
//                 className={styles.search}
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//             />

//             {/* Table */}
//             <div className={styles.tableWrapper}>
//                 <table className={styles.table}>
//                     <thead>
//                         <tr>
//                             <th>User</th>
//                             <th>Phone</th>
//                             <th>Email</th>
//                             <th>Country</th>
//                             <th>Listings</th>
//                             <th>Enquiry</th>
//                             <th>Bookings</th>
//                             <th>Reviews</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {filteredUsers.length === 0 ? (
//                             <tr>
//                                 <td colSpan="8" className={styles.noData}>
//                                     No users found
//                                 </td>
//                             </tr>
//                         ) : (
//                             filteredUsers.map((user) => (
//                                 <tr key={user.id}>
//                                     <td>
//                                         <strong>{user.name}</strong>
//                                         <br />
//                                         <small>{user.location}</small>
//                                     </td>
//                                     <td>{user.phone}</td>
//                                     <td>{user.email}</td>
//                                     <td>{user.country}</td>
//                                     <td><span className={styles.blue}>{user.listings}</span></td>
//                                     <td><span className={styles.red}>{user.enquiry}</span></td>
//                                     <td><span className={styles.green}>{user.bookings}</span></td>
//                                     <td><span className={styles.cyan}>{user.reviews}</span></td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default UsersList;




