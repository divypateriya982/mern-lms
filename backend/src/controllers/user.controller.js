import { userGetMe } from "../services/user.service.js";

export const getMe = async (req, res) => {
    const user = await userGetMe(req.userId);

    res.status(200).json({ user });
}