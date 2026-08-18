import React, { useState } from "react";

const HandleSubmit = () => {
  const [id, setId] = useState(1);
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [gender, setGender] = useState(null);

  const [result, setResult] = useState([]);
  const SubmitForm = (e) => {
    e.preventDefault();
    const user = {
      re_id: id,
      re_name: name,
      re_email: email,
      re_pw: password,
      re_gender: gender,
    };
    console.log(user);
    setResult([...result, user]);
  };
  console.log(result);
  return (
    <div>
      <div className="flex justify-center mt-4">
        <form onSubmit={SubmitForm} action="">
          <label htmlFor="">ID</label>
          <br />
          <input
            type="number"
            onChange={(e) => {
              setId(e.target.value);
            }}
            className="border border-blue-600 rounded-[5px] p-1"
            placeholder="Username"
          />
          <br />
          <label htmlFor="">Username</label>
          <br />
          <input
            type="text"
            onChange={(e) => {
              setName(e.target.value);
            }}
            className="border border-blue-600 rounded-[5px] p-1"
            placeholder="Username"
          />
          <br />
          <label htmlFor="">Email</label>
          <br />
          <input
            className="border border-blue-600 rounded-[5px] p-1"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="email"
            placeholder="Enter Eemail"
          />
          <br />
          <label htmlFor="">Password</label>
          <br />
          <input
            className="border border-blue-600 rounded-[5px] p-1"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder="Enter Passowrd"
            type="password"
          />
          <br />
          <label htmlFor="">Select Gender</label>
          <br />
          <select
            className=" w-[100px] border border-blue-600 rounded-[5px]"
            onChange={(e) => {
              setGender(e.target.value);
            }}
            name=""
            id=""
          >
            <option value="male"> Male</option>
            <option value="femal">Femal</option>
            <option value="other">Other</option>
          </select>
          <br />
          <button className="w-[100px] bg-green-700 rounded-[5px] text-white mt-1">
            Submit
          </button>
        </form>
      </div>
      <div className=" flex justify-center">
        <table className="w-[500px] text-center">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PASSWORD</th>
              <th>GENDER</th>
            </tr>
          </thead>
          <tbody>
            {result.map((row) => (
              <tr key={row.re_id}>
                <td>{row.re_id}</td>
                <td>{row.re_name}</td>
                <td>{row.re_email}</td>
                <td>{row.re_pw}</td>
                <td>{row.re_gender}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HandleSubmit;
