// import axios from "axios";
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { loginFailure } from "../../redux/authSlice"; // Import Redux actions
// import { Navigate } from "react-router-dom";

// export default function SignUp() {
//   const [email, setEmail] = useState("");
//   const [firstName, setFirstName] = useState("");

//   const [password, setPassword] = useState("");

//   const [errorMessage, setErrorMessage] = useState("");

//   const dispatch = useDispatch();

//   const handleSignUp = async (e) => {
//     e.preventDefault();

//     const formData = new URLSearchParams();
//     formData.append("email", email);
//     formData.append("name", firstName);

//     formData.append("password", password);
//     // formData.append("password_confirmation", confirmPassword);

//     try {
//       await axios.post(
//         "https://africanbbg-backend-production.up.railway.app/api/user/register",
//         formData
//       );

//       alert("Signup successful!");
//     } catch (error) {
//       console.error("Error during signup:", error);
//       setErrorMessage("Signup failed. Please try again.");
//       dispatch(loginFailure(error.message)); // Store error in Redux state
//     }
//   };

//   return (
//     <div className="flex flex-col w-full min-h-screen loginContainer lg:flex-row">
//       <div className="flex items-center justify-center xl:mt-[15%] hidde xl:block lg:block lg:mt-36 xl:w-[70%] image lg:w-[70%] md:hidden">
//         <img
//           src="/assets/images/signUpSecons.png"
//           alt=""
//           className="object-cover w-[65%] 2xl:w-[50%] xl:w-[70%] mx-auto"
//         />
//       </div>

//       <div className="w-full px-3 xl:px-0 form lg:mt-12 md:mt-3 lg:w-1/2">
//         <div className="flex flex-col justify-center signup sm:h-auto lg:h-screen">
//           <div className="w-full max-w-md mx-auto border-gray-300 rounded-2xl">
//             <div className="text-center">
//               <a href="javascript:void(0)">
//                 <img
//                   src="/assets/images/Afrikanbbq.png"
//                   alt="logo"
//                   className="inline-block lg:w-32 xl:mt-56 lg:mt-10"
//                 />
//               </a>
//             </div>

//             <form onSubmit={handleSignUp}>
//               <div>
//                 <h1 className="font-Poppins mt-10 font-extrabold text-[24px] md:text-[30.1px]">
//                   SignUp
//                 </h1>

//                 {/* Error Message */}
//                 {errorMessage && (
//                   <div className="mt-2 text-sm text-center text-red-500">
//                     {errorMessage}
//                   </div>
//                 )}

//                 <div>
//                   <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
//                     Email Address
//                   </label>
//                   <input
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     name="email"
//                     type="text"
//                     className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
//                     placeholder="hello@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
//                     Name
//                   </label>
//                   <input
//                     value={firstName}
//                     onChange={(e) => setFirstName(e.target.value)}
//                     name="first-name"
//                     type="text"
//                     className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
//                   />
//                 </div>

//                 <div>
//                   <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
//                     Password
//                   </label>
//                   <input
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     name="password"
//                     type="password"
//                     className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
//                   />
//                 </div>

//                 <div className="mt-8">
//                   <button
//                     type="submit"
//                     className="font-Poppins font-[500] w-full py-3 text-sm md:text-[17.5px] leading-[22px] md:leading-[26.25px] tracking-wider rounded-md text-white bg-[#CD2128] focus:outline-none"
//                   >
//                     Sign Up
//                   </button>
//                 </div>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginFailure } from "../../redux/authSlice"; // Import Redux actions
import { useNavigate } from "react-router-dom"; // Import useNavigate

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSignUp = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append("email", email);
    formData.append("name", firstName);
    formData.append("password", password);

    try {
      await axios.post(
        "https://africanbbg-backend-production.up.railway.app/api/user/register",
        formData
      );

      alert("Signup successful!");
      navigate("/login"); // Redirect to login page
    } catch (error) {
      console.error("Error during signup:", error);
      setErrorMessage("Signup failed. Please try again.");
      dispatch(loginFailure(error.message)); // Store error in Redux state
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen loginContainer lg:flex-row">
      <div className="flex items-center justify-center xl:mt-[15%] hidde xl:block lg:block lg:mt-36 xl:w-[70%] image lg:w-[70%] md:hidden">
        <img
          src="/assets/images/signUpSecons.png"
          alt=""
          className="object-cover w-[65%] 2xl:w-[50%] xl:w-[70%] mx-auto"
        />
      </div>

      <div className="w-full px-3 xl:px-0 form lg:mt-12 md:mt-3 lg:w-1/2">
        <div className="flex flex-col justify-center signup sm:h-auto lg:h-screen">
          <div className="w-full max-w-md mx-auto border-gray-300 rounded-2xl">
            <div className="text-center">
              <a href="javascript:void(0)">
                <img
                  src="/assets/images/Afrikanbbq.png"
                  alt="logo"
                  className="inline-block lg:w-32 xl:mt-56 lg:mt-10"
                />
              </a>
            </div>

            <form onSubmit={handleSignUp}>
              <div>
                <h1 className="font-Poppins mt-10 font-extrabold text-[24px] md:text-[30.1px]">
                  SignUp
                </h1>

                {/* Error Message */}
                {errorMessage && (
                  <div className="mt-2 text-sm text-center text-red-500">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
                    Email Address
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    name="email"
                    type="text"
                    className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
                    placeholder="hello@example.com"
                  />
                </div>

                <div>
                  <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
                    Name
                  </label>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    name="first-name"
                    type="text"
                    className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
                  />
                </div>

                <div>
                  <label className="font-Poppins font-bold text-sm md:text-[15.38px] leading-[22.97px] mt-3 text-[#777777] mb-2 block">
                    Password
                  </label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    name="password"
                    type="password"
                    className="font-Poppins font-[400] text-sm md:text-[17.5px] leading-[22px] md:leading-[26.5px] text-[#6E6E6E] bg-white border border-gray-300 w-full px-4 py-3 rounded-[8.75px] outline-blue-500 pr-10"
                  />
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    className="font-Poppins font-[500] w-full py-3 text-sm md:text-[17.5px] leading-[22px] md:leading-[26.25px] tracking-wider rounded-md text-white bg-[#CD2128] focus:outline-none"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
