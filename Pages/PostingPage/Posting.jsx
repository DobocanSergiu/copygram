import styles from './Posting.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useRef, useState} from "react";
import {useNavigate} from "react-router-dom";
function Posting()
{

    const [image,setImage]=useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [description, setDescription]=useState("");
    const imageInputRef = useRef(null);
    const navigate = useNavigate();

    function handleImageClick()
    {
        imageInputRef.current.click();
    }

    function handleImageChange(e){
        const file = e.target.files[0];
        if (!file) return;

        setImageFile(file);

        const imageUrl = URL.createObjectURL(file);
        setImage(imageUrl);
    }

    function handlePost() {
            console.log(imageFile);
        const myHeaders = new Headers();
        myHeaders.append("Accept", "application/json");
        myHeaders.append("Authorization", "Bearer " + localStorage.getItem("token"));

        const formdata = new FormData();
        formdata.append("file", imageFile);

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: formdata,
            redirect: "follow"
        };

        fetch(`http://localhost:8828/posts/upload?description=${description}`, requestOptions)
            .then((response) => response.text())
            .then((result) => {console.log(result);navigate('/feed')})
            .catch((error) => console.error(error));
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
            <input placeholder="Description" className={styles.descriptionInput} onChange={(e)=>setDescription(e.target.value)}></input>
            <button className={styles.postButton} onClick={()=>handlePost()}>Post</button>
        </div>
        <NavigationBar/>
    </>
    );

}
export default Posting;