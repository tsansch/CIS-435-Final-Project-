import { useState } from "react";
import { supabase } from "../supabaseClient";
import Header from "../components/Header.jsx";

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function Signup({ onNavigate }) {

    // Store the registration form values
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    // Store the success and error messages
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    // Store the visibility state of the password fields
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Handle form submission
    async function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        
        setSuccessMessage("");
        setErrorMessage("");

        // Check whether passwords match
        if (password !== confirmPassword) {
            document.getElementById("confirmPassword").setCustomValidity(
                "Passwords do not match."
            );
        } else {
            document.getElementById("confirmPassword").setCustomValidity("");
        }

        // Check form validity
        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            return;
        }
        form.classList.add("was-validated");

        // Start signup process
        setLoading(true);

        const [result] = await Promise.all([
            supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        username: username
                    }
                }
            }),
            delay(2000)
        ]);

        const { data, error } = result;

        if (error) {
            setErrorMessage(error.message);
        } else {
            setSuccessMessage("Registration successful! Redirecting to login...");

            // Give the user time to see the success message
            await delay(2000);

            // Redirect to login page
            window.history.pushState({}, "", "/login");
            window.dispatchEvent(new PopStateEvent("popstate"));
        }
        setLoading(false);
    }

    return (
        <>
            <Header
                user={null}
                onNavigate={onNavigate}
                onLogout={() => {}}
            />
            <div className="container-fluid min-vh-100 bg-light py-5">
                <div className="container">

                    <h1 className="text-center mb-3" style={{ color: "#0d6efd" }}>
                        Create an Account
                    </h1>

                    <p className="text-center text-muted mb-5">
                        Join our community and start sharing your thoughts.
                    </p>

                    <form className="needs-validation" onSubmit={handleSubmit} noValidate>
                        <div className="row g-5 mb-3"> 
                        {/* Username */}
                            <div className="col-md">
                                <div className="mb-4">
                                    <label htmlFor="username" className="form-label">
                                        Username <span style={{ color: "red" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control form-control-lg"
                                        id="username"
                                        placeholder="Enter your username"
                                        value={username}
                                        onChange={(event) => setUsername(event.target.value)}
                                        required
                                    />
                                    <div className="invalid-feedback">
                                        Please choose a username.
                                    </div>
                                </div>
                            </div>
                            {/* Email */}
                            <div className="col-md">  
                                <div className="mb-4">
                                    <label htmlFor="email" className="form-label">
                                        Email <span style={{ color: "red" }}>*</span>
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control form-control-lg"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        required
                                    />
                                    <div className="invalid-feedback">
                                        Please enter a valid email address.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row g-5 mb-3">
                        {/* Password */}
                        <div className="col-md">
                            <div className="mb-4">
                                <label htmlFor="password" className="form-label">
                                    Password <span style={{ color: "red" }}>*</span>
                                </label>

                                <div className="input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control form-control-lg"
                                        id="password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        minLength={8}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        style={{ borderColor: "#dee2e6" }}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>
                                </div>

                                <div id="passwordHelpBlock" className="form-text">
                                    Must be at least 8 characters long.
                                </div>

                                <div className="invalid-feedback">
                                    Password must be at least 8 characters long.
                                </div>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="col-md">
                            <div className="mb-4">
                                <label htmlFor="confirmPassword" className="form-label">
                                    Confirm Password <span style={{ color: "red" }}>*</span>
                                </label>

                                <div className="input-group">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="form-control form-control-lg"
                                        id="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(event) => setConfirmPassword(event.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        style={{ borderColor: "#dee2e6" }}
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>
                                </div>

                                <div className="invalid-feedback">
                                    Please enter the same password.
                                </div>
                            </div>
                        </div>
                    </div>

                        <div className="row mb-5">
                            <div className="col-12 text-start">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        value=""
                                        id="term"
                                        required
                                        style={{
                                            width: "20px",
                                            height: "20px",
                                            border: "2px solid #6b6375",
                                            cursor: "pointer"
                                        }}
                                    />
                                    <label className="form-check-label ms-2" htmlFor="term">
                                        Agree to terms and conditions <span style={{ color: "red" }}>*</span>
                                    </label>
                                    <div className="invalid-feedback">
                                        Please agree to the terms and conditions to complete the signup.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg w-100" disabled={loading}>
                            {loading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        role="status"
                                        aria-hidden="true"
                                    ></span>
                                    Creating account...
                                </>
                            ) : (
                                "Sign Up"
                            )}
                        </button>
                        {/* Toast Notification */}
                        {(successMessage || errorMessage) && (
                            <div className="toast-container position-fixed top-0 end-0 p-3">
                                <div
                                    className={`toast show text-bg-${errorMessage ? "danger" : "success"} border-0`}
                                    role="alert"
                                    aria-live="assertive"
                                    aria-atomic="true"
                                >
                                    <div className="d-flex">
                                        <div className="toast-body">
                                            {errorMessage || successMessage}
                                        </div>

                                        <button
                                            type="button"
                                            className="btn-close btn-close-white me-2 m-auto"
                                            aria-label="Close"
                                            onClick={() => {
                                                setSuccessMessage("");
                                                setErrorMessage("");
                                            }}
                                        ></button>
                                    </div>
                                </div>
                            </div>
                        )}            
                    </form>
                </div>
            </div>
        </>
    );
}

export default Signup;
