// A implementar ....

// import fs from "fs";

// class TurnsFsModel {
//     constructor() {
//         this.filePath = "./turns.json";
//         this.initializeFile();
//     }

//     // constructor() {
//     //     this.entities = "turns.json"
//     // }

//     initializeFile = async () => {
//         try {
//             await fs.promises.access(this.filePath);
//         } catch {
//             await fs.promises.writeFile(this.filePath, JSON.stringify([], null, 2));
//         }
//     };

//     getAllTurns = async () => {
//         const turns = await fs.promises.readFile(this.filePath, "utf-8");
//         return JSON.parse(turns);
//     };

//     postTurns = async (turn) => {
//         const turns = await fs.promises.readFile(this.filePath, "utf-8");
//         let turnsJs = JSON.parse(turns)

//         const { id, xa, ya, za } = turn
//         const index = turnsJs.findIndex((a) => a.id == id)
//         const collisions = await this.checkCollisions(turn)
//         if (index === -1) {
//             turnsJs.push({ id, xa, ya, za })
//         } else {
//             // turnsJs[index] = {id, xa, ya, za}

//             turnsJs[index] = {
//                 ...turnsJs[index], // conserva propiedades previas
//                 id,
//                 xa,
//                 ya,
//                 za
//             };
//         }

//         await fs.promises.writeFile(this.filePath, JSON.stringify(turnsJs, null, 2))

//         return {
//             turn: { id, xa, ya, za },
//             collisions: collisions
//         }
//     };

//     deleteTurns = async (identifier) => {
//         const turns = await fs.promises.readFile(this.filePath, "utf-8");
//         let turnsJs = JSON.parse(turns)
//         const index = turnsJs.findIndex((a) => a.id === identifier)
//         let msg = ""
//         if (index === -1) {
//             msg = "Aircratf inexistent"
//         }
//         else {
//             turnsJs.splice(index, 1)
//             await fs.promises.writeFile(this.filePath, JSON.stringify(turnsJs, null, 2))
//             msg = "Aircratf removed ok."
//         }
//         return msg
//     };

//     checkCollisions = async (newTurn) => {
//         const turns = await fs.promises.readFile(this.filePath, "utf-8");
//         let turnsJs = JSON.parse(turns)
//         const collisionsIds = []

//         if (turnsJs.length !== 0) {
//             for (const turn of turnsJs) {
//                 if (turn.id === newTurn.id) {
//                     continue
//                 }
//                 const distance = this.calculateDistance(newTurn, turn)
//                 if (distance < 500) {
//                     collisionsIds.push(turn.id)
//                 }
//             }
//         }

//         // for (const turn of this.turns) {
//         //     if (turn.id === newTurn.id) {
//         //         continue
//         //     }
//         //     const distance = this.calculateDistance(newTurn, turn)
//         //     if (distance < 500) {
//         //         collisionsIds.push(turn.id)
//         //     }
//         // }

//         return collisionsIds
//     }


//     calculateDistance = (turn1, turn2) => {
//         const dx = turn1.xa - turn2.xa;
//         const dy = turn1.ya - turn2.ya;
//         const dz = turn1.za - turn2.za;
//         return Math.sqrt(dx ** 2 + dy ** 2 + dz ** 2);
//     }


// }

// export default TurnsFsModel;