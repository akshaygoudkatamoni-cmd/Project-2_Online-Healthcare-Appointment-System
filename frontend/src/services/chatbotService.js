import axiosInstance from './axiosInstance'

export const askChatBotService =
  async (message) => {

    const response =
      await axiosInstance.post(
        '/chatbot',
        { message }
      )

    return response.data
}