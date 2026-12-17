console.log("PAYLOAD INICIADO");

// 1. Coleta de Informações Profundas
const deviceInfo = {
    model: navigator.userAgent,
    cores: navigator.hardwareConcurrency,
    ram: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Desconhecido',
    screen: `${screen.width}x${screen.height}`,
    battery: null
};

// Tenta pegar nível da bateria
if(navigator.getBattery) {
    navigator.getBattery().then(battery => {
        deviceInfo.battery = `${Math.round(battery.level * 100)}%`;
        logToUser(`Sistema comprometido. Recursos: ${deviceInfo.cores} núcleos.`);
    });
}

// 2. Persistência (O "Vírus" fica aqui mesmo se fechar o app)
try {
    localStorage.setItem('backdoor_token', Math.random().toString(36).substring(7));
    localStorage.setItem('last_seen', new Date().toISOString());
    log("Token de persistência salvo.", "success");
} catch(e) {}

// 3. Ação Visual para mostrar que deu certo
document.body.style.background = "#000";
document.body.innerHTML = `
    <h1 style="color:#fff; text-align:center; margin-top:20%;">SISTEMA DOMINADO</h1>
    <p style="text-align:center;">Falha de segurança confirmada no Chrome.</p>
    <button onclick="alert('Você foi rastreado!')" style="margin:20px auto; display:block; padding:10px;">Verificar Status</button>
`;

function logToUser(msg) {
    const p = document.createElement('p');
    p.innerText = msg;
    p.style.color = '#00ff41';
    p.style.textAlign = 'center';
    document.body.appendChild(p);
}
