import './Student.css';

export default function Form() {
  return (
    <form>
      <h1>Student Registration Form</h1>

      <div className="row">
        <label className="main">Roll no. :</label>
        <input className="wide" />
      </div>

      <div className="row">
        <label className="main">Student name :</label>
        <input className="name" placeholder="First Name" />
        -
        <input className="name" placeholder="Last Name" />
      </div>

      <div className="row">
        <label className="main">Father's name :</label>
        <input className="wide" />
      </div>

      <div className="row">
        <label className="main">Date of birth :</label>
        <input className="small" placeholder="Day" />
        -
        <input className="medium" placeholder="Month" />
        -
        <input className="medium" placeholder="Year" />
        <em>(DD-MM-YYYY)</em>
      </div>

      <div className="row">
        <label className="main">Mobile no. :</label>
        <input className="small" defaultValue="+91" />
        -
        <input className="wide" />
      </div>

      <div className="row">
        <label className="main">Email id :</label>
        <input className="wide" type="email" />
      </div>

      <div className="row">
        <label className="main">Password :</label>
        <input className="wide" type="password" />
      </div>

      <div className="row">
        <label className="main">Gender :</label>
        <label><input type="radio" name="gender" /> Male</label>
        <label><input type="radio" name="gender" /> Female</label>
      </div>

      <div className="row">
        <label className="main">Department :</label>
        <label><input type="checkbox" /> CSE</label>
        <label><input type="checkbox" /> IT</label>
        <label><input type="checkbox" /> ECE</label>
        <label><input type="checkbox" /> Civil</label>
        <label><input type="checkbox" /> Mech</label>
      </div>

      <div className="row">
        <label className="main">Course :</label>
        <select className="wide">
          <option>----------------------- Select Current Course's -----------------------</option>
          <option>B.Tech</option>
          <option>M.Tech</option>
          <option>B.Sc</option>
          <option>M.sc</option>
        </select>
      </div>

      <div className="row">
        <label className="main">Student photo :</label>
        <input type="file" />
      </div>

      <div className="row">
        <label className="main">City :</label>
        <input className="wide" />
      </div>

      <div className="row">
        <label className="main">Address :</label>
        <textarea className="wide" />
      </div>

      <button>Register</button>
    </form>
  );
}