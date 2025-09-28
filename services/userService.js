const User = require('../model/user');

class UserService {

  // Register new user
  async registerUser(userData) {
    try {
      const { name, email, password, pnumber, province, district, gnd } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user (role defaults to 'user')
      const newUser = new User({
        name,
        email,
        password,
        pnumber,
        province,
        district,
        gnd,
        role: 'user' 
      });

      const savedUser = await newUser.save();
      return savedUser;
    } catch (error) {
      throw error;
    }
  }

  // Login user
  async loginUser(email, password) {
    try {
      // Find user by email
      const user = await User.findOne({ email, isActive: true });
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  // Get user by ID
  async getUserById(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      throw error;
    }
  }

async updateProfile(userId, updateData) {
    try {
      const updates = {};
      if (updateData.name) updates.name = updateData.name;
      if (updateData.email) updates.email = updateData.email;

      if (updateData.password) {
        const salt = await bcrypt.genSalt(12);
        updates.password = await bcrypt.hash(updateData.password, salt);
      }

      const user = await User.findByIdAndUpdate(
        userId,
        updates,
        { new: true, runValidators: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }


  // Update user role (for creating admin manually)
  async updateUserRole(userId, role) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { role },
        { new: true, runValidators: true }
      );
      
      if (!user) {
        throw new Error('User not found');
      }
      
      return user;
    } catch (error) {
      throw error;
    }
  }


}

module.exports = new UserService();
