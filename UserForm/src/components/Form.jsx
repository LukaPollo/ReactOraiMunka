import './form.css';

export default function Form() {
  return (
    <form action="#" method="#">
    <h3>User personal information</h3>

    <label htmlFor="name">Enter your full name</label><br />
    <input type="text" id="name" name="name" defaultValue="Rahul Kumar" required />

    <label htmlFor="email">Enter your email</label><br />
    <input type="email" id="email" name="email" defaultValue="geeks@12345gmail.com" required />

    <label htmlFor="password">Enter your password</label><br />
    <input type="password" id="password" name="password" required />

    <label htmlFor="confirm">Confirm your password</label><br />
    <input type="password" id="confirm" name="confirm" required />

    <label>Enter your gender</label><br />
    <input type="radio" id="male" name="gender" value="male" defaultChecked />
    <label htmlFor="male">Male</label>
    <input type="radio" id="female" name="gender" value="female" />
    <label htmlFor="female">Female</label>
    <input type="radio" id="others" name="gender" value="others" />
    <label htmlFor="others">Others</label>
    <br /><br />

    <label htmlFor="dob">Enter your date of birth</label><br />
    <input type="date" id="dob" name="dob" defaultValue="2008-02-26" />

    <br></br><br></br><label htmlFor="address">Enter your Address:</label><br />
    <textarea id="address" name="address" defaultValue="Valami valami valami valami" />
    <br /><br />

    <button type="submit">submit</button>
    </form>
  );
}