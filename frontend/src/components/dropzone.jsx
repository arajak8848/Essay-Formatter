import { useCallback } from 'react';
import {useDropzone} from 'react-dropzone';
import '../css/dropzone.css';

function Dropzone() {

    const onDrop = useCallback(acceptedFiles => {
        // Do something with the files
        console.log(acceptedFiles);
    }, []);

    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop, multiple: false,
        accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.ms-word': ['.docx'],
      'text/plain': ['.txt'],
    }
    });

    return (
        <>
         <div {...getRootProps()} className="dropzone">
            <input {...getInputProps()} />
            {
                isDragActive ? (<p>Drop the files here ...</p>) 
                
                : (
                    <>
                        <p>Drag 'n' drop or click to select files</p>
                        <p>Please Upload: PDF, DOCX, TXT file</p>
                    </>
                    
                )
            }
         </div>
        </>
    );
}

<Dropzone />

export default Dropzone;