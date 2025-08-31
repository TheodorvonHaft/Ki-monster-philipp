const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const admin = require('firebase-admin');
const axios = require('axios'); // Added axios

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// --- Firebase Admin SDK Initialization (Enabled with serviceAccountKey.json) ---
try {
  const serviceAccount = require('./serviceAccountKey.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} catch (error) {
  console.error("Could not initialize Firebase Admin SDK. Did you replace the placeholder in serviceAccountKey.json?");
}
// -------------------------------------------------------------------------

// Set up the database for scaling logs
const db = new sqlite3.Database('scaling_log.db');
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS scaling_log (id INTEGER PRIMARY KEY AUTOINCREMENT, width INTEGER, height INTEGER, format TEXT, timestamp TEXT)");
});

const upload = multer({ dest: 'uploads/' });

const MAX_WIDTH = 4000;
const MAX_HEIGHT = 4000;
const SUPPORTED_FORMATS = ['jpeg', 'png', 'webp'];

// --- Helper function to verify Firebase Auth token ---
const verifyToken = async (req, res, next) => {
    const idToken = req.header('Authorization')?.split('Bearer ')[1];

    if (!idToken) {
        return res.status(401).send({ error: 'Unauthorized: No token provided' });
    }

    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        req.user = decodedToken;
        next();
    } catch (error) {
        console.error('Error verifying token:', error);
        return res.status(401).send({ error: 'Unauthorized: Invalid token' });
    }
};

// --- Image scaling endpoint (protected by token verification) ---
app.post('/scale', verifyToken, upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).send('No image uploaded.');
    }

    const imagePath = req.file.path;
    const width = parseInt(req.query.width) || 1024;
    const height = parseInt(req.query.height) || 1024;
    const format = req.query.format || 'png';

    if (width > MAX_WIDTH || height > MAX_HEIGHT) {
        return res.status(400).send(`Image dimensions cannot exceed ${MAX_WIDTH}x${MAX_HEIGHT}.`);
    }

    if (!SUPPORTED_FORMATS.includes(format)) {
        return res.status(400).send(`Unsupported format. Supported formats are: ${SUPPORTED_FORMATS.join(', ')}.`);
    }

    const scaledImagePath = `scaled-${req.file.filename}.${format}`;

    try {
        await sharp(imagePath)
            .resize(width, height)
            .toFormat(format)
            .toFile(scaledImagePath);

        // Upload to Firebase Storage
        const bucket = admin.storage().bucket();
        await bucket.upload(scaledImagePath, {
            destination: `images/${req.user.uid}/${scaledImagePath}` // Store by user ID
        });

        // Get the public URL
        const [url] = await bucket.file(`images/${req.user.uid}/${scaledImagePath}`).getSignedUrl({
            action: 'read',
            expires: '03-09-2491' // Arbitrary future date
        });

        // Save image details to Firestore (optional)
        const timestamp = new Date().toISOString();
        await admin.firestore().collection('images').add({
            userId: req.user.uid,
            imageUrl: url,
            width: width,
            height: height,
            format: format,
            timestamp: timestamp
        });

        res.send({ imageUrl: url });

        // Clean up temporary files
        fs.unlinkSync(imagePath);
        fs.unlinkSync(scaledImagePath);

    } catch (error) {
        console.error('Error scaling or uploading image:', error);
        return res.status(500).send('Error scaling or uploading image.');
    }
});

app.get('/log', (req, res) => {
  db.all("SELECT * FROM scaling_log", (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error getting scaling log.');
    }
    res.json(rows);
  });
});

app.post('/notify-orders', (req, res) => {
    // This endpoint is disabled due to Firebase being offline.
    res.status(503).send("Service unavailable: Firebase is in offline mode.");
});
app.post('/notify-user', (req, res) => {
    // This endpoint is disabled due to Firebase being offline.
    res.status(503).send("Service unavailable: Firebase is in offline mode.");
});

// --- Axios Chat Endpoint (Using Offline Mock Server) ---
app.post('/chat', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).send('No prompt provided.');
    }

    try {
        const response = await axios.post('http://localhost:3001/chat', {
            prompt: prompt
        });
        res.status(200).send(response.data);
    } catch (error) {
        console.error('Error during mock chat request:', error.code);
        res.status(500).send('Error communicating with the mock chat service.');
    }
});
// -----------------------------------------------------

app.listen(port, () => {
  console.log(`Server with scaling, messaging, and MOCKED chat listening at http://localhost:${port}`);
});




const fileInputEl = document.querySelector('[data-upload-image]');
const uploadedImageEl = document.querySelector('[data-uploaded-image]');
const firebaseStorageBucket = 'your-storage-bucket-url';


fileInputEl.addEventListener('change', () => {
  const file = fileInputEl.files[0];
  const storageRef = firebase.storage().ref(`${Date.now()}_${file.name}`);

  storageRef.put(file).then(() => {
    storageRef.getDownloadURL().then((url) => {
      uploadedImageEl.src = url;
    });
  });
});

admin.firestore().collection("users").doc("Philippseidel134@googlemail.com").set({
    roles: {
        alovelace: true,
        ghopper: true,
        eclarke: true
    }
});