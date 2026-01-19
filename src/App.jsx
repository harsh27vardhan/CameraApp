import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const videoRef = useRef(null);
  const photoRef = useRef(null);
  const [hasPhoto, setHasPhoto] = useState(false);

  const getVideo = () => {
    navigator.mediaDevices
      .getUserMedia({
        video: { width: 640, height: 480 }
      })
      .then(stream => {
        let video = videoRef.current;
        video.srcObject = stream;
        video.play();
      })
      .catch(err => {
        console.log(err);
      })
  }

  useEffect(() => {
    getVideo();
  }, [videoRef]);

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = photoRef.current;
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    setHasPhoto(true);
  }

  return (
    <div className="App">
      <div className="app-container">

        <div className="camera-wrapper">
          <div className="camera-view">
            <video ref={videoRef}></video>
          </div>
          <button className="btn-snap" onClick={takePhoto}>SNAP!</button>
        </div>

        <div className={'result-container ' + (hasPhoto ? 'hasPhoto' : '')}>
          <div className="result-view">
            <canvas ref={photoRef}></canvas>
          </div>
          <button className="btn-retake" onClick={() => setHasPhoto(false)}>Retake ↺</button>
        </div>
      </div>
    </div>
  )
}

export default App
