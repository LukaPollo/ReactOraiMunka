import { useState } from 'react'

export default function Form() {
    const [formData, setFormData] = useState({
        roll_no: '',
        first_name: '',
        last_name: '',
        father_name: '',
        dob_day: '',
        dob_month: '',
        dob_year: '',
        country_code: '',
        mobile_no: '',
        email: '',
        password: '',
        gender: '',
        cse: false,
        it: false,
        ece: false,
        civil: false,
        mech: false,
        course: '',
        student_photo: '',
        city: '',
        address: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name || value]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <div className="form-container">
            <h1>Student Registration Form</h1>

            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="label-col">Roll no. :</div>
                    <div className="input-col">
                        <input type="text" name="roll_no" value={formData.roll_no} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Student name :</div>
                    <div className="input-col">
                        <input type="text" name="first_name" className="input-name" placeholder="First Name" value={formData.first_name} onChange={handleChange} />
                        <span className="separator">-</span>
                        <input type="text" name="last_name" className="input-name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Father's name :</div>
                    <div className="input-col">
                        <input type="text" name="father_name" value={formData.father_name} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Date of birth :</div>
                    <div className="input-col">
                        <input type="text" name="dob_day" className="input-small" placeholder="Day" value={formData.dob_day} onChange={handleChange} />
                        <span className="separator">-</span>
                        <input type="text" name="dob_month" className="input-medium" placeholder="Month" value={formData.dob_month} onChange={handleChange} />
                        <span className="separator">-</span>
                        <input type="text" name="dob_year" className="input-medium" placeholder="Year" value={formData.dob_year} onChange={handleChange} />
                        <span className="hint-text">(DD-MM-YYYY)</span>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Mobile no. :</div>
                    <div className="input-col">
                        <input type="text" name="country_code" className="input-small" style={{ textAlign: 'center' }} value={formData.country_code} onChange={handleChange} />
                        <span className="separator">-</span>
                        <input type="text" name="mobile_no" value={formData.mobile_no} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Email id :</div>
                    <div className="input-col">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Password :</div>
                    <div className="input-col">
                        <input type="password" name="password" value={formData.password} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Gender :</div>
                    <div className="input-col radio-group">
                        <label className="inline-label">
                            <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Male
                        </label>
                        <label className="inline-label">
                            <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Female
                        </label>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Department :</div>
                    <div className="input-col checkbox-group">
                        <label className="inline-label">
                            <input type="checkbox" name="cse" checked={formData.cse} onChange={handleChange} /> CSE
                        </label>
                        <label className="inline-label">
                            <input type="checkbox" name="it" checked={formData.it} onChange={handleChange} /> IT
                        </label>
                        <label className="inline-label">
                            <input type="checkbox" name="ece" checked={formData.ece} onChange={handleChange} /> ECE
                        </label>
                        <label className="inline-label">
                            <input type="checkbox" name="civil" checked={formData.civil} onChange={handleChange} /> Civil
                        </label>
                        <label className="inline-label">
                            <input type="checkbox" name="mech" checked={formData.mech} onChange={handleChange} /> Mech
                        </label>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Course :</div>
                    <div className="input-col">
                        <select name="course" value={formData.course} onChange={handleChange}>
                            <option value="">----------------------- Select Current Course's -----------------------</option>
                            <option value="btech">B.Tech</option>
                            <option value="mtech">M.Tech</option>
                            <option value="bsc">B.Sc</option>
                            <option value="msc">M.Sc</option>
                        </select>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Student photo :</div>
                    <div className="input-col">
                        <input type="file" name="student_photo" onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">City :</div>
                    <div className="input-col">
                        <input type="text" name="city" value={formData.city} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col" style={{ alignSelf: 'flex-start', paddingTop: '5px' }}>Address :</div>
                    <div className="input-col">
                        <textarea name="address" value={formData.address} onChange={handleChange} />
                    </div>
                </div>
                <div className="button-row">
                    <input type="submit" value="Register" />
                </div>

            </form>
        </div>
    )
}