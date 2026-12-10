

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

    // sets value to user selection

    init() {
        this.fwingValue = Number(this.fwing.value);
        this.rwingValue = Number(this.rwing.value);
        this.fsuspensionValue = Number(this.fsuspension.value);
        this.rsuspensionValue = Number(this.rsuspension.value);
        this.heightValue = Number(this.height.value);
        this.fpressureValue = Number(this.fpressure.value);
        this.rpressureValue = Number(this.rpressure.value);

        this.fwing.addEventListener("input", (event) => {
            this.fwingValue = Number(event.target.value);
        });

        this.rwing.addEventListener("input", (event) => {
            this.rwingValue = Number(event.target.value);
        });

        this.fsuspension.addEventListener("input", (event) => {
            this.fsuspensionValue = Number(event.target.value);
        });

        this.rsuspension.addEventListener("input", (event) => {
            this.rsuspensionValue = Number(event.target.value);
        });

        this.height.addEventListener("input", (event) => {
            this.heightValue = Number(event.target.value);
        });

        this.fpressure.addEventListener("input", (event) => {
            this.fpressureValue = Number(event.target.value);
        });

        this.rpressure.addEventListener("input", (event) => {
            this.rpressureValue = Number(event.target.value);
        });

    }
}