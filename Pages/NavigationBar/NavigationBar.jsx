import homeIcon from "../../assets/home.png";
import searchIcon from "../../assets/search.png";
import plusIcon from "../../assets/plus.png";
import styles from "./NavigationBar.module.css";
import {useNavigate} from "react-router-dom";
function NavigationBar() {
    let navigate = useNavigate();
    return (
        <div className={styles.wrapper}>
            <img  src={homeIcon} className={styles.iconStyle} onClick={()=>{navigate("/feed")}}/>
            <img src={searchIcon} className={styles.iconStyle} onClick={()=>{navigate("/search")}}/>
            <img src={plusIcon} className={styles.iconStyle} onClick={()=>{navigate("/posting")}}/>
            <img  className={styles.profilePictureIcon} onClick={()=>{navigate("/profile"+"?id="+localStorage.getItem("userId"));window.location.reload();}}/>
        </div>

    );
}
export default NavigationBar;