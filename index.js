const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Prueba de Despliegue - Railway.app</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100vh;
                margin: 0;
                background-color: #f0f0f0;
                text-align: center;
            }
            .container {
                background-color: #ffffff;
                padding: 40px;
                border-radius: 10px;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
            h1 {
                color: #333;
            }
            p {
                color: #666;
                font-size: 1.1em;
            }
            .plataforma {
                font-weight: bold;
                color: #0b93d8;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1> ¡Despliegue Exitoso! </h1>
            <p>Este es el código para probar la funcionalidad de **<span class="plataforma">Railway.app</span>**.</p>
            <p>La aplicación se ejecutó como un servicio web de backend.</p>
            <p>Hora de respuesta: ${new Date().toLocaleTimeString('es-ES')}</p>
        </div>
    </body>
    </html>
  `;
  res.send(htmlContent);
});

app.listen(port, () => {
  console.log(\`Servidor escuchando en el puerto \${port}\`);
});
