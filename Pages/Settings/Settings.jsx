import styles from'./Settings.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useRef, useState} from "react";
function Settings()
{

    const [image, setImage] = useState(null);
    const imageInputRef = useRef(null);
    function handleImageClick()
    {
        imageInputRef.current.click();
    }
    function handleImageChange(e)
    {
        const file = e.target.files[0];
        if(!file) return;

        const imageUrl = URL.createObjectURL(file);
        setImage(imageUrl);
    }

    return (<>
        <div className={styles.wrapper}>
            <div className={styles.title}>
                Settings
            </div>
            <div className={styles.options}>
                <span style={{fontSize:'1.5em'}}>Change Profile Picture</span>
                <input type="file" accept="image/*" ref={imageInputRef} onChange={handleImageChange} style={{ display: "none" }}/>
                {image==null && <div className={styles.imageInput} onClick={handleImageClick} ></div>}
                {image!=null && <img  className={styles.imageInput} src={image} onClick={handleImageClick}  ></img>}
                <button className={styles.submitButton}>Confirm</button>

                <span style={{fontSize:'1.5em'}}>Change Email</span>
                <input type="text" placeholder="Change email" className={styles.input}></input>
                <button className={styles.submitButton}>Confirm</button>
                <span style={{fontSize:'1.5em'}}>Change Username</span>
                <input type="text" placeholder="Change Username" className={styles.input}></input>
                <button className={styles.submitButton}>Confirm</button>
                <span style={{fontSize:'1.5em'}}>Change Password</span>
                <input type="text" placeholder="Change Password" className={styles.input}></input>
                <button className={styles.submitButton}>Confirm</button>

            </div>

        </div>
        <NavigationBar></NavigationBar>
            </>);
}
export default Settings;