import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    companyName: "",
    clinicName: "",
    company: "",
    noOfPatients: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    password: "",
    homepage: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Signup Data:", formData);
    // Here you can call your API
    // await fetch('/api/signup', { method: 'POST', body: JSON.stringify(formData) })
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Register Account</h2>
        <p className="text-center text-gray-500 mb-6">Sign up to get started</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              name="companyName"
              placeholder="Enter Company Name"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Clinic name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Clinic Name</label>
            <input
              type="text"
              name="clinicName"
              placeholder="Enter Clinic Name"
              value={formData.clinicName}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
            <input
              type="text"
              name="company"
              placeholder="Enter Company"
              value={formData.company}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* No of Patients */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">No. of Patients</label>
            <input
              type="number"
              name="noOfPatients"
              placeholder="Enter Number of Patients"
              value={formData.noOfPatients}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter City"
              value={formData.city}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Postal Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
            <input
              type="text"
              name="postalCode"
              placeholder="Enter Postal Code"
              value={formData.postalCode}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Homepage link (optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Link to Homepage (Optional)
            </label>
            <input
              type="text"
              name="homepage"
              placeholder="Enter Homepage Link (Optional)"
              value={formData.homepage}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-all"
          >
            Sign Up
          </button>

          {/* Already have an account */}
          <p className="text-center text-gray-600 text-sm mt-4">
            Already have an Account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

