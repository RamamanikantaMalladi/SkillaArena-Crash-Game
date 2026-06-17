exports.getHealth = (req, res) => {
  res.status(200).json({
    status: "ok",
    app: "SkillArena",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
};