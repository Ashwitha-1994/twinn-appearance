const analyzeAppearance =
require("../services/appearanceAI");

exports.analyze = async (req, res) => {

    try {

        const result =
            await analyzeAppearance(req.file.path);

        res.json({

            success: true,

            imageUrl:
                `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`,

            analysis: JSON.parse(result)

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success:false,

            error:err.message

        });

    }

};  