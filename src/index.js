import JsBarcode from 'jsbarcode';

// Initialize with a default barcode
let currentBarcodeValue = '';

// Function to generate barcode and convert to base64
function generateBarcodeBase64(value, scriptName = 'ProcessBarcode') {
  if (!value || value.trim() === '') {
    console.log('No barcode value provided');
    return null;
  }

  try {
    // Create a canvas element to generate the barcode
    const canvas = document.createElement('canvas');
    
    // Generate barcode on canvas
    JsBarcode(canvas, value, {
      format: 'CODE128',
      width: 2,
      height: 100,
      displayValue: false,
      margin: 10
    });

    // Convert canvas to base64
    const base64 = canvas.toDataURL('image/png');
    currentBarcodeValue = value;
    
    // Call FileMaker script with base64 parameter
    if (window.FileMaker) {
      let build = {};
      build.base64 = base64;
      build.mode = 'result';
      window.FileMaker.PerformScript(scriptName, JSON.stringify(build));
    } else {
      console.log('FileMaker object not available. Base64:', base64);
    }
    
    return base64;
  } catch (error) {
    console.error('Error generating barcode:', error);
    return null;
  }
}

// Expose function to window for FileMaker to call
window.setBarcode = function(value, scriptName) {
  return generateBarcodeBase64(value, scriptName);
};

// Expose function to get current barcode value
window.getBarcode = function() {
  return currentBarcodeValue;
};

console.log('Barcode interface ready. Use window.setBarcode(value, scriptName) to generate and send barcode to FileMaker.');