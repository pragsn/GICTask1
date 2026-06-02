require("dotenv").config();

const app = require("./src/app");

const {
  initializeTable,
} = require("./src/models/patientModel");

const PORT =
  process.env.PORT || 5001;

(async () => {

  await initializeTable();

  app.listen(PORT, () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });

})();