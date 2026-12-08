// JavaScript for handling the resume download button click event.
document.addEventListener('DOMContentLoaded', function () {
    var printButton = document.getElementById('printResumeButton');

    if (printButton) {
        printButton.addEventListener('click', function () {
            window.print();
        });
    }
});