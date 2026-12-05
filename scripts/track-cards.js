

const container = document.getElementById("track-cards");

function createTrackCard() {
    
    let card = document.createElement("div");
    let trackName = document.createElement("h2");
    let trackImg = document.createElement("img");
    let location = document.createElement("p");
    let length = document.createElement("p");
    let recordLabel = document.createElement("h3");
    let recordDriver = document.createElement("p");
    let recordTime = document.createElement("p");

    trackName.textContent = "Test";
    trackImg.src = "/images/track-maps/brazil.AVIF";
    trackImg.alt = `${trackName} circuit map`;
    location.textContent = "test";
    length.textContent = "123 km";
    recordLabel.textContent = "Lap Record:"
    recordDriver.textContent = "test driver";
    recordTime.textContent = "1:23.456";

    card.appendChild(trackName);
    card.appendChild(trackImg);
    card.appendChild(location);
    card.appendChild(length);
    card.appendChild(recordLabel);
    card.appendChild(recordDriver);
    card.appendChild(recordTime);

    return card;
}

container.appendChild(createTrackCard());