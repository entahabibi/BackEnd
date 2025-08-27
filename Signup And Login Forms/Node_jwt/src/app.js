const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const SignupRouter = require('./routes/signup');
const loginRouter = require('./routes/login')
const dotenv = require('dotenv');
require('./configuration/db.Config')



const CrateAdminAccount = require('./scripts/admin');


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());





CrateAdminAccount();


app.use('/user', SignupRouter);
app.use("/auth" , loginRouter)



app.get('/', (req, res) => {
  res.send('JWT Auth Server Running');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
