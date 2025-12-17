//import { useState } from 'react'
import './App.css'
import Dropzone from './components/dropzone.jsx';

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <title>Essay Formatter</title>
      <h1 className="AppHeader">Essay Formatter</h1>
      <div className="App">
        <div className="container-1">
          <Dropzone />
          <div className="create-buttons">
            <button className="DocxButton">Create DOCX</button> 
            <button className="PdfButton">Create PDF</button>
          </div>
        </div>

        <div className="container-2">
          <p className="preview">Preview</p>
        </div>

        <div className="container-3">
          <p className="chatbot">Chatbot</p>
        </div>
      </div>
    </>
  )
}

export default App
