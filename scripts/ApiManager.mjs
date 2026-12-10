

export default class ApiManager {
    constructor() {
        this.jolpiUrl = "https://api.jolpi.ca/ergast/f1/";
        this.circuitUrl = "https://api.jolpi.ca/ergast/f1/circuits/?limit=100";
        this.lapUrl = "https://api.jolpi.ca/ergast/f1/2025/qualifying/?limit=100&offset=100"
        this.version = "1.0.0";
        this.simLapUrl = "https://api.openf1.org/v1/laps?session_key="
    }

    // gets data for track information

    async getTrackData() {
        try {
            const response = await fetch(`${this.jolpiUrl}circuits/?limit=100`, {
                headers: { "User-Agent": `Super Simulator/${this.version}` }
            });
            if (response.ok) {
                const data = await response.json();
                console.log(data);
                return data;
            } else {
                throw Error(await response.text())
            }
        } catch (error) {
            console.log(error);
        }
    }

    // gets data for lap times on all tracks

    async getLapTime() {
        let offset = 0;
        let allResults = [];
        let total = 0;
        try {
            while (offset < total || offset === 0) {
                const response = await fetch(`${this.jolpiUrl}2025/qualifying/?limit=100&offset=${offset}`, {
                    headers: { "User-Agent": `Super Simulator/${this.version}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    allResults.push(...data.MRData.RaceTable.Races);
                    total = Number(data.MRData.total);
                    offset += 100;

                    

                } else {
                    throw Error(await response.text())
                }
            }
        } catch (error) {
            console.log(error);
        }
        return allResults;
    }

    // gets session key specific to track chosen by user

    async getSession() {
        try {
            const url = "https://api.openf1.org/v1/sessions?";
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
            
                return data;
            } else {
                throw Error(await response.text());
            }
        } catch (error) {
            console.log(error);
        }
    }

    // gets the lap time used in the simulation

    async getSimLap(key) {
        try {
            const response = await fetch(`${this.simLapUrl}${key}&lap_number=2`);
            if (response.ok) {
                const data = await response.json();
                
                return data;
            } else {
                throw Error(await response.text());
            }
        } catch (error) {
            console.log(error);
        }
    }

    // gets lap times and driver information for leaderboards

    async getLeaderboardTime(track) {
        try {
            const response = await fetch(`${this.jolpiUrl}2025/${track}/qualifying/`);
            if (response.ok) {
                const data = await response.json();
                
                return data;
            } else {
                throw Error(await response.text());
            }
        } catch (error) {
            console.log(error);
        }
    }


}