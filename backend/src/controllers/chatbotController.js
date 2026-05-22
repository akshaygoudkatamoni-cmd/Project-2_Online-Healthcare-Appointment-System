import ai from '../config/gemini.js'

export const askChatBot = async (req, res) => {

    try {

      const { message } = req.body

      if (!message) {
        return res.status(400).json({
          success: false,
          message:
            'Message is required'
        })
      }

      const response =
        await ai.models.generateContent({

          model: 'gemini-2.5-flash',

          contents: `
You are a healthcare assistant chatbot.

The user will describe symptoms.

Provide:
- possible reasons
- basic precautions
- simple advice

Do NOT provide dangerous medical diagnosis.

User symptoms:
${message}
`
        })

      return res.status(200).json({
        success: true,

        reply:
          response.text
      })

    } catch (error) {

      console.log(error)

      return res.status(500).json({
        success: false,
        message:
          'Chatbot failed'
      })

    }

}