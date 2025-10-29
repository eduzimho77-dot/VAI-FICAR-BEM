// Música de fundo com controle de volume
const music = document.getElementById('bgMusic');
music.volume = 0.3; // volume suave

// Copiar texto da carta ao clicar
document.querySelector('.card').addEventListener('click', function() {
  const text = Array.from(document.querySelectorAll('.message p')).map(p => p.innerText.trim()).join('\n\n');
  navigator.clipboard?.writeText(text).then(() => {
    const el = document.createElement('div');
    el.textContent = 'Carta copiada para a área de transferência!';
    el.style.position = 'fixed';
    el.style.left = '50%';
    el.style.bottom = '30px';
    el.style.transform = 'translateX(-50%)';
    el.style.background = 'rgba(0,0,0,0.7)';
    el.style.color = 'white';
    el.style.padding = '10px 16px';
    el.style.borderRadius = '10px';
    el.style.zIndex = 9999;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2000);
  }).catch(() => {});
});
