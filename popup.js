document.getElementById("btnAnalizar").addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "capturar_pantalla" });
    document.getElementById("btnAnalizar").innerText = "⏳ Procesando...";
    setTimeout(() => { document.getElementById("btnAnalizar").innerText = "▶️ Analizar Pantalla"; }, 3000);
});

document.getElementById("btnDetener").addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "detener_audio" });
    document.getElementById("btnDetener").innerText = "🤫 ¡Silenciado!";
    setTimeout(() => { document.getElementById("btnDetener").innerText = "🛑 Detener Audio"; }, 2000);
});