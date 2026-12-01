const images = ["sample1.png", "sample2.png", "sample3.png"];
const day = Math.floor(Date.now() / 86400000);
const pick = Math.floor(Math.abs(Math.sin(day)) * 1000) % images.length;

document.getElementById("dailyimage").src = images[pick];
