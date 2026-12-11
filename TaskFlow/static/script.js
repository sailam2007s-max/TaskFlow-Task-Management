document.addEventListener("DOMContentLoaded", function () {

    const progressBar = document.querySelector(".progress-fill");

    if (progressBar) {
        const progress = Number(progressBar.dataset.progress) || 0;
        progressBar.style.width = progress + "%";
    }

    console.log("TaskFlow loaded successfully!");

});