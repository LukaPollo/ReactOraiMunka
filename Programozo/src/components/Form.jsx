import React, { useState } from 'react';

function Form() {

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        gender: '',
        skill: ['cpp'],
        fruit: 'banana',
        comment: ''
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            if (checked) {
                setFormData({
                    ...formData,
                    skill: [...formData.skill, value]
                });
            } else {
                setFormData({
                    ...formData,
                    skill: formData.skill.filter((item) => item !== value)
                });
            }
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    const handleReset = () => {
        setFormData({
            username: '',
            password: '',
            gender: '',
            skill: ['cpp'],
            fruit: 'banana',
            comment: ''
        });
    };

    return (
        <div className="form-container">
            <form action="#" method="post" onSubmit={handleSubmit} onReset={handleReset}>

                {/* 1. Login szekció */}
                <fieldset>
                    <legend>Login</legend>
                    <label className="label-block" htmlFor="username">Username*</label>
                    <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} />

                    <label className="label-block" htmlFor="password">Password*</label>
                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} />
                </fieldset>

                {/* 2. Gender szekció */}
                <fieldset>
                    <legend>Gender*</legend>
                    <div className="inline-group">
                        <label><input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Male</label>
                        <label><input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Female</label>
                    </div>
                </fieldset>

                {/* 3. Programming Skill szekció */}
                <fieldset>
                    <legend>Programming Skill</legend>
                    <div className="inline-group">
                        <label><input type="checkbox" name="skill" value="java" checked={formData.skill.includes('java')} onChange={handleChange} /> Java</label>
                        {/* A C++ alapból be van jelölve a képen */}
                        <label><input type="checkbox" name="skill" value="cpp" checked={formData.skill.includes('cpp')} onChange={handleChange} /> C++</label>
                        <label><input type="checkbox" name="skill" value="csharp" checked={formData.skill.includes('csharp')} onChange={handleChange} /> C#</label>
                    </div>
                </fieldset>

                {/* 4. Fruit szekció */}
                <fieldset>
                    <legend>Fruit</legend>
                    <label htmlFor="fruit">Choose a fruit: </label>
                    <select id="fruit" name="fruit" value={formData.fruit} onChange={handleChange}>
                        {/* A Banana van kiválasztva alapértelmezettként */}
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                        <option value="orange">Orange</option>
                    </select>
                </fieldset>

                {/* 5. Szöveges megjegyzés (Textarea) */}
                <textarea name="comment" placeholder="Enter your comment here" value={formData.comment} onChange={handleChange}></textarea>

                {/* 6. Gombok */}
                <div className="button-group">
                    <input type="submit" value="SEND" />
                    <input type="reset" value="RESET" />
                </div>

            </form>
        </div>
    );
}

export default Form;
