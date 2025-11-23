import app from './src/app.js';
import {connect} from './src/broker/rabbit.js';
import startListener from './src/broker/listener.js';

connect()
  .then(() => {
    console.log("RabbitMQ Connected");
    startListener();
  })
  .catch((err) => {
    console.error("RabbitMQ Connection Failed", err);
  });

  const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Notification Server is running on port ${PORT}`);
});