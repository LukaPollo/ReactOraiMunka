import { useState } from 'react'

export default function Login() {

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        city: '',
        server: '',
        role: '',
        mail: false,
        payroll: false,
        selfservice: false
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    const handleReset = () => {
        setFormData({
            username: '',
            password: '',
            city: '',
            server: '',
            role: '',
            mail: false,
            payroll: false,
            selfservice: false
        })
    }

    return (
        <div className="container">
            <h1>Novell Services Login</h1>

            <form action="#" method="post" onSubmit={handleSubmit}>

                {/* Username */}
                <div className="form-row">
                    <div className="label-col">Username:</div>
                    <div className="input-col">
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Password */}
                <div className="form-row">
                    <div className="label-col">Password:</div>
                    <div className="input-col">
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* City of Employment */}
                <div className="form-row">
                    <div className="label-col">City of<br />Employment:</div>
                    <div className="input-col">
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Web server */}
                <div className="form-row">
                    <div className="label-col" style={{ paddingTop: '5px' }}>Web server:</div>
                    <div className="input-col">
                        <select
                            name="server"
                            value={formData.server}
                            onChange={handleChange}
                        >
                            <option value="">-- Choose a server --</option>
                            <option value="server1">Server 1</option>
                            <option value="server2">Server 2</option>
                        </select>
                    </div>
                </div>

                <br />

                {/* Role (Radio buttons) */}
                <div className="form-row split-layout">
                    <div className="label-col">Please specify<br />your role:</div>
                    <div className="input-col radio-group">

                        <label>
                            <input
                                type="radio"
                                name="role"
                                value="admin"
                                checked={formData.role === 'admin'}
                                onChange={handleChange}
                            /> Admin
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="role"
                                value="engineer"
                                checked={formData.role === 'engineer'}
                                onChange={handleChange}
                            /> Engineer
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="role"
                                value="manager"
                                checked={formData.role === 'manager'}
                                onChange={handleChange}
                            /> Manager
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="role"
                                value="guest"
                                checked={formData.role === 'guest'}
                                onChange={handleChange}
                            /> Guest
                        </label>

                    </div>
                </div>

                <br />

                {/* Single Sign-on (Checkboxes) */}
                <div className="form-row split-layout">
                    <div className="label-col">Single Sign-on<br />to the following</div>
                    <div className="input-col checkbox-group">

                        <label>
                            <input
                                type="checkbox"
                                name="mail"
                                value="mail"
                                checked={formData.mail}
                                onChange={handleChange}
                            /> Mail
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                name="payroll"
                                value="payroll"
                                checked={formData.payroll}
                                onChange={handleChange}
                            /> Payroll
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                name="selfservice"
                                value="selfservice"
                                checked={formData.selfservice}
                                onChange={handleChange}
                            /> Self-service
                        </label>

                    </div>
                </div>

                {/* Buttons */}
                <div className="button-row">
                    <input type="submit" value="Login" />
                    <input
                        type="reset"
                        value="Reset"
                        onClick={handleReset}
                    />
                </div>

            </form>
        </div>
    )
}
