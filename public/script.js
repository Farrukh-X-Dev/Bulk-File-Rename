//  <!-- Script for Status Message and Drag And Drop Feature:-
const dropzone = document.getElementById("dropzone");
const folderInput = document.getElementById("folderInput");
const submitBtn = document.getElementById("submitBtn");
const statusMessage = document.getElementById("statusMessage");
// Function to handle file selection or drop
function handleFiles(files) {
  if (files.length > 0) {
    submitBtn.disabled = false;
    statusMessage.classList.remove("hidden");
    const firstFilePath = files[0].webkitRelativePath || files[0].name;
    const folderName = firstFilePath.split("/")[0];
    statusMessage.textContent = `Folder "${folderName}" uploaded successfully!`;
    
    setTimeout(() => {
    statusMessage.classList.add("hidden");  
    }, 40 * 1000);
  } else if (files.length == 0) {
    alert(`The folder you tried to upload is empty.`);
  }  
}  
// Event listener for file input change
folderInput.addEventListener("change", (e) => {
  handleFiles(e.target.files);
});  
// Drag-and-drop color functionality
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("bg-green-100");
});  

dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("bg-green-100");
});  

dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("bg-green-100");
  handleFiles(e.dataTransfer.files);
  return  Ffiles=e.dataTransfer.files

});  

//
document.addEventListener("DOMContentLoaded", function() {
  const folderInput = document.getElementById("folderInput");
  const submitBtn = document.getElementById("submitBtn");
  const uploadForm = document.getElementById("uploadForm");
  const statusMessage = document.getElementById("statusMessage");

  // Enable submit button when files are selected
  folderInput.addEventListener("change", function() {
    if (folderInput.files.length > 0) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  });

  // Handle form submission
  uploadForm.addEventListener("submit", function(event) {
    if (folderInput.files.length === 0) {
      event.preventDefault();
      alert("Please select a folder to upload.");
    }
  });

  // Optional: Display the uploaded folder name after submission
  uploadForm.addEventListener("submit", function() {
    if (folderInput.files.length > 0) {
      const firstFilePath = folderInput.files[0].webkitRelativePath || folderInput.files[0].name;
      const folderName = firstFilePath.split('/')[0];
      statusMessage.textContent = `Folder "${folderName}" uploaded successfully!`;
      statusMessage.classList.remove("hidden");
    }
  });
});

