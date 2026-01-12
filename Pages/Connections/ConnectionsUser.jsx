import styles from './ConnectionsUser.module.css'
import {useNavigate} from "react-router-dom";
function ConnectionsUser(props)
{
        let navigate = useNavigate();
return ( <div className={styles.wrapper} onClick={()=>navigate(`/profile?id=${props.id}`)}>
        <div className={styles.userName}>{props.name}</div>
        </div>
);
}
export default ConnectionsUser;