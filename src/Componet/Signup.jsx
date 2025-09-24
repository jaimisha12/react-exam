

import React, { useState, useEffect } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    password: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("signupData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);


  const handleChange = (e) => {
    const updatedData = { ...formData, [e.target.name]: e.target.value };
    setFormData(updatedData);

 
    localStorage.setItem("signupData", JSON.stringify(updatedData));
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const savedData = localStorage.getItem("signupData");

    if (savedData) {
      console.log("LocalStorage Data:", JSON.parse(savedData));
    } else {
      console.log("No data found in localStorage");
    }

 
    setFormData({ email: "", fullName: "", password: "" });

  o
  
  };

  return (
    <div id="sec">
      <div className="image">
        <div className="signup-container">
          <div className="header">
            <div className="logo"></div>
            <div className="font">
              Say hello to global food and beverage producers and suppliers, all
              in one place
            </div>
          </div>

          <div className="rightside-content">
            <div className="content">
              Let’s get started <br /> with a few simple steps
            </div>

            <div className="form">
              <form onSubmit={handleSubmit} className="form-wrapper">
                <div className="input-group">
                  <div className="text">Email</div>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <div className="text">FullName</div>
                  <input
                    className="input"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <div className="text">Password</div>
                  <input
                    className="input"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="btn-signup">
                  <button type="submit" className="signup">
                    Sign up
                  </button>
                </div>
              </form>
            </div>

            <div className="footer">
              <div className="footer-conetnt">
                By signing up, you agree to our <span>Terms of Service</span>.
              </div>
              <div className="footer-conetnt login">
                Already have an account? <span>Log in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;

