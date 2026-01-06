import styles from './ConnectionsUser.module.css'
function ConnectionsUser(props)
{
return ( <div className={styles.wrapper}>
        <img className={styles.image} src={props.imageSrc}/>
        <div className={styles.userName}>{props.name}</div>
        </div>
);
}
export default ConnectionsUser;