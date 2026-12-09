import { useState } from 'react'

export default function Update() {

    const [formData, setFormData] = useState({
        firstname: 'Bruce',
        lastname: 'Phillips',
        sport: 'basketball',
        gender: 'notsure',
        state: 'kansas',
        age: true,
        ford: true,
        chrysler: false,
        toyota: false,
        nissan: true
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

    return (
        <div>
            <h1>Update Information</h1>
            <p>Use the form below to edit your information.</p>

            <form className="form-container" onSubmit={handleSubmit}>

                <div className="label">First name:</div>
                <div>
                    <input
                        type="text"
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                    />
                </div>

                <div className="label">Last name:</div>
                <div>
                    <input
                        type="text"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                    />
                </div>

                <div className="label">Favorite sport:</div>
                <div>
                    <select
                        name="sport"
                        value={formData.sport}
                        onChange={handleChange}
                    >
                        <option value="basketball">basketball</option>
                        <option value="football">football</option>
                        <option value="soccer">soccer</option>
                        <option value="tennis">tennis</option>
                    </select>
                </div>

                <div className="label">Gender:</div>
                <div className="options-group">
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="male"
                            checked={formData.gender === 'male'}
                            onChange={handleChange}
                        /> male
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="female"
                            checked={formData.gender === 'female'}
                            onChange={handleChange}
                        /> female
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="notsure"
                            checked={formData.gender === 'notsure'}
                            onChange={handleChange}
                        /> not sure
                    </label>
                </div>

                <div className="label">State resident:</div>
                <div>
                    <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                    >
                        <option value="kansas">Kansas</option>
                        <option value="texas">Texas</option>
                        <option value="california">California</option>
                        <option value="newyork">New York</option>
                    </select>
                </div>

                <div></div>
                <div className="options-group">
                    <label>
                        <input
                            type="checkbox"
                            name="age"
                            checked={formData.age}
                            onChange={handleChange}
                        /> 21 or older
                    </label>
                </div>

                <div className="label">Car models owned:</div>
                <div className="options-group">

                    <label>
                        <input
                            type="checkbox"
                            name="ford"
                            checked={formData.ford}
                            onChange={handleChange}
                        /> Ford
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="chrysler"
                            checked={formData.chrysler}
                            onChange={handleChange}
                        /> Chrysler
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="toyota"
                            checked={formData.toyota}
                            onChange={handleChange}
                        /> Toyota
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="nissan"
                            checked={formData.nissan}
                            onChange={handleChange}
                        /> Nissan
                    </label>

                </div>

                <div className="button-row">
                    <button type="submit">Save Changes</button>
                </div>

            </form>
        </div>
    )
}
