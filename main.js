function convertDollar() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");



    if (dollar == "") {
        result.innerHTML = "Enter Data";
        return false;
    } else if (isNaN(dollar)) {
        result.innerHTML = "Enter number not text";
        return false;
    } else if (dollar < 0) {
        result.innerHTML = "Enter a positive number";
        return false;
    } else if (dollar == 0) {
        result.innerHTML = "Enter a positive number rather than 0";
        return false;
    } else {
        result.innerHTML = dollar * 55;
        return false;
    }

}