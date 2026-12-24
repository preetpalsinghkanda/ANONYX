const User = require("../models/User");
const genSecretCode = require("../utils/secretCode");
const genSecretPin = require("../utils/secretPin");

const createUser = async (req, res) => {
  try {
    const { realName, anonyxName, email, isVIP, description } = req.body;
    const secretCode = genSecretCode();
    const secretPin = genSecretPin();

    // const 
    if(!realName || !email || !description || !anonyxName){
      return res.status(400).json({
        msg : "Please fill all inputs"
      })
    }

    const alreadyUser = await User.findOne({ email });

    if (alreadyUser) {
      return res.status(400).json({
        message: "user already exist",
      });
    }

    const newUser = await User.create({
      isActiveUser: false,
      realName,
      email,
      secretCode,
      anonyxName,
      secretPin,
      isVIP,
      description,
    });

    return res.status(200).json({
      message: "user registered!",
      success: true,
      userInfo: {
        realName: newUser.realName,
        email: newUser.email,
        isActiveUser: newUser.isActiveUser,
        secretCode,
        secretPin,
        isVIP: newUser.isVIP,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const allUser =async(req,res) =>{
  try{
    const users = await User.find({ role : "user"}).sort({createdAt : -1})

    return res.status(200).json({
      success: true,
      users,
    })

  }catch(err){
    return res.status(500).json({
      msg : err.message
    })
  }
}

const deleteUser = async(req, res)=>{
  try{

    const {id} = req.params 

    const user = await User.findOne({

      _id : id,
      role :"user" 
    })

    if(!user){
      return res.status(404).json({
        msg: "user not found"
      })
    }

    req.app.get("io")?.to(`user:${id}`).emit("force_logout")


    await User.findByIdAndDelete(id)

    return res.status(200).json({
      msg : "User Deleted!"
    })

  }catch(err){
      return res.status(500).json({
        msg : err.message
      })
  }
}


module.exports = { createUser , allUser ,  deleteUser};
