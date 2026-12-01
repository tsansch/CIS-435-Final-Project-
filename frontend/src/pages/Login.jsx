import { useState } from "react";
import { supabase } from "../supabaseClient";

function Login({ onLogin }) {

    // Store the login form values
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Submission state
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Store the visibility state of the password fields
    const [showPassword, setShowPassword] = useState(false);
    
    // Handle form submission
    async function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;

        // Check form validity
        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            return;
        }
        form.classList.add("was-validated");

        setErrorMessage("");
        setSubmitting(true);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        setSubmitting(false);

        if (error) {
            console.error("Login error:", error.message);
            setErrorMessage(error.message);
            return;
        }

        onLogin();
    }

    return (
    <div className="container-fluid min-vh-100 bg-light py-5">
        <div className="container" style={{ maxWidth: "500px" }}>

            <h1 className="text-center mb-3" style={{ color: "#0d6efd" }}>
                Log In
            </h1>

            <p className="text-center text-muted mb-5">
                Welcome back! Log in to join the conversation.
            </p>

            <form className="needs-validation" onSubmit={handleSubmit} noValidate>
                {/* Email */}
                <div className="mb-4">
                    <label htmlFor="email" className="form-label">
                        Email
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

                {/* Password */}
                <div className="mb-4">
                    <label htmlFor="password" className="form-label">
                        Password
                    </label>

                    <div className="input-group">
                        <input
                            type={showPassword ? "text" : "password"}
                            className="form-control form-control-lg"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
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

                    <div className="invalid-feedback">
                        Please enter your password.
                    </div>
                </div>

                {errorMessage && (
                    <div className="alert alert-danger" role="alert">
                        {errorMessage}
                    </div>
                )}

                <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                    disabled={submitting}
                >
                    {submitting ? "Logging in..." : "Log In"}
                </button>

            </form>
        </div>
    </div>
    );
}

export default Login;
