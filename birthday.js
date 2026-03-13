function startSurprise() {

    document.getElementById("start").style.display = "none";
    document.getElementById("party").style.display = "block";

}

function showCake() {

    document.getElementById("party").style.display = "none";
    document.getElementById("cakeSection").style.display = "block";

}

function blowCandles() {

    document.getElementById("music").play();

    document.getElementById("cakeSection").style.display = "none";
    document.getElementById("envelopeSection").style.display = "block";

}

function openEnvelope() {

    document.getElementById("envelopeSection").style.display = "none";
    document.getElementById("cardSection").style.display = "block";

}

function showGift() {

    document.getElementById("cardSection").style.display = "none";
    document.getElementById("giftSection").style.display = "block";

}

function openGift() {

    document.getElementById("giftText").style.display = "block";

}