import './App.css'
import {Route, BrowserRouter, Routes} from "react-router-dom";
import Feed from "./Pages/Feed/Feed.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import Post from "./Pages/Post/Post.jsx";
import Posting from "./Pages/PostingPage/Posting.jsx";
import Login from "./Pages/Login/Login.jsx";
import Register from "./Pages/Register/Register.jsx";
import Connections from "./Pages/Connections/Connections.jsx";
import Search from "./Pages/Search/Search.jsx";
import Settings from "./Pages/Settings/Settings.jsx";


function App() {

  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>}></Route>
                <Route path="/feed" element={<Feed/>}></Route>
                    <Route path="/profile" element={<Profile/>}></Route>
                    <Route path="/post" element={<Post/>}></Route>
                    <Route path="/posting" element={<Posting/>}></Route>
                    <Route path="/login" element={<Login/>}></Route>
                    <Route path="/register" element={<Register/>}></Route>
                    <Route path="/connections" element={<Connections/>}></Route>
                    <Route path="/search" element={<Search/>}></Route>
                    <Route path="/settings" element={<Settings />}></Route>
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
