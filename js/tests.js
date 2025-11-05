// === tests.js ===
// Testes básicos de funcionalidade e segurança

function runTests() {
  console.log("🧪 Iniciando testes automáticos...");

  // Teste 1: Campo de entrada
  const inputTest = document.getElementById("cityInput");
  console.assert(inputTest, "❌ Campo de cidade não encontrado.");

  // Teste 2: Função de busca (simulação)
  console.assert(typeof searchWeather === "function", "❌ Função searchWeather não está definida.");

  console.log("✅ Todos os testes básicos foram executados.");
}

// Executa após carregamento
window.addEventListener("load", runTests);
