document.getElementById("contactForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();
      const errorBox = document.getElementById("errorBox");

      let errors = [];

      if (!firstName) errors.push("First Name");
      if (!lastName) errors.push("Last Name");
      if (!email) errors.push("Email");
      if (!phone) errors.push("Phone Number");
      if (!subject) errors.push("Subject");
      if (!message) errors.push("Message");

      if (errors.length > 0) {
        errorBox.style.display = "block";
        errorBox.innerText = "The following fields are required: " + errors.join(", ");
        return;
      }

      if (!/^\d{8}$/.test(phone)) {
        errorBox.style.display = "block";
        errorBox.innerText = "Phone number must be exactly 8 digits.";
        return;
      }

      errorBox.style.display = "none";
      alert("Message sent successfully!");
      document.getElementById("contactForm").reset();
    });