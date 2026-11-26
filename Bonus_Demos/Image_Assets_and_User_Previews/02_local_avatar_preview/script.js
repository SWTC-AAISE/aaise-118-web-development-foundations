const MAX_FILE_SIZE = 4 * 1024 * 1024;
const DEFAULT_AVATAR_PATH = "assets/images/default-avatar.webp";

const fileInput = document.querySelector("#avatar-file");
const preview = document.querySelector("#avatar-preview");
const clearButton = document.querySelector("#clear-preview");
const status = document.querySelector("#preview-status");

let currentObjectUrl = null;

const revokeCurrentObjectUrl = () => {
  if (!currentObjectUrl) {
    return;
  }

  URL.revokeObjectURL(currentObjectUrl);
  currentObjectUrl = null;
};

const showStatus = (message, isError = false) => {
  status.textContent = message;
  status.classList.toggle("is-error", isError);
};

const restoreDefaultAvatar = () => {
  revokeCurrentObjectUrl();
  preview.src = DEFAULT_AVATAR_PATH;
  preview.alt = "Default profile avatar preview";
  fileInput.value = "";
  clearButton.disabled = true;
  showStatus("Default avatar displayed. No file has been selected.");
};

const validateImage = (file) => {
  if (!file.type.startsWith("image/")) {
    return "Choose an image file such as PNG, JPEG, WebP, or GIF.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Choose an image smaller than 4 MB.";
  }

  return "";
};

fileInput.addEventListener("change", () => {
  const [file] = fileInput.files;

  if (!file) {
    restoreDefaultAvatar();
    return;
  }

  const validationMessage = validateImage(file);

  if (validationMessage) {
    fileInput.value = "";
    showStatus(validationMessage, true);
    return;
  }

  revokeCurrentObjectUrl();
  currentObjectUrl = URL.createObjectURL(file);

  preview.src = currentObjectUrl;
  preview.alt = `Temporary preview of ${file.name}`;
  clearButton.disabled = false;
  showStatus(`${file.name} is previewed locally. It has not been uploaded or saved.`);
});

clearButton.addEventListener("click", restoreDefaultAvatar);
window.addEventListener("beforeunload", revokeCurrentObjectUrl);
