import styles from "./TrashModal.module.css";
function TrashModal({onYes, onNo}) {
    return(<>
        <div className={styles.modal}>
            <div className={styles.overlay}>
                <div className={styles.modalContent}>
                    Arev you sure you want to delete this post?
                <button onClick={onYes} className={styles.buttons}>YES</button>
                    <button onClick={onNo} className={styles.buttons}>NO</button>
                </div>
                </div>
                </div>
                </>)

}
export default TrashModal;