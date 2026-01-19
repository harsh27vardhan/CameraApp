A modern, aesthetically pleasing web-based camera application built with React and Vite. This app allows users to access their webcam, view a live video feed, capture high-quality snapshots, and download them locally.

## Features
- **Live Video Feed**: Stream video directly from your webcam.
- **Instant Capture**: Take high-resolution snapshots with a single click.
- **Premium UI/UX**: Features a "Dark Future" aesthetic with glassmorphism, gradients, and micro-animations.
- **Privacy First**: All processing happens locally in the browser; no images are sent to a server.

---

## Code Deep Dive & Keywords Explained

This project uses several key browser APIs and React concepts. Here is a detailed breakdown of how it works:

### 1. The Navigator API (`navigator`)
The `navigator` object is a built-in browser object that provides information about the application (the browser) running the script.
- **Why we use it**: It acts as the gateway to the device's hardware.

### 2. Media Devices (`navigator.mediaDevices`)
This is a specific interface within `navigator` that provides access to connected media input devices like cameras and microphones.
- **`getUserMedia({ video: ... })`**: This is the primary function we call to "ask" for the camera.
  - **Constraints**: We pass an object `{ video: { width: 640, height: 480 } }` to tell the browser specifically that we want video (not audio) and we prefer a specific resolution.
  - **Permissions**: Calling this function triggers the browser pop-up asking the user "Allow camera access?".

### 3. Promises (`.then` / `.catch`)
Accessing hardware is an "asynchronous" operation (it takes time and might fail). `getUserMedia` returns a **Promise**.
- **`.then(stream => ...)`**: This block runs ONLY if the user clicks "Allow" and the hardware is ready. The variable `stream` is the live video data from the camera.
- **`.catch(err => ...)`**: This block runs if the user clicks "Block" or if no camera is found. It helps us handle errors gracefully.

### 4. React Hooks
We use three standard React hooks to manage the app's logic:
- **`useRef`**: 
  - *Usage*: `const videoRef = useRef(null);`
  - *Purpose*: Hooks allow us to create a direct reference to a DOM element (`<video>` or `<canvas>`). We need this because we must pass the raw video stream to the HTML element directly, bypassing React's virtual DOM for performance.
- **`useEffect`**:
  - *Usage*: `useEffect(() => { getVideo(); }, [videoRef]);`
  - *Purpose*: This tells React to run the `getVideo` function *automatically* as soon as the component loads (mounts) on the screen.
- **`useState`**:
  - *Usage*: `const [hasPhoto, setHasPhoto] = useState(false);`
  - *Purpose*: Keeps track of the app's "state". Is there a photo currently taken? If `true`, we show the "Retake" button and the result; if `false`, we hide them.

### 5. Canvas API (`canvas` & `getContext`)
We use an HTML5 `<canvas>` element to take the picture. The `<video>` element plays the movie, but the `<canvas>` allows us to "draw" a single frame.
- **`getContext('2d')`**: This function gets the "drawing tool" for the canvas.
- **`drawImage(video, 0, 0, ...)`**: This command takes the current pixel data from the `<video>` element and stamps it onto the canvas instantly. This creates our still photo.

---

## Installation & Setup

1. **Prerequisites**: Make sure you have [Node.js](https://nodejs.org/) installed.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Build for Production**:
   ```bash
   npm run build
   ```

## Technologies Used
- **React**: For component-based UI architecture.
- **Vite**: For lightning-fast development and building.
- **CSS3 Variables & Flexbox**: For the responsive, dark-themed styling.
- **Google Fonts**: Uses 'Outfit' for headers and 'Inter' for body text.
