import TurnsService from "../services/turns.service.js";

class TurnsController {
    constructor() {
        this.service = new TurnsService();
    }

    getAllTurns = async (req, res) => {
        const turns = await this.service.getAllTurns();
        try {
            res.status(200).json({
                status: "Success",
                message: "Ok.",
                data: turns,
            });
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    // getTurnsGeneral = async (req, res) => {
    //     const generales = await this.service.getTurnsGeneral();
    //     try {
    //         res.status(200).json({
    //             // status: "Success",
    //             // message: "Ok.",
    //             // data: generalTurns,
    //             generales
    //         });
    //     } catch (error) {
    //         res.status(500).json({
    //             status: "error",
    //             data: error,
    //         });
    //     }
    // };

//     getTurnsGeneral = async (req, res) => {
//     try {
//         const { generales } = await this.service.getTurnsGeneral(); // destructuring

//         res.status(200).json(generales);

//     } catch (error) {
//         res.status(500).json({
//             status: "error",
//             data: error,
//         });
//     }
// };

getTurnsGeneral = async (req, res) => {
    try {
        const generales = await this.service.getTurnsGeneral();

        // generales YA es: { generales: {...} }
        res.status(200).json(generales);

    } catch (error) {
        res.status(500).json({
            status: "error",
            data: error,
        });
    }
};

    // getTurnsByZone = async (req, res) => {
    //     const turns = await this.service.getTurnsByZone();
    //     try {
    //         res.status(200).json({
    //             status: "Success",
    //             message: "Ok.",
    //             data: turns,
    //         });
    //     } catch (error) {
    //         res.status(500).json({
    //             status: "error",
    //             data: error,
    //         });
    //     }
    // };

    getTurnsByZone = async (req, res) => {
        const { identifier } = req.params; // /turns/zona1
        console.log("Distrito: ", identifier)

        const turnsByZone = await this.service.getTurnsByZone(identifier);

        try {
            res.status(200).json(
                turnsByZone,
            );
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    getTurnsSinceMonth = async (req, res) => {
        try {
            const { identifier } = req.params;
            const turnsSinceMonth = await this.service.getTurnsSinceMonth(identifier);
            // devolver el objeto eliminado con 200
            return res.status(200).json({
                message: "success",
                turnsSinceMonth: turnsSinceMonth
            });
        } catch (error) {
            if (error.status) {
                return res.status(error.status).json({
                    // error: error.code || "error",
                    message: error.message || "Ha ocurrido un error"
                });
            }
            // Error inesperado
            console.error("Error inesperado en getTurnsSinceMonth:", error);
            return res.status(500).json({
                error: "internal_error",
                message: "Error interno del servidor"
            });
        }
    };

    getTurnsPercentage = async (req, res) => {
    try {
        const percentages = await this.service.getTurnsPercentage();
        res.status(200).json(percentages);
    } catch (error) {
        res.status(500).json({ error });
    }
    };

    postTurns = async (req, res) => {
        // const turn = req.body
        // const newTurn = await this.service.postTurns(turn);
        try {
            const turn = req.body
        const newTurn = await this.service.postTurns(turn);
            // res.status(200).json({
            //     status: "Success",
            //     message: "voto cargado",
            //     data: newTurn,
            // });
            res.status(200).json({
                message: "turno cargado",
            });
        } catch (error) {
            res.status(500).json({
                status: "error",
                data: error,
            });
        }
    };

    deleteTurns = async (req, res) => {
        const { identifier } = req.params;
        const removedTurn = await this.service.deleteTurns(identifier);
        try {
            res.status(200).json({
                status: "Success",
                message: removedTurn,
            });
        } catch (error) {
            res.status(500).json({
                status: "Error",
                data: error,
            });
        }
    };

}

export default TurnsController;
