import { useState } from 'react';

function Login({ onSubmit, setView }) {
  const [values, setValues] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
    setView('user');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="form-row">
        <label htmlFor="email">Email: </label>
        <input name="email" type="email" onChange={handleChange} value={values.email} required />
      </div>

      <div className="form-row">
        <label htmlFor="password">Contraseña: </label>
        <input name="password" type="password" onChange={handleChange} value={values.password} required />
      </div>

      <button type="submit">Ingresar</button>
    </form>
  );
}

export default Login;
