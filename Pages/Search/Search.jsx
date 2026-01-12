import styles from "./Search.module.css";
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import SearchUser from "./SearchUser.jsx";
import {useEffect, useState} from "react";
function Search() {

    let [search, setSearch] = useState("");
    let [userList, setUserList] = useState([]);
    useEffect(() => {

        console.log(search)
        let token = localStorage.getItem("token");

        const requestOptions={
            method: "GET",
            headers: {Authorization: "Bearer " + token},
        };
        fetch(`http://localhost:8890/api/users/search_user_list_by_substring?substring=${search}`,requestOptions).then(res=>{return res.json()}).then(data=>{setUserList(data)}).catch(err=>{console.log(err)});



    },[search])

    return(<>
    <div className={styles.wrapper}>
        <div className={styles.title}>
            Search Users
        </div>
        <input placeholder="search" className={styles.searchBox} onChange={(e) => setSearch(e.target.value)} />
        {userList.map((user) => (<SearchUser  name={user.username} imgSrc="https://www.w3schools.com/html/img_girl.jpg" id={user.id} />))}
    </div>
        <NavigationBar></NavigationBar>
    </>);
}
export default Search;