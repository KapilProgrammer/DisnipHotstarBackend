import {User} from '../models/user.model.js';
import {Subscription} from '../models/subscription.model.js';

export const upgradePlan = async (req, res) => {
  try {
    const { mobileNumber, plans: newPlan } = req.body;

    const user = await User.findOne({ mobileNumber });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

   const plan = await Subscription.findOne({ plans: newPlan });
    // const plan = await Subscription.findOne({ name: { $regex: `^${newPlan}$`, $options: 'i' } });
    if (!plan) return res.status(404).json({ success: false, message: "Plan not found" });

    user.subscription_Plane = plan._id;
    await user.save();

    res.status(200).json({ success: true, message: "Plan upgraded", user });
  } catch (err) {
    console.error("Upgrade plan error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
 
// export const upgradePlan = async (req, res) => {
//   try {
//     const { mobileNumber, newPlan } = req.body;


//     const user = await User.findOne({ mobileNumber });
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     const allPlans = await Subscription.find({});

//     const plan = await Subscription.findOne({ name: { $regex: new RegExp(`^${newPlan}$`, 'i') } });

//     if (!plan) return res.status(404).json({ success: false, message: "Plan not found" });

//     user.subscription_Plane = plan._id;
//     await user.save();

//     res.status(200).json({ success: true, message: "Plan upgraded", user });
//   } catch (err) {
//     console.error("Upgrade plan error", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };
