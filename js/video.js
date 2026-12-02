var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video = document.querySelector("#player1");
	console.log(video);
	video.autoplay = false;
	video.loop = false;
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play the video");
	video.play();
    document.querySelector("#volume").innerHTML = document.querySelector("#slider").value + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause the video");
	video.pause();
});

document.querySelector("#vintage").addEventListener("click", function() {
	console.log("Old school style video");
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
    console.log("Original style video");
    video.classList.remove("oldSchool");
});

document.querySelector("#slower").addEventListener("click", function() {
    console.log("Slow down video");
    video.playbackRate = video.playbackRate * 0.9;
    console.log(video.playbackRate);
});


document.querySelector("#faster").addEventListener("click", function() {
    console.log("Make video faster");
    video.playbackRate = video.playbackRate / 0.9;
    console.log(video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
    console.log("Skip by 10 seconds");
    if (video.currentTime + 10 > video.duration) {
        video.currentTime = 0;
    } else {
        video.currentTime = video.currentTime + 10;
    }
    console.log(video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
    if (video.muted === false) {
        video.muted = true;
        document.querySelector("#mute").innerHTML = "Unmute";
    } else {
        video.muted = false;
        document.querySelector("#mute").innerHTML = "Mute";
    }
});

document.querySelector("#slider").addEventListener("change", function() {
    video.volume = document.querySelector("#slider").value / 100;
    console.log(document.querySelector("#slider").value);
    document.querySelector("#volume").innerHTML = document.querySelector("#slider").value + "%";
});

