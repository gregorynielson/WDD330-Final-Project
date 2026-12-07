import DriverAttributes from "./DriverAttributes.mjs";
import SetupManager from "./SetupManager.mjs";
import CarAttributes from "./CarAttributes.mjs";


const driver = new DriverAttributes();

driver.init();

const car = new CarAttributes();

car.init();

const manager = new SetupManager(driver, car);

manager.init();






