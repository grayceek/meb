
import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const QRCodeGenerator = ({ data, size = 200 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (data && canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, data, {
        width: size,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      }, (error) => {
        if (error) console.error('Erreur génération QR Code:', error);
      });
    }
  }, [data, size]);

  return (
    <div className="qr-container inline-block">
      <canvas ref={canvasRef} className="rounded-lg" />
    </div>
  );
};

export default QRCodeGenerator;
