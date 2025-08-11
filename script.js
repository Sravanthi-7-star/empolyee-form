 
 document.getElementById("employeeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let msg = document.createElement("div");
    msg.textContent = "✅ Form submitted successfully!";
    msg.style.background = "#28a745";
    msg.style.color = "white";
    msg.style.padding = "10px";
    msg.style.marginTop = "15px";
    msg.style.borderRadius = "5px";
    msg.style.textAlign = "center";

    this.appendChild(msg);

    setTimeout(() => {
        msg.remove();
        this.reset();
    }, 3000);
});
