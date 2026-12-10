import DriverAttributes from "./DriverAttributes.mjs";
import CarAttributes from "./CarAttributes.mjs";

const driver = new DriverAttributes();

const car = new CarAttributes();



export default class SetupManager {
    constructor(driver, car) {
        this.driver = driver;
        this.car = car;
        this.goButton = document.getElementById("go-button");
        this.trackValue = document.getElementById("track-select");
    }

    // when 'go' button is clicked, all the information entered on the page is set to local storage, and goes to results page

    init() {
        this.goButton.addEventListener("click", () => {
            const compound = document.querySelector(".car-stats:checked");
            const condition = document.querySelector("input[name='weather-choice']:checked");
            this.compoundValue = compound.value;
            this.conditionValue = condition.value;
            this.setLocalStorage();
            window.location.href = "result.html";
        })


    }

    // sets the local storage to contain the values entered in the forms

    setLocalStorage() {
        this.setupData = {
            driver: {
                name: this.driver.driverName.value,
                acceleration: this.driver.accelValue,
                braking: this.driver.brakeValue,
                cornering: this.driver.cornerValue,
                consistency: this.driver.consistentValue
            },
            car: {
                fwing: this.car.fwingValue,
                rwing: this.car.rwingValue,
                fsuspension: this.car.fsuspensionValue,
                rsuspension: this.car.rsuspensionValue,
                height: this.car.heightValue,
                fpressure: this.car.fpressureValue,
                rpressure: this.car.rpressureValue,
                compound: this.compoundValue
            },
            track: {
                track: this.trackValue.value,
                condition: this.conditionValue
            }
        };


        localStorage.setItem("simSetup", JSON.stringify(this.setupData));
    }


}