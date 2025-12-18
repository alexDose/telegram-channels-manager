import React from 'react';
import './QRCodeDisplay.css';

interface QRCodeDisplayProps {
  channelId: string;
  qrCodeUrl: string;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ channelId, qrCodeUrl }) => {
  return (
    <div className="qr-display">
      <div className="qr-header">
        <h3>Канал №{channelId}</h3>
        <span className="qr-status">Статус: отсканируйте QR</span>
      </div>

      <div className="qr-container">
        <img src={qrCodeUrl} alt="QR код для авторизации" className="qr-image" />
      </div>

      <div className="qr-instructions">
        <h4>Инструкция:</h4>
        <ol>
          <li>Откройте Telegram</li>
          <li>Выберите связанные устройства</li>
          <li>Выберите добавить новое устройство</li>
          <li>Наведите камеру на QR-код</li>
        </ol>
      </div>
    </div>
  );
};

export default QRCodeDisplay;
