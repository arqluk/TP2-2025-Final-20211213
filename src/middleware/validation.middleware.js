import Joi from "joi";

const validateResponsible = (req, res, next) => {
    // console.log("DEBUG validateDistrict - req.body:", req.body);

    const turnsResponsibleSchema = Joi.object({
        responsable: Joi.string()
            .min(1)
            .required()
    })

    const { error } = turnsResponsibleSchema.validate({ responsable: req.body.responsable });

    if (error) {
        return res.status(400).json({
            error: "responsable no puede ser vacío"
        });
    }

    next();
};

const validateTelephone = (req, res, next) => {
    // console.log("DEBUG validateCandidate - req.body:", req.body);

    const turnsTelephoneSchema = Joi.object({
        telefono: Joi.string()
            .pattern(/^[0-9]+$/)     // solo dígitos
            .required()
    });

    const { error } = turnsTelephoneSchema.validate({ telefono: req.body.telefono });

    if (error) {
        return res.status(400).json({
            error: "telefono admite sólo caracteres numéricos"
        });
    }

    next();
    };

// Validaciones unificadas ...
const validateTurnsDate = (req, res, next) => {

    const turnsDateSchema = Joi.object({
        dia: Joi.number().integer().min(1).max(30).required(),
        mes: Joi.number().integer().min(1).max(12).required(),
        hora: Joi.number().integer().min(0).max(23).required()
    }).unknown(true);

    const { error } = turnsDateSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: "datos no válidos",
            detalle: error.details[0].message
        });
    }

    next();
};

const validateType = (req, res, next) => {
    // console.log("DEBUG validateDistrict - req.body:", req.body);

    const turnsTypeSchema = Joi.object({
        tipo: Joi.string()
            .valid("programado", "auxilio", "cotizacion")
            .required()
    });

    const { error } = turnsTypeSchema.validate({ tipo: req.body.tipo });

    if (error) {
        return res.status(400).json({
            error: "tipo no correspondiente"
        });
    }

    next();

}

export default {
    validateResponsible,
    validateTelephone,
    validateTurnsDate,
    validateType
};
