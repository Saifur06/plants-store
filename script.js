function recommendPlant() {

    let sunlight = document.getElementById("sunlight").value;
    let care = document.getElementById("care").value;
    let pet = document.getElementById("pet").value;

    let plant = "";
    let image = "";

    if (sunlight == "Low" && care == "Easy" && pet == "Yes") {
        plant = "Spider Plant";
        image = "src/spider.jpg";
    }
    else if (sunlight == "Bright") {
        plant = "Cactus";
        image = "src/cactus.jpg";
    }
    else if (care == "Easy") {
        plant = "Snake Plant";
        image = "src/snake.jpg";
    }
    else {
        plant = "Monstera";
        image = "src/monstera.jpg";
    }

    document.getElementById("result").innerHTML =
    "Recommended Plant: " + plant;

    document.getElementById("plantImage").src = image;
    document.getElementById("plantImage").style.display = "block";
}

function showDateTime() {

    let now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleString();

}

showDateTime();

setInterval(showDateTime, 1000);