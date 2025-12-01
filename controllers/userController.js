// const User = require('../models/User');

// function getAllUsers(req, res) {
//   res.send("Sending all users...");
// }

// function getUserById(req, res) {
//   res.send(`Data for user: ${req.params.id}`);
// }


// async function registerUser(req, res) {
 
//   const user = awaite User.create(req.body)

//    res.send(`Register user: ${req.body.username}`);
// }

// function loginUser(req, res) {
//   res.send(`Login user: ${req.body.username}`);
// }
// module.exports = {
//   getAllUsers,
//   getUserById,
//   registerUser,
//   loginUser
// };

const User = require('../models/User');

function getAllUsers(req, res) {
  res.send("Sending all users...");
}
function getUserById(req, res) {
  res.send(`Data for user: ${req.params.id}`);
}
/**
 * Register new user
 * @param {*} req 
 * @param {*} res 
 */
async function registerUser(req, res) {
  const user = await User.create(req.body);
  
  console.log(user);

  res.send(`Register user: ${req.body.username}`);
}

/**
 * login
 * @param {*} req 
 * @param {*} res 
 */
function loginUser(req, res) {
  res.send(`Login user: ${req.body.username}`);
}


module.exports = {
  getAllUsers,
  getUserById,
  registerUser,
  loginUser
};