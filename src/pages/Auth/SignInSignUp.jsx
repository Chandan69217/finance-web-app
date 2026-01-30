import { useState } from "react";
import styles from "./SignInSignUp.module.css";
import { useNavigate } from "react-router-dom";
import { STORAGE_KEYS } from "../../constants/StorageKey";


function SignInSignUp() {

    const [isSignup, setIsSignup] = useState(false);

    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        'username':'',
        'password' : ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data:", formData);
        localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN,'true')
        navigate("/dashboard", { replace: true });
    }; 

    return (
        <div className={styles.body}>
            <div
                className={`${styles["auth-wrapper"]} ${isSignup ? styles.toggled : ""
                    }`}
            >
                <div className={styles["background-shape"]}></div>
                <div className={styles["secondary-shape"]}></div>

                {/* SIGN IN PANEL */}
                <div className={`${styles["credentials-panel"]} ${styles.signin}`}>
                    <h2 className={styles["slide-element"]}>Login</h2>

                    <form onSubmit={handleSubmit}>
                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <input type="text" required name="username" onChange = {(e)=>{
                                setFormData({ ...formData, username: e.target.value })
                            }}/>
                            <label>Username</label>
                            <i class="fa fa-user"></i>
                        </div>

                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <input type="password" required name = "password"
                            onChange={(e)=>{
                                setFormData({...formData,password:e.target.value})
                            }}
                            />
                            <label>Password</label>
                            <i className="fa fa-lock"></i>
                        </div>

                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <button className={styles["submit-button"]}>Login</button>
                        </div>

                        <div className={`${styles["switch-link"]} ${styles["slide-element"]}`}>
                            <p>
                                Don&apos;t have an account? <br />
                                <a href="#" onClick={() => setIsSignup(true)}>
                                    Sign Up
                                </a>
                            </p>
                        </div>
                    </form>
                </div>

                {/* SIGN IN WELCOME */}
                <div className={`${styles["welcome-section"]} ${styles.signin}`}>
                    <h2 className={styles["slide-element"]}>WELCOME BACK!</h2>
                </div>

                {/* SIGN UP PANEL */}
                <div className={`${styles["credentials-panel"]} ${styles.signup}`}>
                    <h2 className={styles["slide-element"]}>Register</h2>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <input type="text" required />
                            <label>Username</label>
                            <i className="fa-solid fa-user"></i>
                        </div>

                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <input type="email" required />
                            <label>Email</label>
                            <i className="fa-solid fa-envelope"></i>
                        </div>

                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <input type="password" required />
                            <label>Password</label>
                            <i className="fa-solid fa-lock"></i>
                        </div>

                        <div className={`${styles["field-wrapper"]} ${styles["slide-element"]}`}>
                            <button className={styles["submit-button"]}>Register</button>
                        </div>

                        <div className={`${styles["switch-link"]} ${styles["slide-element"]}`}>
                            <p>
                                Already have an account? <br />
                                <a href="#" onClick={() => setIsSignup(false)}>
                                    Sign In
                                </a>
                            </p>
                        </div>
                    </form>
                </div>

                {/* SIGN UP WELCOME */}
                <div className={`${styles["welcome-section"]} ${styles.signup}`}>
                    <h2 className={styles["slide-element"]}>WELCOME!</h2>
                </div>
            </div>
        </div>
    );
}

export default SignInSignUp;
