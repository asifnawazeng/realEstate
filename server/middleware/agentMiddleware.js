const agentMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== "agent") {
        return res.status(403).json({
            message: "Only agents can perform this action.",
        });
    }

    next();
};

module.exports = agentMiddleware;