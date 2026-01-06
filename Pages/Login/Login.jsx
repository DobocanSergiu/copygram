import styles from './Login.module.css'
import {useNavigate} from "react-router-dom";
import {useState} from "react";

function Login()
{

    let navigate=useNavigate();

    const [inputUsername,setInputUsername] = useState("");
    const [inputPassword, setInputPassword] = useState("");
    function handleLoginButton()
    {
        if(!(inputUsername === "" || inputPassword === ""))
        {
            navigate("/feed")
        }

    }
    return (<>
        <div className={styles.wrapper}>
            <div className={styles.centeringDiv}>
            <div className={styles.title}>CopyGram</div>
            <input type="text" placeholder="username" className={styles.textInputField} onChange={(e)=>setInputUsername(e.target.value)}></input>
            <input type="text" placeholder="password" className={styles.textInputField} onChange={(e)=>setInputPassword(e.target.value)}></input>
            <button className={styles.loginButton} onClick={handleLoginButton}>Login</button>
            <a href="/register" className={styles.signUpLink}>Don't have an account? Sign Up</a>
            </div>

        </div>

            </>);
}
export default Login;