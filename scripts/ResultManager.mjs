import ApiManager from "./ApiManager.mjs";
import LeaderManager from "./LeaderManager.mjs";
import SimulationManager from "./SimulationManager.mjs";
import { sessionKeyToPhoto, sessionKeyToTrack, sessionKeyToName } from "./utility.mjs";

const api = new ApiManager();

const leader = new LeaderManager();

export default class ResultManager {
    constructor() {
        this.accel = document.querySelector(".accel-res");
        this.brake = document.querySelector(".brake-res");
        this.corner = document.querySelector(".corner-res");
        this.consistent = document.querySelector(".consistent-res");
        this.name = document.querySelector(".name-res");
        this.fwing = document.querySelector(".fwing-res");
        this.rwing = document.querySelector(".rwing-res");
        this.fsuspension = document.querySelector(".fsusp-res");
        this.rsuspension = document.querySelector(".rsusp-res");
        this.height = document.querySelector(".height-res");
        this.fpressure = document.querySelector(".fpress-res");
        this.rpressure = document.querySelector(".rpress-res");
        this.compound = document.querySelector(".compound-res");
        this.trackName = document.querySelector(".track-name");
        this.trackImg = document.getElementById("track-img");
        this.sessionKey = "";
        this.sector1 = document.querySelector(".sector1");
        this.sector2 = document.querySelector(".sector2");
        this.sector3 = document.querySelector(".sector3");
        this.lapTime = document.querySelector(".lap-time");
        this.diffTime = document.querySelector(".diff-time");
    }

    // gets local storage information and displays it on the page for user to see, also calculates final lap time based on user selected stats

    async init() {
        this.getLocalStorage();
        
        this.fillDriverData();
        this.fillCarData();
        this.fillTrackData();
        await leader.displayLittleLeaderboard(this.sessionKey);
        
        const sim = new SimulationManager(this.setupData);
        this.timeAdj = await sim.init();
        this.fillLapTimeData(this.timeAdj);
    }

    // gets information from local storasge

    getLocalStorage() {
        this.setupData = JSON.parse(localStorage.getItem("simSetup"));
    }

    // fills driver data on webpage from local storage

    fillDriverData() {
        this.accel.textContent = this.setupData.driver.acceleration;
        this.brake.textContent = this.setupData.driver.braking;
        this.corner.textContent = this.setupData.driver.cornering;
        this.consistent.textContent = this.setupData.driver.consistency;
        this.name.textContent = this.setupData.driver.name;
    }

    // fills car data on webpage from local storage

    fillCarData() {
        this.fwing.textContent = this.setupData.car.fwing;
        this.rwing.textContent = this.setupData.car.rwing;
        this.fsuspension.textContent = this.setupData.car.fsuspension;
        this.rsuspension.textContent = this.setupData.car.rsuspension;
        this.height.textContent = this.setupData.car.height;
        this.fpressure.textContent = this.setupData.car.fpressure;
        this.rpressure.textContent = this.setupData.car.rpressure;
        if (this.setupData.car.compound == 1) {
            this.compound.textContent = "Soft";
        } else if (this.setupData.car.compound == 2) {
            this.compound.textContent = "Medium";
        } else if (this.setupData.car.compound == 3) {
            this.compound.textContent = "Hard";
        } else {
            this.compound.textContent = "Wet";
        }
    }

    // fills track information on webpage from local storage and adds a picture

    async fillTrackData() {
        this.sessionKey = this.setupData.track.track;
        const name = await sessionKeyToName(this.sessionKey);
        this.trackName.textContent = name;
        const image = await sessionKeyToPhoto(this.sessionKey);
        
        this.trackImg.src = `images/track-maps/${image}.AVIF`;

    }

    // fills timing data on webpage from simulation, adds color to reflect how close to target

    async fillLapTimeData(time) {
        const data = await api.getSimLap(this.sessionKey);
        let sectOne = Math.round((data[0].duration_sector_1 + time) * 1000) / 1000;
        let sectTwo = Math.round((data[0].duration_sector_2 + time) * 1000) / 1000;
        let sectThree = Math.round((data[0].duration_sector_3 + time) * 1000) / 1000;
        this.finalTime = Math.round((data[0].duration_sector_1 + data[0].duration_sector_2 + data[0].duration_sector_3) * 1000) / 1000;
        this.sector1.textContent = sectOne;
        this.sector2.textContent = sectTwo;
        this.sector3.textContent = sectThree;

        
        const percent = time / data[0].duration_sector_3;
        

        const timeInSec = sectOne + sectTwo + sectThree;
        const minutes = Math.floor(timeInSec / 60);
        const seconds = (timeInSec % 60).toFixed(3);
        this.lapTime.textContent = `${minutes}:${seconds.padStart(6, "0")}`;

        const diff = (timeInSec - this.finalTime).toFixed(3);
        this.diffTime.textContent = `+ ${diff}`;

        if (time / data[0].duration_sector_1 >= 0.025) {
            this.sector1.style.color = "rgb(208, 12, 12)";
        }
        if (time / data[0].duration_sector_2 >= 0.025) {
            this.sector2.style.color = "rgb(208, 12, 12)";
        }
        if (time / data[0].duration_sector_3 >= 0.025) {
            this.sector3.style.color = "rgb(208, 12, 12)";
        }
        if (time / this.finalTime >= 0.025) {
            this.lapTime.style.color = "rgb(208, 12, 12)";
            this.diffTime.style.color = "rgb(208, 12, 12)";
        }


        if (time / data[0].duration_sector_1 > 0.015 && time / data[0].duration_sector_1 < 0.025) {
            this.sector1.style.color = "rgb(224, 224, 34)";
        }
        if (time / data[0].duration_sector_2 > 0.015 && time / data[0].duration_sector_2 < 0.025) {
            this.sector2.style.color = "rgb(224, 224, 34)";
        }
        if (time / data[0].duration_sector_3 > 0.015 && time / data[0].duration_sector_3 < 0.025) {
            this.sector3.style.color = "rgb(224, 224, 34)";
        }
        if (time / this.finalTime > 0.015 && time / this.finalTime < 0.025) {
            this.lapTime.style.color = "rgb(224, 224, 34)";
            this.diffTime.style.color = "rgb(224, 224, 34)";
        }


        if (time / data[0].duration_sector_1 > 0.005 && time / data[0].duration_sector_1 <= 0.015) {
            this.sector1.style.color = "rgb(29, 158, 29)";
        }
        if (time / data[0].duration_sector_2 > 0.005 && time / data[0].duration_sector_2 <= 0.015) {
            this.sector2.style.color = "rgb(29, 158, 29)";
        }
        if (time / data[0].duration_sector_3 > 0.005 && time / data[0].duration_sector_3 <= 0.015) {
            this.sector3.style.color = "rgb(29, 158, 29)";
        }
        if (time / this.finalTime > 0.005 && time / this.finalTime <= 0.015) {
            this.lapTime.style.color = "rgb(29, 158, 29)";
            this.diffTime.style.color = "rgb(29, 158, 29)";
        }


        if (time / data[0].duration_sector_1 <= 0.005) {
            this.sector1.style.color = "rgb(229, 57, 229)";
        }
        if (time / data[0].duration_sector_2 <= 0.005) {
            this.sector2.style.color = "rgb(229, 57, 229)";
        }
        if (time / data[0].duration_sector_3 <= 0.005) {
            this.sector3.style.color = "rgb(229, 57, 229)";
        }
        if (time / this.finalTime <= 0.005) {
            this.lapTime.style.color = "rgb(229, 57, 229)";
            this.diffTime.style.color = "rgb(229, 57, 229)";
        }

    }
}
