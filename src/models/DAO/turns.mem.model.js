class TurnsMemModel {
    constructor() {
        this.turns = [
            { dia: 1, mes: 1, hora: 10, responsable: "Resp1", telefono: "1111", tipo: "programado" },
            { dia: 2, mes: 1, hora: 11, responsable: "Resp1", telefono: "2222", tipo: "auxilio" },
            { dia: 2, mes: 2, hora: 14, responsable: "Resp2", telefono: "3333", tipo: "cotizacion" },
            { dia: 5, mes: 3, hora: 8, responsable: "Resp1", telefono: "4444", tipo: "cotizacion" },
            { dia: 7, mes: 3, hora: 15, responsable: "Resp2", telefono: "5555", tipo: "auxilio" },
        ];
    }

    getAllTurns = async () => {
        return await this.turns
    };

    // getTurnsSinceMonth = async () => {
    //     try {
    //         const stats = {
    //             cantidadTotalMuestras: this.probes.length,
    //             temperaturaSondas: {}
    //         };
    //         // Recorremos todas las muestras
    //         for (const probe of this.probes) {
    //             const id = probe.id;
    //             if (!stats.temperaturaSondas[id]) {
    //                 stats.temperaturaSondas[id] = {
    //                     cantidad: 0,
    //                     suma: 0
    //                 };
    //             }
    //             stats.temperaturaSondas[id].cantidad++;
    //             stats.temperaturaSondas[id].suma += probe.temperatura;
    //         }
    //         // Convertimos suma → promedio y eliminamos suma
    //         for (const id in stats.temperaturaSondas) {
    //             const data = stats.temperaturaSondas[id];
    //             data.promedio = Math.round(data.suma / data.cantidad);
    //             delete data.suma;
    //         }
    //         return stats;

    //     } catch (error) {
    //         throw error;
    //     }
    // };

    getTurnsSinceMonth = async (identifier) => {
        // try {
        try {
            const mesBase = Number(identifier);
            const index = this.turns.findIndex((t) => t.mes === mesBase);
            if (index === -1) {
                // lanzar Error para que el controller lo maneje
                // throw new Error("Probe inexistent");
                throw { code: "month_not_found", status: 400, message: "número de mes inválido" };
            }

            const counts = {
                programado: 0,
                auxilio: 0,
                cotizacion: 0,
            };

            // Filtrar solo los turnos con mes mayor al mes recibido por parámetro
            const turnsSinceMonth = this.turns.filter(t => t.mes >= mesBase);

            // for (const v of this.turns) {
            for (const t of turnsSinceMonth) {
                // if (t.mes >= mesBase) {
                if (counts[t.tipo] !== undefined) {
                    counts[t.tipo]++;
                }
                // }
            }

            return { counts: counts };
            return { [mesBase]: counts };
        } catch (error) {
            // throw { code: "Ha ocurrido un error en la operación:", status: 400 };
            throw error;
        }



        const stats = {
            cantidadTotalMuestras: this.probes.length,
            temperaturaSondas: {}
        };
        // Recorremos todas las muestras
        for (const probe of this.probes) {
            const id = probe.id;
            if (!stats.temperaturaSondas[id]) {
                stats.temperaturaSondas[id] = {
                    cantidad: 0,
                    suma: 0
                };
            }
            stats.temperaturaSondas[id].cantidad++;
            stats.temperaturaSondas[id].suma += probe.temperatura;
        }
        // Convertimos suma → promedio y eliminamos suma
        for (const id in stats.temperaturaSondas) {
            const data = stats.temperaturaSondas[id];
            data.promedio = Math.round(data.suma / data.cantidad);
            delete data.suma;
        }
        return stats;

        // } catch (error) {
        //     throw error;
        // }
    };

    getTurnsGeneral = async () => {
        const counts = {
            mesA: 0,
            mesB: 0,
            mesC: 0,
            enblanco: 0
        };

        for (const turn of this.turns) {
            if (counts[turn.mes] !== undefined) {
                counts[turn.mes]++;
            }
        }

        return { generales: counts };
    };


    getTurnsByZone = async (identifier) => {
        const result = {
            mesA: 0,
            mesB: 0,
            mesC: 0,
            enblanco: 0
        };

        // Filtrar solo los votos de esa zona
        const turns = this.turns.filter(v => v.dia === identifier);

        // for (const v of this.turns) {
        for (const v of turns) {
            if (v.dia === identifier) {
                if (result[v.mes] !== undefined) {
                    result[v.mes]++;
                }
            }
        }

        return { [identifier]: result };
    };

    getTurnsPercentage = async () => {
        const counts = {
            mesA: 0,
            mesB: 0,
            mesC: 0,
            enblanco: 0
        };

        // Contar votos
        for (const turn of this.turns) {
            if (counts[turn.mes] !== undefined) {
                counts[turn.mes]++;
            }
        }

        // votos en blanco
        const blancos = counts.enblanco;

        // determinar ganador
        const mess = ["mesA", "mesB", "mesC"];
        const ganador = mess.reduce((max, c) =>
            counts[c] > counts[max] ? c : max
        );

        // asignar blancos al ganador
        counts[ganador] += blancos;
        delete counts.enblanco; // ya no se consideran como categoría aparte

        // total de votos válidos después de sumar blancos
        const total = Object.values(counts).reduce((acc, v) => acc + v, 0);

        // generar array en formato solicitado
        const result = mess.map(c => ({
            [c]: ((counts[c] / total) * 100).toFixed(2) + "%"
        }));

        return result;
    };


    // // Reemplaza el voto existente, si la zona ya existe, en vez de agregar un voto, lo actualiza ...
    // postTurns = async (turn) => {
    //     const {dia, mes} = turn
    //     const index = this.turns.findIndex((v) => v.dia == dia)
    //     if (index === -1) {
    //         this.turns.push({dia, mes})
    //     } else {
    //         this.turns[index] = {
    //         ...this.turns[index], // conserva propiedades previas
    //         dia,
    //         mes
    //     };
    //     }
    //     return {
    //         turn: {dia, mes},
    //     }
    // };

    // // Permite agregar más de un voto por dia, aunque la zona ya exista
    // postTurns = async (turn) => {
    // const { dia, mes } = turn;

    // // SIEMPRE agrega un nuevo voto
    // this.turns.push({ dia, mes });
    // return {
    //     turn: { dia, mes }
    // };
    // };

    // postTurns = async (turn) => {
    //     const cantDiasMes = 30
    //     const cantHorasDia = 24
    //     const cantTurnosMes = cantDiasMes * cantHorasDia
    //     const reservaAuxilio = cantTurnosMes * 0.15 
    //     const { dia, mes, hora, responsable, telefono, tipo } = turn;

    //     // SIEMPRE agrega un nuevo voto
    //     this.turns.push({ dia, mes, hora, responsable, telefono, tipo });
    //     return {
    //         turn: { dia, mes, hora, responsable, telefono, tipo }
    //     };
    // };

    postTurns = async (turn) => {
        const cantDiasMes = 30;
        const cantHorasDia = 24;
        const cantTurnosMes = cantDiasMes * cantHorasDia; // 720
        const reservaAuxilio = cantTurnosMes * 0.15;       // 108

        const { dia, mes, hora, responsable, telefono, tipo } = turn;

        // 1) Verificar que no se exceda la capacidad total del mes
        if (this.turns.length >= cantTurnosMes) {
            throw {
                status: 400,
                message: "No se pueden registrar más turnos, capacidad mensual completa"
            };

            // throw { code: "turn_not_available", status: 400, message: "No se pueden registrar más turnos, capacidad mensual completa" };
        }

        // 2) Evitar turnos duplicados en el mismo día + hora
        const turnoExistente = this.turns.find(t =>
            t.dia === dia &&
            t.mes === mes &&
            t.hora === hora
        );

        if (turnoExistente) {
            throw {
                status: 400,
                message: `Ya existe un turno registrado para el ${dia}/${mes} a las ${hora}:00 hs`
            };

            // throw { code: "turn_not_available", status: 400, message: `Ya existe un turno registrado para el ${dia}/${mes} a las ${hora}:00 hs` };
        }

        // 3) Contar los turnos de auxilio existentes
        const cantAuxilioActual = this.turns.filter(t => t.tipo === "auxilio").length;

        // 4) Si el nuevo turno NO es auxilio → verificar reserva
        if (tipo !== "auxilio") {
            const maxNoAuxilio = cantTurnosMes - reservaAuxilio;
            const cantNoAuxilioActual = this.turns.length - cantAuxilioActual;

            if (cantNoAuxilioActual >= maxNoAuxilio) {
                throw {
                    status: 400,
                    message: "No se pueden agregar más turnos de tipo cotización/programado porque deben preservarse los cupos de auxilio"
                };
            }

            // throw { code: "turn_not_available", status: 400, message: "No se pueden agregar más turnos de tipo cotización/programado porque deben preservarse los cupos de auxilio" };
        }

        // 5) Agregar el turno
        this.turns.push({ dia, mes, hora, responsable, telefono, tipo });

        return {
            turn: { dia, mes, hora, responsable, telefono, tipo }
        };
    };



    deleteTurns = async (identifier) => {
        const index = this.turns.findIndex((v) => v.dia == identifier)
        let msg = ""
        if (index === -1) {
            msg = "Turn inexistent"
        } else {
            this.turns.splice(index, 1)
            msg = "Turn removed ok."
        }
        return msg
    };

}

export default TurnsMemModel  