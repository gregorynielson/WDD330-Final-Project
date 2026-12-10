import ApiManager from "./ApiManager.mjs";
import { sessionKeyToTrack } from "./utility.mjs";

const api = new ApiManager();

export default class LeaderManager {
    constructor() {
        this.tableBody = document.getElementById("table-fill");
        this.button = document.getElementById("track-filter");
        this.selectTrack = document.getElementById("leaderboard-select");
        this.littleTable = document.getElementById("little-table");
    }

    // on button click, a new table is formed with information pulled from api

    async init() {
        this.button.addEventListener("click", async () => {
            this.tableBody.replaceChildren();
            const selected = this.selectTrack.value;
            // let number = 1;
            const data = await api.getLeaderboardTime(selected);
            const timeData = data.MRData.RaceTable.Races[0].QualifyingResults;
            timeData.slice(0, 8).forEach((driver) => {
                this.tableBody.appendChild(this.displayLeaderboard(driver));
            });

        })

    }

    // function to create and fill the table displayed on the leaderboard page, top 8 results

    displayLeaderboard(data, number) {
        const row = document.createElement("tr");
        const driverCell = document.createElement("td");
        const teamCell = document.createElement("td");
        const timeCell = document.createElement("td");

        driverCell.textContent = `${data.Driver.givenName} ${data.Driver.familyName}`;
        teamCell.textContent = data.Constructor.name;
        timeCell.textContent = data.Q3;

        row.appendChild(driverCell);
        row.appendChild(teamCell);
        row.appendChild(timeCell);

        this.tableBody.appendChild(row);

        return row;

    }

    // function create and fill leaderboard on results page, only top 5 results

    async displayLittleLeaderboard(key) {

        const track = await sessionKeyToTrack(key);

        const data = await api.getLeaderboardTime(track);
       
        const timeData = data.MRData.RaceTable.Races[0].QualifyingResults;
        timeData.slice(0, 5).forEach((driver) => {
            this.tableBody.appendChild(this.displayLeaderboard(driver));
        });
    }

}