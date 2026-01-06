import styles from './Register.module.css'
import {useState} from "react";
import {useNavigate} from "react-router-dom";
function Register()
{

    let navigate=useNavigate();
    const [inputEmail, setInputEmail] = useState("");
    const [inputUsername,setInputUsername] = useState("");
    const [inputPassword, setInputPassword] = useState("");
    function handleRegisterButton()
    {
        if(!(inputEmail===""||inputUsername === "" || inputPassword === ""))
        {
            navigate("/login")
        }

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