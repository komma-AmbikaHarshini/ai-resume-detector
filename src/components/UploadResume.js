import React from "react";
import {useDropzone} from "react-dropzone";

function UploadResume(){

const onDrop = (files)=>{

alert("Resume Uploaded Successfully")

}

const {getRootProps,getInputProps}=useDropzone({onDrop})

return(

<div className="glass">

<div {...getRootProps()} className="dropzone">

<input {...getInputProps()} />

<h4>📄 Drag & Drop Resume</h4>
<p>or click to upload</p>

</div>

<button className="btn-main">
Analyze Resume 🚀
</button>

</div>

)

}

export default UploadResume