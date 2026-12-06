// Gerador de Pix Estático / Simulado para Ateliê Grão de Luz

function crc16(buffer) {
  let crc = 0xFFFF;
  for (let i = 0; i < buffer.length; i++) {
    crc ^= buffer.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function generatePixPayload({ amount, orderId = 'GL' + Math.floor(1000 + Math.random() * 9000), key = '11922415893' }) {
  const formattedAmount = Number(amount).toFixed(2);
  
  // Format standard EMV BRCode fields
  const pKey = `0014BR.GOV.BCB.PIX01${key.length.toString().padStart(2, '0')}${key}`;
  const fAmount = formattedAmount.toString();
  
  let raw = `00020101021226${pKey.length.toString().padStart(2, '0')}${pKey}52040000530398654${fAmount.length.toString().padStart(2, '0')}${fAmount}5802BR5919GRAO DE LUZ VELAS6009SAO PAULO62${(orderId.length + 4).toString().padStart(2, '0')}05${orderId.length.toString().padStart(2, '0')}${orderId}6304`;
  const checksum = crc16(raw);
  const fullPixCode = raw + checksum;

  return {
    orderId,
    amount: formattedAmount,
    pixKey: key,
    pixCode: fullPixCode,
    expiresInMinutes: 15,
  };
}

