import ApiManager from "./ApiManager.mjs";

const api = new ApiManager();

export default class TrackManager {
    constructor() {
        this.container = document.getElementById("track-cards");
        
    }

    // calls api in order to get the track name and lap time, then creates a card for each track to display

    async init() {
        try {
            const data = await api.getLapTime();
            
            data.forEach((track) => {
                this.container.appendChild(this.createTrackCard(track));
            });
        } catch (error) {
            console.error(error);
        }
        
    }

    // creates a card and fills it with the information and appends it to the page

    createTrackCard(data) {

        const card = document.createElement("div");
        const trackName = document.createElement("h2");
        const trackImg = document.createElement("img");
        const location = document.createElement("p");
        const recordLabel = document.createElement("h3");
        const recordDriver = document.createElement("p");
        const recordTime = document.createElement("p");

        trackName.textContent = data.Circuit.Location.country;
        trackImg.src = `/WDD330-Final-Project/images/track-maps/${data.Circuit.circuitId}.AVIF`;
        
        trackImg.alt = `${trackName} circuit map`;
        location.textContent = data.Circuit.circuitName;
        recordLabel.textContent = "Fastest Lap:"
        recordDriver.textContent = `${data.QualifyingResults[0].Driver.givenName} ${data.QualifyingResults[0].Driver.familyName}`;
        recordTime.textContent = data.QualifyingResults[0].Q3 === "" 
            ? "1:26.204" 
            : data.QualifyingResults[0].Q3;

        card.appendChild(trackName);
        card.appendChild(trackImg);
        card.appendChild(location);
        card.appendChild(recordLabel);
        card.appendChild(recordDriver);
        card.appendChild(recordTime);

        return card;
    }    

}