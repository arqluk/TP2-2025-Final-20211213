import TurnsFactory from "../models/TurnsFactory.js";


class TurnsService {
    constructor() {
        this.model = TurnsFactory.get(process.env.PERSISTENCE);
    }

    getAllTurns = async () => {
        const turns = await this.model.getAllTurns();
        return turns
    };

    turnsSinceMonth = async () => {
        const turns = await this.model.turnsSinceMonth();
        return turns
    };

    getTurnsGeneral = async () => {
        const generalTurns = await this.model.getTurnsGeneral();
        return generalTurns
    };

    getTurnsByZone = async (identifier) => {
        const turnsByZone = await this.model.getTurnsByZone(identifier);
        return turnsByZone
    };

    getTurnsPercentage = async () => {
        const percentages = await this.model.getTurnsPercentage();
        return percentages
    };

    postTurns = async (turn) => {
        const newTurn = await this.model.postTurns(turn);
        return newTurn
    };

    deleteTurns = async (identifier) => {
        const removedTurn = await this.model.deleteTurns(identifier);
        return removedTurn
    };
}

export default TurnsService;