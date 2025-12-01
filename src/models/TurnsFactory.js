import TurnsMemModel from "./DAO/turns.mem.model.js";
// import TurnsFsModel from "./DAO/turns.fs.model.js";

class TurnsFactory {
    static get(persistence) {
        switch (persistence) {
            case "MEM":
                console.log("Persistiendo en la memoria del servidor.");
                return new TurnsMemModel();
            case "FS":
                console.log("Persistiendo en File System.");
                return new TurnsFsModel();
            default:
                console.log("Persistiendo en la memoria default.");
                return new TurnsMemModel();
        }
    }
}

export default TurnsFactory;