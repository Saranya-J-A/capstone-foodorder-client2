import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";


const AdminLogin = () => {
const [form, setForm] = useState({ email: "", password: "" });
const nav = useNavigate();


const submit = async (e) => {
e.preventDefault();
try {
const res = await api.post("/admin/login", form);
const token = res.data?.token;
if (token) localStorage.setItem("adminToken", token);
alert("Admin login success");
nav("/admin/dashboard");
} catch (err) {
alert(err.response?.data?.message || "Login failed");
}
};


return (
<div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
<form onSubmit={submit} className="bg-white dark:bg-gray-900 p-8 rounded shadow w-96">
<h2 className="text-2xl font-bold text-yellow-400 mb-4">Admin Login</h2>
<input type="email" placeholder="Email" className="w-full p-2 mb-3 border rounded" onChange={e=>setForm({...form,email:e.target.value})}/>
<input type="password" placeholder="Password" className="w-full p-2 mb-3 border rounded" onChange={e=>setForm({...form,password:e.target.value})}/>
<button className="w-full py-2 bg-yellow-400 rounded text-black font-semibold">Login</button>
</form>
</div>
);
};
export default AdminLogin;