const images = ["sample1.png", "sample2.png", "sample3.png"];
document.getElementById("dailyimage").src = images[Math.floor(Math.random() * images.length)];
