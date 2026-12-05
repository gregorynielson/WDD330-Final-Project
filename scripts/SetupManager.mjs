import DriverAttributes from "./DriverAttributes.mjs";

const driver = new DriverAttributes();



export default class SetupManager {
    constructor(driver) {
        this.driver = driver;
        this.goButton = document.getElementById("go-button");
    }

    init() {
        this.goButton.addEventListener("click", () =>{
            this.setLocalStorage();
            window.location.href = "result.html";
        })

        
    }

    setLocalStorage() {
        this.setupData = {
            driver: {
                name: driver.driverName,
                acceleration: driver.accelValue,
                braking: driver.brakeValue,
                cornering: driver.cornerValue,
                consistency: driver.consistentValue
            }
        };


        localStorage.setItem("simSetup", JSON.stringify(this.setupData));
    }

    buttonActivator() {
        driver.init();
        if (driver.attTotal <= 15) {
            goButton.disabled = false;
            goButton.hidden = false;
            }
    }

    
}