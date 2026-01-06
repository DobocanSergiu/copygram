import styles from './Posting.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useRef, useState} from "react";
function Posting()
{

    const [image,setImage]=useState(null);
    const imageInputRef = useRef(null);

    function handleImageClick()
    {
        imageInputRef.current.click();
    }

    function handleImageChange(e){
        const file = e.target.files[0];
        if (!file) return;

        const imageUrl = URL.createObjectURL(file);
        setImage(imageUrl);
    }

    return (
    <>

        <div className={styles.wrapper}>
            <div className={styles.title}>
                New Post
            </div>
            <input type="file" accept="image/*" ref={imageInputRef} onChange={handleImageChange} style={{ display: "none" }}/>
            {image==null && <div onClick={handleImageClick} className={styles.imageUploadBox}>Click me to select an image</div>}
            {image!=null &&<img src={image} onClick={handleImageClick} onChange={handleImageChange} className={styles.uploadedImage}></img>}
            <input placeholder="Description" className={styles.descriptionInput}></input>
            <button className={styles.postButton}>Post</button>
        </div>
        <NavigationBar/>
    </>
    );

}
export default Posting;