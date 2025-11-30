const app = require('./src/app'); 
const config = require('./src/config/app.config');

const PORT = config.port || 3000;

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`Server Khodam berjalan di http://localhost:${PORT}`);
  console.log(`Tekan Ctrl + C untuk mematikan server`);
  console.log(`=================================================`);
});