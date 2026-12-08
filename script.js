function calculateMarks() {
    const english = document.getElementById('english').value;
    const maths = document.getElementById('maths').value;
    const science = document.getElementById('science').value;
    const biology = document.getElementById('biology').value;
    const chemistry = document.getElementById('chemistry').value;
    const physics = document.getElementById('physics').value;
    const total = english + maths + science + biology + chemistry + physics;
    const average = total / 6;
    document.getElementById('output').innerHTML = 'Total Marks: ' + total + 'Average Marks: ' + average;
}

function calculate() {

    let studentName = document.getElementById("name").value;

    alert("Welcome " + studentName);

}


function calculate() {

    let studentName = document.getElementById("name").value;

    alert("Welcome " + studentName);

}



function calculateMarks() {

    let name = document.getElementById("name").value;

    let totalMarks = Number(document.getElementById("input").value);

    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let science = Number(document.getElementById("science").value);
    let biology = Number(document.getElementById("biology").value);
    let chemistry = Number(document.getElementById("chemistry").value);
    let physics = Number(document.getElementById("physics").value);

    let obtainedMarks = english + maths + science +
                        biology + chemistry + physics;

    if (name === "" || totalMarks <= 0) {
        alert("Please enter your name and total marks!");
        return;
    }

    if (obtainedMarks > totalMarks) {
        alert("Obtained marks cannot exceed total marks!");
        return;
    }

    let percentage = (obtainedMarks / totalMarks) * 100;

    document.getElementById("result").innerHTML =
        "Student Name: " + name + "<br>" +
        "Obtained Marks: " + obtainedMarks + "<br>" +
        "Total Marks: " + totalMarks + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%";
}
