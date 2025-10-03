const express = require('express');
const fileUpload = require('express-fileupload');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
const app = express();

app.use(express.static('public'));
app.use(fileUpload());

// Endpoint to handle folder upload
app.post('/upload', async (req, res) => {
  if (!req.files || !req.files.files || req.body.baseName === "") {
    return res.status(400).send('No files were uploaded or base name is missing.');
  }

  const files = req.files.files; // This is an array of files from the folder
  const baseName = req.body.baseName;

  // Create a temporary directory to store renamed files
  const tempDir = path.join(__dirname, 'temp');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir);
  }

  // Rename files and move them to the temporary directory
  const renamedFiles = [];
  const extensionCount = {}; // To keep track of duplicate extensions
  files.forEach((file) => {
    const ext = path.extname(file.name);
    if (!extensionCount[ext]) {
      extensionCount[ext] = 1;
    } else {
      extensionCount[ext]++;
    }

    const newFileName = `${baseName}${extensionCount[ext]}${ext}`;
    const newFilePath = path.join(tempDir, newFileName);
    file.mv(newFilePath);
    renamedFiles.push(newFilePath);
  });

  // Create a zip archive
  const zipFilePath = path.join(__dirname, `${baseName}.zip`);
  const output = fs.createWriteStream(zipFilePath);
  const archive = archiver('zip', {
    zlib: { level: 9 } // Compression level
  });

  output.on('close', () => {
    // Send the zip file for download
    res.download(zipFilePath, `${baseName}.zip`, (err) => {
      if (err) {
        console.error('Error sending file:', err);
      }

      // Clean up: remove the zip file and temporary directory
      fs.rmSync(zipFilePath);
      fs.rmSync(tempDir, { recursive: true, force: true });
    });
  });

  archive.on('error', (err) => {
    throw err;
  });

  archive.pipe(output);

  // Append renamed files to the archive
  renamedFiles.forEach((filePath) => {
    archive.file(filePath, { name: path.basename(filePath) });
  });

  archive.finalize();
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port http://localhost:${PORT}`);
});
