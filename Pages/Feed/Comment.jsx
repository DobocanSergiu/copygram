import styles from './Comment.module.css'
function Comment(){
    return (
        <div className={styles.wrapper}>
        <img className={styles.profileImage}></img>
        <div className={styles.textBox}>
            <div className={styles.posterName}>Poster</div>
            <div className={styles.commentText}>is a commentThis is a </div>
        </div>
    </div>);

}
export default Comment;