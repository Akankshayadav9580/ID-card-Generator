
const form = document.getElementById("idForm");

const fields = {
    name: "previewName",
    designation: "previewDesignation",
    employeeId: "previewId",
    department: "previewDepartment",
    company: "previewCompany",
    email: "previewEmail",
    phone: "previewPhone",
    blood: "previewBlood",
    expiryDate: "previewExpiry"
};

let photoData = "";

// Format date
function formatDate(value) {
    if (!value) return "—";

    const date = new Date(value + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// Update card
function generateCard() {

    Object.entries(fields).forEach(([inputId, previewId]) => {

        const input = document.getElementById(inputId);
        const preview = document.getElementById(previewId);

        if (inputId === "expiryDate") {
            preview.textContent = formatDate(input.value);
        } else {
            preview.textContent = input.value.trim() || "—";
        }

    });

    document.getElementById("status").textContent =
        "ID Card generated successfully!";
}

// Live preview
Object.keys(fields).forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
        generateCard();
    });
});

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.reportValidity()) return;

    generateCard();
});

// Photo upload
document.getElementById("photo").addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        this.value = "";
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        alert("Image size must be less than 8 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        photoData = e.target.result;

        const image = document.getElementById("previewPhoto");

        image.src = photoData;
        image.style.display = "block";

        document.getElementById("photoPlaceholder").style.display = "none";

    };

    reader.readAsDataURL(file);

});

// Theme change
document.getElementById("theme").addEventListener("change", function() {

    const card = document.getElementById("idCard");

    card.classList.remove("green", "purple", "light");

    if (this.value !== "blue") {
        card.classList.add(this.value);
    }

});

// Reset form
document.getElementById("resetBtn").addEventListener("click", function() {

    setTimeout(() => {

        photoData = "";

        const image = document.getElementById("previewPhoto");

        image.src = "";
        image.style.display = "none";

        document.getElementById("photoPlaceholder").style.display = "block";

        document.getElementById("idCard").classList.remove(
            "green", "purple", "light"
        );

        document.getElementById("status").textContent = "";

        generateCard();

    }, 0);

});

// Download PNG
document.getElementById("downloadBtn").addEventListener("click", async function() {

    const button = this;

    button.disabled = true;
    button.textContent = "Preparing...";

    try {

        const card = document.getElementById("idCard");

        const canvas = await html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: null
        });

        const link = document.createElement("a");

        const name = document.getElementById("name").value.trim()
            .replace(/[^a-z0-9]+/gi, "-") || "ID-Card";

        link.download = name + ".png";
        link.href = canvas.toDataURL("image/png");

        link.click();

        document.getElementById("status").textContent =
            "ID Card downloaded successfully!";

    } catch (error) {

        console.error(error);

        document.getElementById("status").textContent =
            "Download failed. Please try again.";

    } finally {

        button.disabled = false;
        button.textContent = "⬇ Download PNG";

    }

});

// Print / Save PDF
document.getElementById("printBtn").addEventListener("click", function() {

    window.print();

});
