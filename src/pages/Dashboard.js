import React from "react";
import Navbar from "../components/Navbar";
import UploadResume from "../components/UploadResume";

function Dashboard(){

return(

<div>

<Navbar/>

<div className="hero">
🧠 AI Resume Intelligence Dashboard
</div>

<div className="container">

<UploadResume/>

</div>

</div>

)

}

export default Dashboard