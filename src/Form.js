import React, { useState } from 'react';
import axios from 'axios';

function RegisterForm ()
{   
    
    const [formData, setFormData] = useState({ name: '', email: '', password: '', contact:'' });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const[submittedData, setSubmittedData]=useState(null)

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is requied';
        if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Invalid Email';
        if (formData.password.length <6) newErrors.password = 'Password must be at least 6 characters';
        if (formData.contact.length >10) newErrors.contact= 'contact  not more than 10 numbers';
        if(formData.password.match())
               if (!formData.password.match(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[\W_]).{6,}$/)) {
            newErrors.password = 'Password must be alphanumeric and contain a special character';
     }



        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validate();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }
        try {
            const res = await axios.post('http://localhost:3000/user/', formData);
            setMessage(res.data.message);
             setSubmittedData(formData);

            setFormData({ name:'', email: '', password: '', contact:'' });
            setErrors({});
        } catch (err) {
            setMessage(err.response?.data?.error || 'Something went wrong');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <>
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            {message && <p>{message}</p>}

            <div>
                <label>Name:</label>
                <input name="name" value={formData.name} onChange={handleChange}className="form-control" />
                {errors.name && <span>{errors.name}</span>}
            </div>

            <div>
                <label>Email:</label>
                <input name="email" value={formData.email} onChange={handleChange} className="form-control"/>
                {errors.email && <span>{errors.email}</span>}
            </div>
              <div>
                <label>Contact:</label>
                <input type="number" name="contact" value={formData.contact} onChange={handleChange}className="form-control" />
                {errors.contact && <span>{errors.contact}</span>}
            </div>

            <div>
                <label>Password:</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} />
                {errors.password && <span>{errors.password}</span>}
            </div>



            <button type="submit" className="btn btn-primary mt-3" >Register</button>
        
        </form>
 {submittedData && (
                <div style={{ marginTop: '20px' }}>
                    <h3>Submitted Data:</h3>
                   <p><strong>Name:</strong> {submittedData.name}</p>
                   <p><strong>Email:</strong> {submittedData.email}</p>
                   <p><strong>Contact:</strong> {submittedData.contact}</p>    
                          </div>
         )}
    
  
        </>
        
    




    );
}

 export default RegisterForm 
