import { useEffect, useState } from "react";
import "./App.css";

// function App() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(`the data sent was: ${email}, ${password} `);
//     setEmail("");
//     setPassword("");
//   };

//   useEffect(() => {
//     console.log(email);
//   }, [email]);

//   useEffect(() => {
//     console.log(password);
//   }, [password]);

//   console.log("re-rendered");

//   return (
//     <div>
//       <h1>my form</h1>
//       <form onSubmit={handleSubmit}>
//         <p>
//           <label htmlFor="first">email is: </label>
//           <input
//             type="email"
//             id="first"
//             name="email"
//             value={email}
//             placeholder="example: user@gmail.com"
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </p>
//         <p>
//           <label htmlFor="second">password is: </label>
//           <input
//             type="password"
//             name="password"
//             value={password}
//             id="second"
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </p>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;

// function App() {
//   const [input, setInput] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (event) => {
//     setInput({
//       ...input,
//       [event.target.name]: event.target.value, //name=email or name= password => email: valor que se captura del campo email // password: valor que se captura del campo password
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const email = input.email;
//     const password = input.password;
//     console.log(`the data sent was: ${email}, ${password} `);
//     setInput({
//       ...input,
//       email: "",
//       password: "",
//     });
//   };

//   useEffect(() => {
//     console.log(input.email);
//   }, [input.email]);

//   useEffect(() => {
//     console.log(input.password);
//   }, [input.password]);

//   console.log("re-rendered");

//   return (
//     <div>
//       <h1>my form</h1>
//       <form onSubmit={handleSubmit}>
//         <p>
//           <label htmlFor="first">email is: </label>
//           <input
//             type="email"
//             id="first"
//             name="email"
//             value={input.email}
//             placeholder="example: user@gmail.com"
//             onChange={handleChange}
//           />
//         </p>
//         <p>
//           <label htmlFor="second">password is: </label>
//           <input
//             type="password"
//             name="password"
//             value={input.password}
//             id="second"
//             onChange={handleChange}
//           />
//         </p>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;

function App() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const inputs = [
    {
      id: 1,
      name: "email",
      type: "email",
      label: "email is: ",
      placeholder: "example: user@gmail.com",
      bond: "first",
    },
    {
      id: 2,
      name: "password",
      type: "password",
      label: "password is: ",
      placeholder: "please enter a password",
      bond: "second",
    },
  ];

  const handleChange = (event) => {
    setData({
      ...data,
      [event.target.name]: event.target.value, //name=email or name= password => email: valor que se captura del campo email // password: valor que se captura del campo password
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = data.email;
    const password = data.password;
    console.log(`the data sent was: ${email}, ${password} `);
    setData({
      ...data,
      email: "",
      password: "",
    });
  };

  useEffect(() => {
    console.log(data.email);
  }, [data.email]);

  useEffect(() => {
    console.log(data.password);
  }, [data.password]);

  console.log("re-rendered");

  return (
    <div>
      <h1>my form</h1>
      <form onSubmit={handleSubmit}>
        {inputs.map((input) => {
          const { id, label, bond, ...inputAtributes } = input;
          return (
            <p key={id}>
              <label htmlFor={bond}>{label}</label>
              <input
                id={bond}
                {...inputAtributes}
                onChange={handleChange}
                value={data[input.name]}
              />
            </p>
          );
        })}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
