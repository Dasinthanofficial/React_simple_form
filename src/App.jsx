import React, { useState } from "react";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("male");
  const [subjects, setSubjects] = useState({
    english: true,
    maths: false,
    physics: false,
  });
  const [resume, setResume] = useState("");
  const [url, setUrl] = useState(""); 
  const [selectedOption, setSelectedOption] = useState("");
  const [about, setAbout] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(
      firstName,
      lastName,
      email,
      contact,
      gender,
      selectedOption,
      subjects,
      resume,
      url,
      about
    );
  };

  const handleSubjectChange = (sub) => {
    setSubjects((prev) => ({
      ...prev,
      [sub]: !prev[sub],
    }));
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setContact("");
    setGender("male");
    setSubjects({
      english: true,
      maths: false,
      physics: false,
    });
    setResume("");
    setUrl("");
    setSelectedOption("");
    setAbout("");
  };

  return (
    
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-white/20">
        <div>
          <h1 className="text-3xl font-extrabold text-center text-green-600 mb-6">
            Form in React
          </h1>
          <p className="text-center text-gray-500 text-sm">
            Please fill out the details below
          </p>
        </div>
        
        <form className="mt-8 space-y-5">
          {/* First Name */}
          <div className="flex flex-col group">
            <label htmlFor="firstname" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              First Name
            </label>
            <input
              type="text"
              name="firstname"
              id="firstname"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter First Name"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            />
          </div>

          {/* Last Name */}
          <div className="flex flex-col group">
            <label htmlFor="lastname" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              Last Name
            </label>
            <input
              type="text"
              name="lastname"
              id="lastname"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter Last Name"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col group">
            <label htmlFor="email" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            />
          </div>

          {/* Contact */}
          <div className="flex flex-col group">
            <label htmlFor="contact" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              Contact Number
            </label>
            <input
              type="tel"
              name="contact"
              id="contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter Mobile number"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm font-semibold text-gray-600 block mb-2">Gender</label>
            <div className="flex gap-4">
              {["male", "female", "other"].map((g) => (
                <label key={g} className="flex items-center cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={gender === g}
                      onChange={(e) => setGender(e.target.value)}
                      className="peer h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300"
                    />
                  </div>
                  <span className="ml-2 text-gray-700 text-sm capitalize group-hover:text-violet-600 transition-colors">{g}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Subjects */}
          <div>
            <label className="text-sm font-semibold text-gray-600 block mb-2">Your Best Subject</label>
            <div className="flex flex-wrap gap-4">
              {Object.keys(subjects).map((sub) => (
                <label key={sub} className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    name="lang"
                    checked={subjects[sub]}
                    onChange={() => handleSubjectChange(sub)}
                    className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded transition-all"
                  />
                  <span className="ml-2 text-gray-700 text-sm capitalize group-hover:text-violet-600 transition-colors">{sub}</span>
                </label>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div className="flex flex-col group">
            <label htmlFor="file" className="text-sm font-semibold text-gray-600 mb-1">
              Upload Resume*
            </label>
            <input
              type="file"
              name="file"
              id="file"
              onChange={(e) => setResume(e.target.files[0])}
              required
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2.5 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-violet-50 file:text-violet-700
                hover:file:bg-violet-100 transition-colors cursor-pointer"
            />
          </div>

          {/* URL */}
          <div className="flex flex-col group">
            <label htmlFor="url" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              Portfolio URL
            </label>
            <input
              type="url"
              name="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            />
          </div>

          {/* Select */}
          <div className="flex flex-col group">
            <label htmlFor="select" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              Select your choice
            </label>
            <select
              name="select"
              id="select"
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 sm:text-sm hover:border-violet-300 transition-all"
            >
              <option value="" disabled>
                Select your Ans
              </option>
              <optgroup label="Beginners">
                <option value="1">HTML</option>
                <option value="2">CSS</option>
                <option value="3">JavaScript</option>
              </optgroup>
              <optgroup label="Advance">
                <option value="4">React</option>
                <option value="5">Node</option>
                <option value="6">Express</option>
                <option value="t">MongoDB</option>
              </optgroup>
            </select>
          </div>

          {/* About */}
          <div className="flex flex-col group">
            <label htmlFor="about" className="text-sm font-semibold text-gray-600 mb-1 group-focus-within:text-violet-600 transition-colors">
              About
            </label>
            <textarea
              name="about"
              id="about"
              cols="30"
              rows="5"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Tell us about yourself..."
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200 sm:text-sm hover:border-violet-300"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="w-full flex justify-center py-2.5 px-4 border border-gray-300 text-sm font-bold rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200 shadow-sm"
            >
              Reset
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-green-400 hover:from-blue-700  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 shadow-lg shadow-violet-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;