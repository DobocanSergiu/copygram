import styles from './Register.module.css'
import {useState} from "react";
import {redirect, useNavigate} from "react-router-dom";
function Register()
{

    let navigate=useNavigate();
    const [inputEmail, setInputEmail] = useState("");
    const [inputUsername,setInputUsername] = useState("");
    const [inputPassword, setInputPassword] = useState("");
    function handleRegisterButton()
    {
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: inputUsername,password: inputPassword, email: inputEmail }),
        };
        fetch("http://localhost:8890/api/auth/register", requestOptions).then(response => response.json()).then(() => navigate('/login')).catch(err => console.log(err));




    }

    return (<>
        <div className={styles.wrapper}>
            <div className={styles.centeringDiv}>
                <div className={styles.title}>CopyGram</div>
                <input type="text" placeholder="email" className={styles.textInputField} onChange={(e)=>setInputEmail(e.target.value)}></input>
                <input type="text" placeholder="username" className={styles.textInputField} onChange={(e)=>setInputUsername(e.target.value)}></input>
                <input type="text" placeholder="password" className={styles.textInputField} onChange={(e)=>setInputPassword(e.target.value)}></input>
                <button className={styles.registerButton} onClick={handleRegisterButton} >Register</button>
                <a href="/login" className={styles.loginLink}>Already have an account? Login</a>
            </div>

        </div>

    </>);
}
export default Register;