/* ==========================================================
   TodoKit - Compress PDF
   compress.js
========================================================== */



/* ==========================================================
   DOM ELEMENTS
========================================================== */

const dropZone = document.getElementById("drop-zone");

const uploadInput = document.getElementById("pdf-upload");

const fileCard = document.getElementById("file-card");

const fileName = document.getElementById("file-name");

const fileSize = document.getElementById("file-size");

const removeButton = document.getElementById("remove-file");

const slider = document.getElementById("target-slider");

const sliderValue = document.getElementById("slider-value");

const originalSize = document.getElementById("original-size");

const estimateOriginal = document.getElementById("estimate-original");

const estimateTarget = document.getElementById("estimate-target");

const estimatePercent = document.getElementById("estimate-percent");

const maxSize = document.getElementById("max-size");



let uploadedFile = null;



/* ==========================================================
   DRAG & DROP EVENTS
========================================================== */

dropZone.addEventListener("dragover", (event) => {

    event.preventDefault();

    dropZone.classList.add("dragover");

});



dropZone.addEventListener("dragleave", () => {

    dropZone.classList.remove("dragover");

});



dropZone.addEventListener("drop", (event) => {

    event.preventDefault();

    dropZone.classList.remove("dragover");

    const files = event.dataTransfer.files;

    if (files.length > 0) {

        handleFile(files[0]);

    }

});



dropZone.addEventListener("click", () => {

    uploadInput.click();

});



uploadInput.addEventListener("change", (event) => {

    if (event.target.files.length > 0) {

        handleFile(event.target.files[0]);

    }

});



/* ==========================================================
   HANDLE FILE
========================================================== */

function handleFile(file) {

    if (file.type !== "application/pdf") {

        alert("Please upload a PDF file.");

        return;

    }

    uploadedFile = file;

    showFile(file);

}



/* ==========================================================
   SHOW FILE INFO
========================================================== */

function showFile(file) {

    fileCard.classList.remove("hidden");



    fileName.textContent = file.name;



    const sizeMB = file.size / (1024 * 1024);



    fileSize.textContent = sizeMB.toFixed(2) + " MB";



    originalSize.textContent = sizeMB.toFixed(2) + " MB";



    estimateOriginal.textContent = sizeMB.toFixed(2) + " MB";



    slider.max = Math.ceil(sizeMB);

    slider.value = Math.max(1, Math.floor(sizeMB / 2));



    maxSize.textContent = Math.ceil(sizeMB) + " MB";



    updateEstimate();

}



/* ==========================================================
   REMOVE FILE
========================================================== */

removeButton.addEventListener("click", () => {

    uploadedFile = null;

    uploadInput.value = "";

    fileCard.classList.add("hidden");

});
/* ==========================================================
   UPDATE COMPRESSION ESTIMATE
========================================================== */

function updateEstimate() {

    if (!uploadedFile) return;

    const original = uploadedFile.size / (1024 * 1024);

    const target = Number(slider.value);

    sliderValue.textContent = target + " MB";

    estimateTarget.textContent = target + " MB";

    const reduction = Math.max(
        0,
        ((original - target) / original) * 100
    );

    estimatePercent.textContent =
        reduction.toFixed(0) + "%";

}



/* ==========================================================
   SLIDER EVENTS
========================================================== */

slider.addEventListener("input", () => {

    updateEstimate();

});



/* ==========================================================
   COMPRESSION MODE
========================================================== */

const modeCards = document.querySelectorAll(".mode-card");

const modeInputs = document.querySelectorAll(
    "input[name='mode']"
);

let compressionMode = "balanced";



modeCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        modeCards.forEach((c) => {

            c.classList.remove("active");

        });

        card.classList.add("active");

        modeInputs[index].checked = true;

        compressionMode = modeInputs[index].value;

    });

});



/* ==========================================================
   FORMAT SLIDER LABELS
========================================================== */

function updateSliderLabels() {

    sliderValue.textContent =
        slider.value + " MB";

    estimateTarget.textContent =
        slider.value + " MB";

}

slider.addEventListener("input", updateSliderLabels);



/* ==========================================================
   INITIALIZE
========================================================== */

updateSliderLabels();
/* ==========================================================
   DOM ELEMENTS
========================================================== */

const compressButton = document.getElementById("compress-btn");

const progressCard = document.getElementById("progress-card");

const progressFill = document.getElementById("progress-fill");

const progressText = document.getElementById("progress-text");

const loadingOverlay = document.getElementById("loading-overlay");

const resultCard = document.getElementById("result-card");

const beforeSize = document.getElementById("before-size");

const afterSize = document.getElementById("after-size");

const savedPercent = document.getElementById("saved-percent");

const downloadButton = document.getElementById("download-btn");

let compressedBlob = null;



/* ==========================================================
   COMPRESS BUTTON
========================================================== */

compressButton.addEventListener("click", async () => {

    if (!uploadedFile) {

        alert("Please upload a PDF first.");

        return;

    }

    await compressPDF();

});



/* ==========================================================
   COMPRESS PDF
========================================================== */

async function compressPDF() {

    loadingOverlay.classList.remove("hidden");

    progressCard.classList.remove("hidden");

    resultCard.classList.add("hidden");



    animateProgress();



    const formData = new FormData();

    formData.append("pdf", uploadedFile);

    formData.append("targetSize", slider.value);

    formData.append("mode", compressionMode);



    try {

        const response = await fetch(

            "http://localhost:3000/api/compress",

            {

                method: "POST",

                body: formData

            }

        );



        if (!response.ok) {

            throw new Error("Compression failed.");

        }



        compressedBlob = await response.blob();



        loadingOverlay.classList.add("hidden");



        progressFill.style.width = "100%";



        progressText.textContent =

            "Compression Complete";



        showResult();

    }

    catch (error) {

        loadingOverlay.classList.add("hidden");



        progressCard.classList.add("hidden");



        alert(error.message);

    }

}



/* ==========================================================
   PROGRESS ANIMATION
========================================================== */

function animateProgress() {

    progressFill.style.width = "0%";



    let progress = 0;



    const timer = setInterval(() => {

        progress += 2;



        progressFill.style.width = progress + "%";



        if (progress >= 90) {

            clearInterval(timer);

        }

    }, 80);

}
/* ==========================================================
   SHOW RESULT
========================================================== */

function showResult() {

    progressCard.classList.add("hidden");

    resultCard.classList.remove("hidden");



    const originalMB = uploadedFile.size / (1024 * 1024);

    const compressedMB = compressedBlob.size / (1024 * 1024);



    beforeSize.textContent =

        originalMB.toFixed(2) + " MB";



    afterSize.textContent =

        compressedMB.toFixed(2) + " MB";



    const reduction =

        ((originalMB - compressedMB) / originalMB) * 100;



    savedPercent.textContent =

        reduction.toFixed(1) + "%";



    showToast(

        "PDF compressed successfully!"

    );

}





/* ==========================================================
   DOWNLOAD
========================================================== */

downloadButton.addEventListener("click", () => {

    if (!compressedBlob) return;



    const url =

        URL.createObjectURL(compressedBlob);



    const link =

        document.createElement("a");



    link.href = url;



    link.download =

        "compressed.pdf";



    document.body.appendChild(link);



    link.click();



    link.remove();



    URL.revokeObjectURL(url);

});





/* ==========================================================
   TOAST
========================================================== */

const toast =

    document.getElementById("toast");



function showToast(message) {

    toast.textContent = message;

    toast.classList.remove("hidden");



    setTimeout(() => {

        toast.classList.add("hidden");

    }, 3000);

}





/* ==========================================================
   RESET TOOL
========================================================== */

function resetTool() {

    uploadedFile = null;

    compressedBlob = null;



    uploadInput.value = "";



    fileCard.classList.add("hidden");



    progressCard.classList.add("hidden");



    resultCard.classList.add("hidden");



    progressFill.style.width = "0%";



    slider.value = 10;



    sliderValue.textContent =

        "10 MB";



    estimateTarget.textContent =

        "10 MB";



    estimatePercent.textContent =

        "0%";

}





/* ==========================================================
   OPTIONAL RESET BUTTON
========================================================== */

const resetButton =

    document.getElementById("reset-btn");



if (resetButton) {

    resetButton.addEventListener(

        "click",

        resetTool

    );

}





/* ==========================================================
   PAGE INITIALIZATION
========================================================== */

window.addEventListener("load", () => {

    progressCard.classList.add("hidden");

    resultCard.classList.add("hidden");

    loadingOverlay.classList.add("hidden");



    sliderValue.textContent =

        slider.value + " MB";

});