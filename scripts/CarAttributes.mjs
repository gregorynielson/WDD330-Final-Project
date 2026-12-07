

export default class CarAttributes {
    constructor() {
        this.fwing = document.getElementById("fwing");
        this.rwing = document.getElementById("rwing");
        this.fsuspension = document.getElementById("fsusp");
        this.rsuspension = document.getElementById("rsusp");
        this.height = document.getElementById("height");
        this.fpressure = document.getElementById("fpress");
        this.rpressure = document.getElementById("rpress");
        
    }

    init() {
        this.fwingValue = Number(this.fwing.value);
        this.rwingValue = Number(this.rwing.value);
        this.fsuspensionValue = Number(this.fsuspension.value);
        this.rsuspensionValue = Number(this.rsuspension.value);
        this.heightValue = Number(this.height.value);
        this.fpressureValue = Number(this.fpressure.value);
        this.rpressureValue = Number(this.rpressure.value);
        
    }
}