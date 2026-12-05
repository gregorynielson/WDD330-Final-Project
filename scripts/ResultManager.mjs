

export default class ResultManager {
    constructor() {
        this.accel = document.querySelector(".accel-res");
        this.brake = document.querySelector(".brake-res");
        this.corner = document.querySelector(".corner-res");
        this.consistent = document.querySelector(".consistent-res");
    }

    init() {
        this.getLocalStorage();
        this.fillDriverData();
        // this.fillCarData();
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
    }
}