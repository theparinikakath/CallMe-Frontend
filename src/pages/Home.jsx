import React, { useContext, useState } from "react";
import withAuth from "../utils/withAuth";
import { useNavigate } from "react-router-dom";
import "../App.css";
import RestoreIcon from "@mui/icons-material/Restore";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
//import { addToUserHistory } from "../../../backend/src/controllers/UserController";
import { AuthContext } from "../contexts/AuthContext";

function HomeComponent() {
  let navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");
  const {addToUserHistory}=useContext(AuthContext);
  let handleJoinVideoCall = async () => {
    await addToUserHistory(meetingCode)
    navigate(`/${meetingCode}`);
  };
  return (
    <div>
      <div className="navBar">
        <div style={{ display: "flex", alignItems: "center"}}>
          <img style={{ width:"70px", height:"70px"}} src="/logo.jpg" alt="CallMe"></img>
        </div>
        <div className="navBar-btn" style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <RestoreIcon onClick={
              ()=>{
                navigate("/history");
              }
            } />
            <p>History</p>
          </div>

          <Button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/auth");
            }}
          >
            Logout
          </Button>
        </div>
      </div>
      <div className="meetContainer">
        <div className="leftPanel">
            <h3>No miles, just smiles.</h3>
            <div style={{display:"flex", gap:"10px", marginTop: "10px"}}>
                <TextField onChange={e=>setMeetingCode(e.target.value)} id="outlined-basic" label="MeetingCode" variant="outlined"/>
                <Button onClick={handleJoinVideoCall} variant="contained">Join</Button>
            </div>
        </div>
        <div className="rightPanel">
            <img src="/logo3.jpg" alt="img"></img>
        </div>
      </div>
    </div>
  );
}

export default withAuth(HomeComponent);
