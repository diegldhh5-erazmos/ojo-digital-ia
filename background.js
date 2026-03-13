const PROMPT_MAESTRO = "Describe esta imagen para una persona ciega de forma técnica y breve (Contexto, Navegación, Contenido, Botones).";

// ⚠️ PEGA TU LLAVE DE OPENROUTER AQUÍ 
const OPENROUTER_API_KEY = "TU_LLAVE_AQUI";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "capturar_pantalla") {
        console.log("🚀 Iniciando conexión SIN VPN vía OpenRouter...");

        chrome.tabs.captureVisibleTab(null, { format: "jpeg", quality: 40 }, async (dataUrl) => {
            if (chrome.runtime.lastError) return;

            chrome.tts.speak("Procesando imagen...", { lang: 'es-ES' });

            try {
                const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': 'https://github.com/tu-usuario',
                        'X-Title': 'Ojo Digital'
                    },
                    body: JSON.stringify({
                        // ✨ LA MAGIA: El router automático buscará un modelo gratis con visión dh
                        model: "openrouter/free", 
                        messages: [
                            {
                                role: "user",
                                content: [
                                    { type: "text", text: PROMPT_MAESTRO },
                                    { type: "image_url", image_url: { url: dataUrl } }
                                ]
                            }
                        ]
                    })
                });

                console.log("📡 STATUS OPENROUTER:", response.status);
                const data = await response.json();
                
                if (response.status === 200 && data.choices) {
                    let texto = data.choices[0].message.content.replace(/\*/g, '');
                    console.log("✅ ¡VICTORIA!:", texto);
                    chrome.tts.speak(texto, { lang: 'es-ES', rate: 1.1 });
                    sendResponse({ status: "exito" });
                } else {
                    console.error("❌ ERROR DETALLADO:", JSON.stringify(data, null, 2));
                    chrome.tts.speak("Hubo un error de conexión. Revisa la consola.", { lang: 'es-ES' });
                }
                chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    
    // --- BOTÓN DE INICIO ---
    if (request.action === "capturar_pantalla") {
        // ... (Aquí va todo el código de OpenRouter que ya tienes y funciona perfecto) ...
        return true; 
    }

    // --- NUEVO: BOTÓN DE FRENO DE MANO 🛑 ---
    if (request.action === "detener_audio") {
        console.log("🛑 Silenciando a la IA...");
        chrome.tts.stop(); // Esta es la magia que corta el audio al instante
        sendResponse({ status: "silenciado" });
        return true;
    }
});

            } catch (error) {
                console.error("🚫 Error de red:", error);
            }
        });
        return true; 
    }
});