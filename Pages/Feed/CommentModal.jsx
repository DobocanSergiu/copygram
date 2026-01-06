import styles from './CommentModal.module.css'
import Comment from "./Comment.jsx";
function CommentModal({onClose})
{

    return (<>
            <div className={styles.modal}>
                <div className={styles.overlay}>
                    <div className={styles.modalContent}>
                        <div className={styles.scrollableArea}>
                            <button className={styles.closeButton} onClick={onClose}>
                                ✕
                            </button>
                        <div className={styles.title}>Comments</div>
                            <Comment></Comment>
                        </div>
                        <input type="text" placeholder="Comment..." className={styles.inputComment}></input>
                        <button className={styles.postButton}>Post</button>
                    </div>
                </div>
            </div>
        </>);

}
export default CommentModal;