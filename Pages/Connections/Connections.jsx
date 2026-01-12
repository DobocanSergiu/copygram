import styles from './Connections.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import ConnectionsUser from "./ConnectionsUser.jsx";
import React, {useEffect} from "react";
import {useSearchParams} from "react-router-dom";
function Connections()
{
    const [selectOption, setSelectOption] = React.useState("Followers");
    const [connectionsList, setConnectionsList] = React.useState([]);
    let [searchParams] = useSearchParams();


    useEffect(()=>{
        let userId = searchParams.get("id");
        let token = localStorage.getItem("token");
        const requestOptions={
            method: "GET",
            headers: {Authorization: "Bearer " + token,"Content-Type": "application/json"},
        };

        fetch(`http://localhost:8890/api/follows/followers?user_id=${userId}`,requestOptions).then(res=>{return res.json()}).then(data=>{setConnectionsList(data)}).catch(err=>{console.log(err)});




    },[])
    function handleSelectFollowersOption()
    {
        setSelectOption("Followers");
        let userId = searchParams.get("id");
        let token = localStorage.getItem("token");
        const requestOptions={
            method: "GET",
            headers: {Authorization: "Bearer " + token,"Content-Type": "application/json"},
        };

        fetch(`http://localhost:8890/api/follows/followers?user_id=${userId}`,requestOptions).then(res=>{return res.json()}).then(data=>{setConnectionsList(data)}).catch(err=>{console.log(err)});
        console.log(connectionsList)

    }

    function handleSelectFollowingOption()
    {
        setSelectOption("Following");
        let userId = searchParams.get("id");
        let token = localStorage.getItem("token");
        const requestOptions={
            method: "GET",
            headers: {Authorization: "Bearer " + token,"Content-Type": "application/json"},
        };

        fetch(`http://localhost:8890/api/follows/following?user_id=${userId}`,requestOptions).then(res=>{return res.json()}).then(data=>{setConnectionsList(data)}).catch(err=>{console.log(err)});
        console.log(connectionsList)
    }
    return (
    <>
    <div className={styles.wrapper}>
        <div className={styles.title}>
            Connections
        </div>
        <div className={styles.followersFollowingMenu}>
            {selectOption!="Followers" && <div className={styles.followersMenuOption} onClick={handleSelectFollowersOption}>Followers</div>}
            {selectOption=="Followers" && <div className={styles.followersMenuOption} onClick={handleSelectFollowersOption} style={{textDecoration:'underline'}}>Followers</div>}
            {selectOption!="Following" && <div className={styles.followingMenuOption} onClick={handleSelectFollowingOption}>Following </div>}
            {selectOption=="Following" && <div className={styles.followersMenuOption} onClick={handleSelectFollowingOption} style={{textDecoration:'underline'}}>Following</div>}
        </div>
        {connectionsList.map(connection => (<ConnectionsUser imageSrc="https://blog.logomyway.com/wp-content/uploads/2017/01/nba-logo-design.jpg" name={connection.username} id={connection.id}/>))}


    </div>
    <NavigationBar></NavigationBar>
    </>);

}
export default Connections;