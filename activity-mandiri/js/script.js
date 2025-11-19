function fn_ValForm() {
    var sMsg = "";

    var nameField = document.getElementById("name").value;
    var emailField = document.getElementById("email").value;
    var messageField = document.getElementById("message").value;

    var emailRegex = /^[a-z0-9][a-z0-9_\.\-]{0,}[a-z0-9]@[a-z0-9][a-z0-9_\.\-]{0,}[a-z0-9]\.[a-z0-9]{2,4}$/;

    if (nameField == "") {
        sMsg += "\n* Anda belum mengisikan nama";
    }

    if (emailField == "") {
        sMsg += "\n* Anda belum mengisikan email";
    } else if (!emailRegex.test(emailField)) {
        sMsg += "\n* Format email tidak valid";
    }

    if (messageField == "") {
        sMsg += "\n* Anda belum mengisikan pesan";
    }

    if (sMsg != "") {
        alert("Peringatan:\n" + sMsg);
        return false;
    } else {
        return true;
    }
}
