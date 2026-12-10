

export default class DriverAttributes {
    constructor() {
        this.accelSlider = document.getElementById("acceleration");
        this.brakeSlider = document.getElementById("braking");
        this.cornerSlider = document.getElementById("corner");
        this.consistentSlider = document.getElementById("consistent");
        this.driverName = document.getElementById("name");
        this.attValue = document.querySelector(".points-left");
        this.attTotal = 0;

        
    }

    // saves values inputed by user

    init() {

        this.accelValue = Number(this.accelSlider.value);
        this.brakeValue = Number(this.brakeSlider.value);
        this.cornerValue = Number(this.cornerSlider.value);
        this.consistentValue = Number(this.consistentSlider.value);
        
        this.calculatePoints();
        this.updateDisplay(this.attTotal);

        this.accelSlider.addEventListener("input", (event) => {
            this.accelValue = Number(event.target.value);
            this.calculatePoints();
            this.updateDisplay(this.attTotal);
        });

        this.brakeSlider.addEventListener("input", (event) => {
            this.brakeValue = Number(event.target.value);
            this.calculatePoints();
            this.updateDisplay(this.attTotal);
        });

        this.cornerSlider.addEventListener("input", (event) => {
            this.cornerValue = Number(event.target.value);
            this.calculatePoints();
            this.updateDisplay(this.attTotal);
        });

        this.consistentSlider.addEventListener("input", (event) => {
            this.consistentValue = Number(event.target.value);
            this.calculatePoints();
            this.updateDisplay(this.attTotal);
        });
    }

    // adds driver points together

    calculatePoints() {
        this.attTotal = this.accelValue + this.brakeValue + this.cornerValue + this.consistentValue;
    }

    // displays message to user about how many points have been used

    updateDisplay(total) {
        if (total > 15) {
            this.attValue.textContent = "You have used too many points";
        } else if (total == 15) {
            this.attValue.textContent = "Driver Configuration Complete";
        } else {
            this.attValue.textContent = `You have used ${this.attTotal}/15 points`;
        }
    }




}