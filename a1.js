window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendMilliseconds = document.getElementById("milliseconds");
    var appendSeconds = document.getElementById("seconds");
    var buttonStart = document.getElementById("button-start");
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-reset");
    var Interval;

    buttonStart.onclick = function() {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    };

    buttonStop.onclick = function() {
        clearInterval(Interval);
    };

    buttonReset.onclick = function() {
        clearInterval(Interval);
        milliseconds = 0;
        seconds = 0;
        appendMilliseconds.innerHTML = "00";
        appendSeconds.innerHTML = "00";
    };

function startTimer() {
        milliseconds++;

        if (milliseconds < 10) {
            appendMilliseconds.innerHTML = "0" + milliseconds;
        } else {
            appendMilliseconds.innerHTML = milliseconds;
        }

        if (milliseconds > 99) {
            seconds++;
            milliseconds = 0;

            appendMilliseconds.innerHTML = "00";

            if (seconds < 10) {
                appendSeconds.innerHTML = "0" + seconds;
            } else {
                appendSeconds.innerHTML = seconds;
            }
        }
    }
};