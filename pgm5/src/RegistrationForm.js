import React from 'react';

class RegistrationForm extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            name: "",
            email: "",
            password: "",
            errors: {}
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    validate() {
        const errors = {};

        if (!this.state.name) {
            errors.name = "Name is required";
        } else if (this.state.name.length < 3) {
            errors.name = "Name must contain at least 3 characters";
        }

        if (!this.state.email) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.email)) {
            errors.email = "Enter a valid email address";
        }

        if (!this.state.password) {
            errors.password = "Password is required";
        } else if (this.state.password.length < 8) {
            errors.password = "Password must contain at least 8 characters";
        }

        this.setState({ errors });

        return Object.keys(errors).length === 0;
    }

    handleChange(e) {
        this.setState({
            [e.target.name]: e.target.value
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        if (this.validate()) {
            alert("Registration completed successfully!");

            this.setState({
                name: "",
                email: "",
                password: "",
                errors: {}
            });
        }
    }

    render() {
        const { name, email, password, errors } = this.state;

        return (
            <div className="container">

                <h1>Registration Form for User Input:</h1>

                <form onSubmit={this.handleSubmit}>

                    <input
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={this.handleChange}
                    />

                    <span className="error">{errors.name}</span>

                    <input
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={this.handleChange}
                    />

                    <span className="error">{errors.email}</span>

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={this.handleChange}
                    />

                    <span className="error">{errors.password}</span>

                    <button type="submit">Register</button>

                </form>

            </div>
        );
    }
}

export default RegistrationForm;