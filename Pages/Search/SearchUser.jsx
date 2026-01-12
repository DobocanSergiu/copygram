import styles from './SearchUser.module.css'
import {useNavigate} from "react-router-dom";
function SearchUser(props) {

        let navigate= useNavigate();
return( <div className={styles.wrapper} onClick={()=>navigate(`/profile?id=${props.id}`)}>
        <div className={styles.name}>{props.name}</div>
        </div>
);
}
export default SearchUser;