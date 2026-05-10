import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
    dangerouslyAllowBrowser: true,
});

// llama a la api de groq para obtener el resumen del texto
export async function mainIa(texto) {
    
    const chatCompletion = await getGroqChatCompletion(texto);
    return(chatCompletion.choices[0]?.message?.content || "");
    
}

async function getGroqChatCompletion(texto) {
    return groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: "Sos un asistente que resume textos de forma clara y breve en español",
            },
            {
                role: "user",
                content: `Resume el siguiente texto: ${texto}`,
            }
        ],
        model: "openai/gpt-oss-20b",
    });
}

