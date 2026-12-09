import React, { useState } from 'react';

function User() {

    const [formData, setFormData] = useState({
        fullname: 'Rahul Kumar',
        email: 'geeks@12345gmail.com',
        password: '',
        confirm_password: '',
        gender: 'male',
        dob: '2009-06-10',
        address: 'Noida Sector 137'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div className="form-container">
            <form action="#" method="post" onSubmit={handleSubmit}>
                <fieldset>
                    <legend>User personal information</legend>

                    {/* Full name */}
                    <label htmlFor="fullname">Enter your full name</label>
                    <input type="text" id="fullname" name="fullname" value={formData.fullname} onChange={handleChange} />

                    {/* Email */}
                    <label htmlFor="email">Enter your email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />

                    {/* Password */}
                    <label htmlFor="password">Enter your password</label>
                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} />

                    {/* Confirm Password */}
                    <label htmlFor="confirm_password">Confirm your password</label>
                    <input type="password" id="confirm_password" name="confirm_password" value={formData.confirm_password} onChange={handleChange} />

                    {/* Gender */}
                    <label>Enter your gender</label>
                    <div className="radio-group">
                        {/* A Male van kiválasztva a képen */}
                        <label><input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Male</label>
                        <label><input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Female</label>
                        <label><input type="radio" name="gender" value="others" checked={formData.gender === 'others'} onChange={handleChange} /> Others</label>
                    </div>

                    {/* Date of Birth */}
                    <label htmlFor="dob">Enter your Date of Birth</label>
                    <input type="date" id="dob" name="dob" value={formData.dob} onChange={handleChange} />

                    {/* Address */}
                    <label htmlFor="address">Enter your Address:</label>
                    <textarea id="address" name="address" value={formData.address} onChange={handleChange}></textarea>

                    {/* Submit Button */}
                    <button type="submit" className="submit-btn">submit</button>
                </fieldset>
            </form>
        </div>
    );
}

export default User;
