async function generateImage() {
  const promptInput = document.getElementById('prompt');
  const sizeSelect = document.getElementById('sizeSelect');
  const generateBtn = document.getElementById('generateBtn');
  const loading = document.getElementById('loading');
  const imageElement = document.getElementById('generatedImage');
  const errorElement = document.getElementById('error');

  const prompt = promptInput.value.trim();
  const size = sizeSelect.value;

  if (!prompt) {
    showError('Please enter a description for the image you want to generate');
    return;
  }

  // Reset UI
  generateBtn.disabled = true;
  loading.classList.add('active');
  imageElement.style.display = 'none';
  errorElement.classList.remove('active');

  try {
    const result = await window.api.generateImage(prompt, size);

    if (result.success) {
      imageElement.src = result.image;
      imageElement.style.display = 'block';
    } else {
      showError(result.error || 'Failed to generate image. Please try again.');
    }
  } catch (error) {
    showError('An error occurred: ' + error.message);
  } finally {
    loading.classList.remove('active');
    generateBtn.disabled = false;
  }
}

function showError(message) {
  const errorElement = document.getElementById('error');
  errorElement.textContent = message;
  errorElement.classList.add('active');
}

// Allow Enter key to generate (Ctrl+Enter for textarea)
document.getElementById('prompt').addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    generateImage();
  }
});