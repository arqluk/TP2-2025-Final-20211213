import express from "express";
import TurnsController from "../controllers/turns.controller.js";
import validationMiddleware from "../middleware/validation.middleware.js";

class TurnsRoutes {
    constructor() {
        this.router = express.Router();
        this.controller = new TurnsController();
    }

    start() {
        this.router.get("/turns/all", this.controller.getAllTurns);
        
        // this.router.get("/turns/general", this.controller.getTurnsGeneral);

        // this.router.get("/turns/percent", this.controller.getTurnsPercentage);

        // this.router.get("/turns/:identifier", this.controller.getTurnsByZone);

        // this.router.post("/turns", validationMiddleware.validateDistrict, validationMiddleware.validateCandidate, this.controller.postTurns);
        this.router.post("/turns", validationMiddleware.validateTurnsDate, validationMiddleware.validateResponsible, validationMiddleware.validateTelephone, validationMiddleware.validateType, this.controller.postTurns);
        // this.router.post("/turns", this.controller.postTurns);

        this.router.delete("/turns/delete/:identifier", this.controller.deleteTurns);

        this.router.get("/turns/month/:identifier", this.controller.getTurnsSinceMonth);


        return this.router;
    }
}

export default TurnsRoutes;