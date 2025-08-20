import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles.css'


export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  function setField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  const canSubmit = useMemo(() => {
    return form.name && form.phone && form.email && form.password;
  }, [form]);

  function onSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    localStorage.setItem("user", JSON.stringify(form));
    nav("/settings");
  }

  return (
    <form onSubmit={onSubmit} className="register-form">
      <h1 className="form-title">
        Create your
        <br />
        PopX account
      </h1>



      <div className="form-fields">
        <div className="label-container"><label className="label-name">Full Name*</label></div>

        <div className="input-container">
          <input
            className="input-name"
            style={{ width: "100%", height: "100%", background: "#F7F8F9", border: 0 }}
            placeholder="Marry Doe"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </div>
        <div className="label-container"><label className="label-name">Phone number*</label></div>
        <div className="input-container">
          <input
            className="input-name"
            style={{ width: "100%", height: "100%", background: "#F7F8F9", border: 0 }}

            placeholder="9876543210"
            value={form.phone}
            onChange={(e) => setField("phone", e.target.value)}
          />
        </div>


        <div className="label-container"><label className="label-name">Email address*</label></div>
        <div className="input-container">
          <input
            className="input-name"
            style={{ width: "100%", height: "100%", background: "#F7F8F9", border: 0 }}
            type="email"
            placeholder="marry@doe.com"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
          />
        </div>

        <div className="label-container"><label className="label-name">Password*</label></div>
        <div className="input-container">
          <input
            className="input-name"
            style={{ width: "100%", height: "100%", background: "#F7F8F9", border: 0 }}
            type="password"
          placeholder="Enter password"
          value={form.password}
          onChange={(e) => setField("password", e.target.value)}
          />
        </div>

        <div className="label-container"><label className="label-name">Company name*</label></div>
        <div className="input-container">
            <input
              className="input-name"
              style={{ width: "100%", height: "100%", background: "#F7F8F9", border: 0 }}
              placeholder="Acme Inc."
              value={form.company}
              onChange={(e) => setField("company", e.target.value)}
            />
        </div>

        <div className="radio-group">
          <div className="container-label">
            <span className="container-label-label">Are you an Agency?</span>
          </div>
          <label className="radio-option">
              <input
                className="input_radio"
                type="radio"
                name="agency"
                checked={form.isAgency === "yes"}
                onChange={() => setField("isAgency", "yes")}
              />
            <span className="span">Yes</span>
          </label>
          <label className="radio-option">
            <input
              className="input-radio"
              type="radio"
              name="agency"
              checked={form.isAgency === "no"}
              onChange={() => setField("isAgency", "no")}
            />
            <span className="span">No</span>
          </label>
        </div>
      </div>

      <button type="submit" className="btn primary-button" style={{ backgroundColor: "#6C25FF", opacity: 1 }} disabled={!canSubmit}>
          <span>Create Account</span>
        </button>
    </form>
  );
}
