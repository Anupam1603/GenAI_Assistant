import { generateSummary } from "../services/openai.service.js";

export const summarizeText = async (req , res ) => {
    try {
        const {text} = req.body;

        if(!text) {
            return res.status(400).json({
                message:"text is required"
            })
        }

        const summary = await generateSummary(text);

        res.json({
            summary
        })
    } catch (error) {

        res.status(500).json({
            message: error.message,
        })
    }
}