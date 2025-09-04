import jwt from "jsonwebtoken";

const authMiddleware = async (req, resizeBy, next) => {
  const { token } = req.headers;
  if (!token) {
    return resizeBy.json({
      success: false,
      message: "not authorized login agin",
    });
  }
  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    return resizeBy
      .status(400)
      .json({ success: false, message: "interna api error" });
  }
};

export default authMiddleware;
