import User from '../models/userModel.js';
import mongoose from 'mongoose';

export const create = async (req, res) => {
  try {
    const { email } = req.body;

    // check duplicate
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User(req.body);
    const saved = await newUser.save();
    // return res.status(201).json(saved);
    return res.status(201).json({message: "User created successfully"});
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

//GEt all users data
export const getAllUsers = async (req,res) => {
  try {
    const userData =await User.find();
    if (!userData || userData.length === 0) {
      return res.status(404).json({message: "User data not found"})
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({errorMessage: error.message});
  }
}

//Get user based on userid
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ObjectId first (prevents cast errors)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: `Invalid user id: ${id}` });
    }

    // IMPORTANT: pass the string id, not an object
    const user = await User.findById(id); // or: await User.findOne({ _id: id });

    if (!user) {
      return res.status(404).json({ message: `User ${id} not found` });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error('getUserById error:', error);
    return res.status(500).json({ errorMessage: error.message });
  }
};
/*
export const getUserById = async (req,res) => {
  try {
    const {id} = req.params.id;
    const userExist = await User.findById(id); 
    if (!userExist) {
      return res.status(404).json({message: `User ${id} not found`})
    }
    res.status(200).json(userExist);
  } catch (error) {
    res.status(500).json({errorMessage: error.message});
  }
}
*/
//Update user

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    // 1) Validate id early
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: `Invalid user id: ${id}` });
    }

    // 2) Optional: prevent updating to an existing email
    if (req.body?.email) {
      const dup = await User.findOne({ email: req.body.email, _id: { $ne: id } });
      if (dup) return res.status(409).json({ message: 'Email already in use' });
    }

    // 3) Apply only schema fields (avoid silent ignores if client sends extras)
    const allowed = ['name', 'email', 'address'];
    const update = {};
    for (const k of allowed) {
      if (k in req.body) update[k] = req.body[k];
    }

    // 4) Update with validators + return the updated doc
    const updated = await User.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true, context: 'query' }
    );

    if (!updated) {
      return res.status(404).json({ message: `User ${id} not found` });
    }

    return res.status(200).json(updated);
  } catch (error) {
    console.error('updateUser error:', error);
    return res.status(500).json({ errorMessage: error.message });
  }
};



/*
export const updateUser = async (req,res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id)
    if (!userExist) {
      return res.status(404).json({message: "User ${id} not found"})
    }
    const updatedData =  await User.findByIdAndUpdate(id,req.body,{new:true}); 

    res.status(200).json(updatedData);
  } catch (error) {
    res.status(500).json({errorMessage: error.message});
  }
}
*/
/// Delete user
export const deleteUser = async (req,res) => {
  try {
    const id = req.params.id;
    console.log("Deleting user:"||id);
    const userExist = await User.findById(id)
    if (!userExist) {
      return res.status(404).json({message: `User ${id} not found in DB`})
    }
    await User.findByIdAndDelete(id); 
    res.status(200).json({message: `User ${id} deleted successfully `})
  } catch (error) {
    res.status(500).json({errorMessage: error.message});
  }
}