const wrapper = document.querySelector(".wrapper"),
qrInput = wrapper.querySelector(".form input"),
generateBtn = wrapper.querySelector(".generate-btn"),
downloadBtn = wrapper.querySelector(".download-btn"),
qrImg = wrapper.querySelector(".qr-code img");

let preValue;

// Generate QR Code
generateBtn.addEventListener("click", () => {
    let qrValue = qrInput.value.trim();
    if(!qrValue || preValue === qrValue) return;
    preValue = qrValue;
    
    // Update button text
    generateBtn.querySelector("span").innerText = "Membuat QR Code...";
    generateBtn.style.pointerEvents = "none";
    
    // Generate QR Code with higher quality
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(qrValue)}`;
    
    qrImg.addEventListener("load", () => {
        wrapper.classList.add("active");
        generateBtn.querySelector("span").innerText = "Generate QR Code";
        generateBtn.style.pointerEvents = "auto";
    });
});

// Clear QR Code when input is empty
qrInput.addEventListener("keyup", () => {
    if(!qrInput.value.trim()) {
        wrapper.classList.remove("active");
        preValue = "";
    }
});

// Generate on Enter key
qrInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter") {
        generateBtn.click();
    }
});

// Download QR Code
downloadBtn.addEventListener("click", () => {
    if(!qrImg.src || qrImg.src === "") return;
    
    // Show downloading state
    const originalText = downloadBtn.querySelector("span").innerText;
    downloadBtn.querySelector("span").innerText = "Mengunduh...";
    downloadBtn.style.pointerEvents = "none";
    
    // Fetch and download the image
    fetch(qrImg.src)
        .then(response => response.blob())
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `qrcode-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            // Reset button state
            setTimeout(() => {
                downloadBtn.querySelector("span").innerText = originalText;
                downloadBtn.style.pointerEvents = "auto";
            }, 1000);
        })
        .catch(error => {
            console.error("Error downloading QR Code:", error);
            alert("Gagal mengunduh QR Code. Silakan coba lagi.");
            downloadBtn.querySelector("span").innerText = originalText;
            downloadBtn.style.pointerEvents = "auto";
        });
});

// Add some animations on page load
window.addEventListener("load", () => {
    qrInput.focus();
});
