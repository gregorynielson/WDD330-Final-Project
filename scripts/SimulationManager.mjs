
import { sessionKeyToPhoto } from "./utility.mjs";



export default class SimulationManager {
    constructor(setupData) {

        console.log("received setup data", setupData);
        this.setupData = setupData;
        this.key = "";
        // this.sector1 = document.querySelector(".sector1");
        // this.sector2 = document.querySelector(".sector2");
        // this.sector3 = document.querySelector(".sector3");
        // this.lapTime = document.querySelector(".lap-time");
    }

    async init() {
        this.key = this.setupData.track.track;
        this.ideal = await this.getIdealStats(this.key);

        // if statement to run dry vs wet compareStats function
        if (this.setupData.track.condition == 1) {
            this.timeAdj = this.compareStatsDry();
        } else {
            this.timeAdj = this.compareStatsWet();
        }
        return this.timeAdj;

    }

    async getIdealStats(key) {
        const response = await fetch("./json/ideal-setups.json");
        const data = await response.json();
        const track = await sessionKeyToPhoto(key);
        const idealData = data[track];
        console.log("ideal: ", idealData);
        return idealData;
    }

    getLocalStorage() {
        this.setupData = JSON.parse(localStorage.getItem("simSetup"));
    }

    compareStatsDry() {
        let lapTime = 0;

        this.fPressChange = Math.abs(this.ideal.dry.frontPressure - this.setupData.car.fpressure);
        this.rPressChange = Math.abs(this.ideal.dry.rearPressure - this.setupData.car.rpressure);
        this.fSusChange = Math.abs(this.ideal.dry.frontSuspension - this.setupData.car.fsuspension);
        this.rSusChange = Math.abs(this.ideal.dry.rearSuspension - this.setupData.car.rsuspension);
        this.fWingChange = Math.abs(this.ideal.dry.frontWing - this.setupData.car.fwing);
        this.rWingChange = Math.abs(this.ideal.dry.rearWing - this.setupData.car.rwing);
        this.heightChange = Math.abs(this.ideal.dry.rideHeight - this.setupData.car.height);
        this.compoundChange = Math.abs(this.ideal.dry.compound - this.setupData.car.compound);
        this.carTimeAdj = (this.fPressChange + this.rPressChange + this.fSusChange + this.rSusChange + this.fWingChange + this.rWingChange + this.heightChange + this.compoundChange) * 0.025;
        lapTime += this.carTimeAdj;

        this.accelChange = Math.abs(this.ideal.driver.acceleration - this.setupData.driver.acceleration);
        this.brakeChange = Math.abs(this.ideal.driver.braking - this.setupData.driver.braking);
        this.cornerChange = Math.abs(this.ideal.driver.cornering - this.setupData.driver.cornering);
        this.consistChange = 5 - this.setupData.driver.consistency;
        this.driverTimeAdj = (this.accelChange + this.brakeChange + this.cornerChange + this.consistChange);
        lapTime += this.driverTimeAdj;

        return lapTime;
    }

    compareStatsWet() {
        let lapTimeAdj = 0;

        this.fPressChange = Math.abs(this.ideal.wet.frontPressure - this.setupData.car.fpressure);
        this.rPressChange = Math.abs(this.ideal.wet.rearPressure - this.setupData.car.rpressure);
        this.fSusChange = Math.abs(this.ideal.wet.frontSuspension - this.setupData.car.fsuspension);
        this.rSusChange = Math.abs(this.ideal.wet.rearSuspension - this.setupData.car.rsuspension);
        this.fWingChange = Math.abs(this.ideal.wet.frontWing - this.setupData.car.fwing);
        this.rWingChange = Math.abs(this.ideal.wet.rearWing - this.setupData.car.rwing);
        this.heightChange = Math.abs(this.ideal.wet.rideHeight - this.setupData.car.height);
        this.compoundChange = Math.abs(this.ideal.wet.compound - this.setupData.car.compound);
        this.carTimeAdj = (this.fPressChange + this.rPressChange + this.fSusChange + this.rSusChange + this.fWingChange + this.rWingChange + this.heightChange + this.compoundChange) * 0.025;
        lapTimeAdj += this.carTimeAdj;

        this.accelChange = Math.abs(this.ideal.driver.acceleration - this.setupData.driver.acceleration);
        this.brakeChange = Math.abs(this.ideal.driver.braking - this.setupData.driver.braking);
        this.cornerChange = Math.abs(this.ideal.driver.cornering - this.setupData.driver.cornering);
        this.consistChange = 5 - this.setupData.driver.consistency;
        this.driverTimeAdj = (this.accelChange + this.brakeChange + this.cornerChange + this.consistChange);
        lapTimeAdj += this.driverTimeAdj;

        return lapTimeAdj;
    }

    // displayTiming(time) {
    //     this.sector1 = document.querySelector(".sector1");
    //     this.sector2 = document.querySelector(".sector2");
    //     this.sector3 = document.querySelector(".sector3");
    //     this.lapTime = document.querySelector(".lap-time");

    //     this.sectorAdj = time / 3;
    //     this.sector1.textContent = 
    // }
}