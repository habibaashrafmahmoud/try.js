function checkGrade() {
    let grade = Number(document.getElementById("grade").value);

    let result = document.getElementById("result");

    if (grade < 0 || grade > 100) {
        result.innerHTML = "Invalid Grade";
        result.style.color = "red"
    }

    else if (grade >= 90) {
        result.innerHTML = "Excellent";
        result.style.color = "green"
    }

    else if (grade >= 75) {
        result.innerHTML = "Very Good";
        result.style.color = "blue";
    }

    else if (grade >= 50) {
        result.innerHTML = "pass";
        result.style.color = "orange";

    }


    else {
        result.innerHTML = "Fail";
        result.style.color = "red";

    }

}