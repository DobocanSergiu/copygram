import styles from './SearchUser.module.css'
function SearchUser(props) {
return( <div className={styles.wrapper}>
        <img src={props.imgSrc} className={styles.image}/>
        <div className={styles.name}>{props.name}</div>
        </div>
);
}
export default SearchUser;