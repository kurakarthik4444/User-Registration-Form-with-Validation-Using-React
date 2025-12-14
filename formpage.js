import React, { useState } from "react";
if (form.password.length < 6) e.password = "Min 6 chars";
if (!form.countryCode) e.countryCode = "Required";
if (form.phone.length < 10) e.phone = "Invalid phone";
if (!form.country) e.country = "Required";
if (!form.city) e.city = "Required";
if (!form.pan) e.pan = "Required";
if (form.aadhaar.length !== 12) e.aadhaar = "12 digits required";


setErrors(e);
return Object.keys(e).length === 0;
;


const isValid = validate();


const handleSubmit = (e) => {
e.preventDefault();
if (validate()) navigate("/result", { state: form });
};


return (
<div style={styles.container}>
<form style={styles.form} onSubmit={handleSubmit}>
<h2>Registration</h2>


{Object.keys(form).map((field) => (
field !== "password" && field !== "phone" && field !== "countryCode" && (
<div key={field} style={styles.box}>
<input
name={field}
placeholder={field}
value={form[field]}
onChange={handleChange}
style={errors[field] ? styles.error : styles.input}
/>
{errors[field] && <small>{errors[field]}</small>}
</div>
)
))}


<div style={styles.box}>
<input
type={showPassword ? "text" : "password"}
name="password"
placeholder="Password"
value={form.password}
onChange={handleChange}
style={errors.password ? styles.error : styles.input}
/>
<button type="button" onClick={() => setShowPassword(!showPassword)}>
{showPassword ? "Hide" : "Show"}
</button>
{errors.password && <small>{errors.password}</small>}
</div>


<button disabled={!isValid}>Submit</button>
</form>
</div>
);


const styles = {
container: { display: "flex", justifyContent: "center", padding: 20 },
form: { maxWidth: 400, width: "100%" },
box: { marginBottom: 12 },
input: { width: "100%", padding: 8 },
error: { width: "100%", padding: 8, border: "1px solid red" },
};