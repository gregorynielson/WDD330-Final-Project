import ApiManager from "./ApiManager.mjs";

const api = new ApiManager();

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
    }

    init() {
        this.getLocalStorage();
        this.fillDriverData();
        this.fillCarData();
        // this.fillTrackData();
        // this.fillLeaderboardData();
    }

    getLocalStorage() {
        this.setupData = JSON.parse(localStorage.getItem("simSetup"));
    }

    fillDriverData() {
        this.accel.textContent = this.setupData.driver.acceleration;
        this.brake.textContent = this.setupData.driver.braking;
        this.corner.textContent = this.setupData.driver.cornering;
        this.consistent.textContent = this.setupData.driver.consistency;
        this.name.textContent = this.setupData.driver.name;
    }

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
        }else if (this.setupData.car.compound == 2) {
            this.compound.textContent = "Medium";
        }else if (this.setupData.car.compound == 3) {
            this.compound.textContent = "Hard";
        }else {
            this.compound.textContent = "Wet";
        }
    }
}

api.getSession();